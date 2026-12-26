// Today's real sunrise and sunset for Kathmandu from Open-Meteo (free, no key).
// If the service cannot be reached, callers fall back to the built-in calculation.
const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.324&daily=sunrise,sunset&timezone=Asia%2FKathmandu&forecast_days=1";

const minutes = (iso: string) => {
  const [h, m] = iso.split("T")[1].split(":").map(Number);
  return h * 60 + m;
};

/** [sunrise, sunset] in minutes after midnight (Nepal time), or null when not available */
export async function fetchSunTimes(): Promise<[number, number] | null> {
  const key = "sun-" + new Date().toISOString().slice(0, 10);
  try {
    const saved = localStorage.getItem(key); // one request per day is enough
    if (saved) return JSON.parse(saved);
  } catch {
    /* storage not available */
  }
  try {
    const res = await fetch(URL);
    if (!res.ok) return null;
    const d = (await res.json()).daily;
    const out: [number, number] = [minutes(d.sunrise[0]), minutes(d.sunset[0])];
    if (!(out[0] > 0 && out[1] > out[0])) return null;
    try { localStorage.setItem(key, JSON.stringify(out)); } catch { /* ignore */ }
    return out;
  } catch {
    return null;
  }
}
