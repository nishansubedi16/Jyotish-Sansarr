import { useEffect, useRef, useState } from "react";
import { placeLabel, searchPlaces, type Place } from "../../data/places.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";

type Props = { value: string; onChange: (v: string) => void };

/** Text box that suggests places while typing. Anything can still be typed freely. */
export default function PlaceInput({ value, onChange }: Props) {
  const { lang, t } = usePrefs();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [options, setOptions] = useState<Place[]>([]);
  const box = useRef<HTMLDivElement>(null);

  // close when clicking elsewhere
  useEffect(() => {
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function typed(v: string) {
    onChange(v);
    const found = searchPlaces(v);
    setOptions(found);
    setActive(0);
    setOpen(found.length > 0);
  }

  function pick(p: Place) {
    onChange(placeLabel(p, lang));
    setOpen(false);
  }

  function onKey(e: React.KeyboardEvent) {
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % options.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a - 1 + options.length) % options.length); }
    else if (e.key === "Enter") { e.preventDefault(); pick(options[active]); }
    else if (e.key === "Escape") setOpen(false);
  }

  return (
    <div className="place-input" ref={box}>
      <input
        value={value}
        onChange={(e) => typed(e.target.value)}
        onKeyDown={onKey}
        onFocus={() => options.length > 0 && setOpen(true)}
        placeholder={t("Start typing, e.g. Kathmandu", "टाइप गर्नुहोस्, जस्तै काठमाडौं")}
        autoComplete="off"
        role="combobox"
        aria-expanded={open}
        aria-autocomplete="list"
      />
      {open && (
        <ul className="place-list" role="listbox">
          {options.map((p, i) => (
            <li
              key={p.en + p.country}
              role="option"
              aria-selected={i === active}
              className={i === active ? "is-active" : ""}
              onMouseDown={(e) => { e.preventDefault(); pick(p); }}
              onMouseEnter={() => setActive(i)}
            >
              <span className="place-name">{lang === "en" ? p.en : p.ne}</span>
              <span className="place-country">{lang === "en" ? p.countryEn : p.countryNe}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="place-hint">{t("Pick from the list, or type any place.", "सूचीबाट छान्नुहोस्, वा कुनै पनि ठाउँ लेख्नुहोस्।")}</div>
    </div>
  );
}
