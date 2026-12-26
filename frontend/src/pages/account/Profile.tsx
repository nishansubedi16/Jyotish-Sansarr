import { useEffect, useState, type FormEvent } from "react";
import { authApi } from "../../api/services.ts";
import { useAuth } from "../../store/AuthContext.tsx";
import "../../styles/dashboard-page.css";

type Profile = { id: number; name: string; email: string; mobileNumber?: string | null; profilePhoto?: string | null };

export default function Profile() {
  const { updateUser } = useAuth();
  const [p, setP] = useState<Profile | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => { authApi.profile().then(setP).catch((e) => setError(e.message || "Unable to load profile")); }, []);

  function photo(file?: File) {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { setError("Choose an image smaller than 2 MB."); return; }
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) { setError("Use a PNG, JPG or WebP image."); return; }
    const reader = new FileReader();
    reader.onload = () => setP((old) => old ? ({ ...old, profilePhoto: String(reader.result) }) : old);
    reader.readAsDataURL(file);
  }

  async function submit(e: FormEvent) {
    e.preventDefault(); if (!p) return;
    setBusy(true); setError(""); setSaved(false);
    try {
      const result = await authApi.updateProfile({ name: p.name, mobileNumber: p.mobileNumber || null, profilePhoto: p.profilePhoto || null });
      setP(result);
      updateUser({ name: result.name, mobileNumber: result.mobileNumber, profilePhoto: result.profilePhoto });
      setSaved(true);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to save profile"); }
    finally { setBusy(false); }
  }

  if (!p) return <main className="page-container"><p>{error || "Loading profile…"}</p></main>;

  return (
    <main className="page-container" style={{ maxWidth: 850, paddingTop: 40, paddingBottom: 60 }}>
      <div className="page-heading"><span className="eyebrow">YOUR ACCOUNT</span><h1>My profile</h1><p>Update your contact details and profile photograph.</p></div>
      <form onSubmit={submit} style={{ background: "#fff", border: "1px solid #eadcc9", borderRadius: 18, padding: 26, display: "grid", gap: 16 }}>
        {error && <p role="alert" style={{ color: "#9b2929" }}>{error}</p>}
        {saved && <p style={{ color: "#267345" }}>Your profile has been updated.</p>}
        <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
          <div style={{ width: 92, height: 92, borderRadius: "50%", overflow: "hidden", background: "#f5ead9", display: "grid", placeItems: "center", fontSize: 32, color: "#782b2b" }}>
            {p.profilePhoto ? <img src={p.profilePhoto} alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : p.name.charAt(0).toUpperCase()}
          </div>
          <label>Profile picture<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => photo(e.target.files?.[0])} /><small>PNG, JPG or WebP · maximum 2 MB</small></label>
        </div>
        <label>Full name<input required maxLength={100} value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} /></label>
        <label>Email address<input value={p.email} readOnly disabled /><small>Email is your login identity and cannot be changed here.</small></label>
        <label>Mobile number<input value={p.mobileNumber || ""} onChange={(e) => setP({ ...p, mobileNumber: e.target.value })} maxLength={30} /></label>
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
      </form>
    </main>
  );
}
