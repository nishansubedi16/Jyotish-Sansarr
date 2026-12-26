import { useEffect, useRef, useState, type FormEvent } from "react";
import { Camera, CheckCircle2, Clock3, Save, UserRound } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import { astrologerApi } from "../../api/services";

type ProfileData = {
  id: number; name: string; email: string; mobileNumber?: string | null;
  profilePhoto?: string | null; yearsExperience?: number | null; expertise?: string | null;
  languages?: string | null; biography?: string | null; consultationFee?: number | null;
  availability?: string | null;
};

const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

export default function Profile() {
  const { updateUser } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [photoName, setPhotoName] = useState("");

  useEffect(() => {
    astrologerApi.profile().then(setProfile).catch((e) => setError(e.message || "Unable to load your profile."));
  }, []);

  function update<K extends keyof ProfileData>(key: K, value: ProfileData[K]) {
    setProfile((current) => current ? { ...current, [key]: value } : current);
    setSaved(false);
  }

  async function handlePhoto(file?: File) {
    if (!file || !profile) return;
    setError(""); setSaved(false);
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Please choose a JPG or PNG profile photo.");
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setError("Your profile photo must be 2 MB or smaller.");
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    const imageUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(imageUrl);
      // Centre-crop to a consistent passport portrait: 420 × 540 (7:9).
      const canvas = document.createElement("canvas");
      canvas.width = 420; canvas.height = 540;
      const ctx = canvas.getContext("2d");
      if (!ctx) { setError("Your browser could not process this photo."); return; }
      const targetRatio = 420 / 540;
      const sourceRatio = image.width / image.height;
      let sx = 0, sy = 0, sw = image.width, sh = image.height;
      if (sourceRatio > targetRatio) { sw = image.height * targetRatio; sx = (image.width - sw) / 2; }
      else { sh = image.width / targetRatio; sy = (image.height - sh) / 2; }
      ctx.drawImage(image, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
      update("profilePhoto", canvas.toDataURL("image/jpeg", 0.9));
      setPhotoName(file.name);
    };
    image.onerror = () => { URL.revokeObjectURL(imageUrl); setError("This image could not be opened. Please choose another file."); };
    image.src = imageUrl;
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!profile) return;
    setError(""); setSaved(false); setSaving(true);
    try {
      await astrologerApi.updateProfile({
        name: profile.name.trim(), mobileNumber: profile.mobileNumber || null,
        profilePhoto: profile.profilePhoto || null,
        yearsExperience: Number(profile.yearsExperience ?? 0), expertise: profile.expertise || "",
        languages: profile.languages || "", biography: profile.biography || "",
        availability: profile.availability || "",
      });
      updateUser({ name: profile.name.trim(), profilePhoto: profile.profilePhoto, mobileNumber: profile.mobileNumber });
      setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save your profile. Please try again.");
    } finally { setSaving(false); }
  }

  if (!profile) return <div className="profile-loading">{error || "Loading your profile…"}</div>;

  return (
    <div className="astrologer-profile-page">
      <header className="page-heading profile-page-heading">
        <div><span className="eyebrow">YOUR PUBLIC PRESENCE</span><h2>Profile & availability</h2><p>Manage the information customers see when they view your astrologer profile.</p></div>
        <span className="profile-secure-note"><CheckCircle2 size={16}/> Your account is protected</span>
      </header>

      {error && <div className="profile-alert profile-alert-error" role="alert">{error}</div>}
      {saved && <div className="profile-alert profile-alert-success" role="status"><CheckCircle2 size={17}/> Your profile has been updated successfully.</div>}

      <form onSubmit={submit} className="profile-editor">
        <section className="profile-panel profile-photo-panel">
          <div className="profile-panel-heading"><div><span className="profile-section-kicker">PROFILE PHOTO</span><h3>Your photograph</h3><p>This photo appears on your public consultation card.</p></div></div>
          <div className="profile-photo-content">
            <div className="profile-photo-preview">{profile.profilePhoto ? <img src={profile.profilePhoto} alt="Your profile"/> : <UserRound size={48}/>}</div>
            <div className="profile-photo-actions">
              <strong>Use a clear, professional photograph</strong>
              <p>Passport portrait · automatically cropped to 420 × 540 px · JPG or PNG · Maximum 2 MB.</p>
              {photoName && <small className="profile-file-name">Selected: {photoName}</small>}
              <input ref={fileRef} className="profile-file-input" type="file" accept="image/jpeg,image/png" onChange={(e) => handlePhoto(e.target.files?.[0])}/>
              <button type="button" className="secondary profile-upload-button" onClick={() => fileRef.current?.click()}><Camera size={16}/> Upload photograph</button>
              {profile.profilePhoto && <button type="button" className="profile-remove-photo" onClick={() => { update("profilePhoto", null); setPhotoName(""); if (fileRef.current) fileRef.current.value = ""; }}>Remove photo</button>}
            </div>
          </div>
        </section>

        <section className="profile-panel">
          <div className="profile-panel-heading"><span className="profile-section-kicker">BASIC INFORMATION</span><h3>Personal details</h3><p>Keep your contact information up to date.</p></div>
          <div className="profile-fields-grid">
            <label>Full name<input value={profile.name} maxLength={100} onChange={(e) => update("name", e.target.value)} required/></label>
            <label>Email address <span className="profile-field-note">Login ID · cannot be changed</span><input value={profile.email} disabled readOnly/></label>
            <label>Mobile number<input value={profile.mobileNumber || ""} maxLength={20} onChange={(e) => update("mobileNumber", e.target.value)} placeholder="Enter your contact number"/></label>
            <label>Years of experience<input type="number" min="0" max="80" value={profile.yearsExperience ?? 0} onChange={(e) => update("yearsExperience", Number(e.target.value))}/></label>
          </div>
        </section>

        <section className="profile-panel">
          <div className="profile-panel-heading"><span className="profile-section-kicker">PROFESSIONAL DETAILS</span><h3>Astrology practice</h3><p>Help customers understand your background and areas of guidance.</p></div>
          <div className="profile-fields-grid">
            <label>Areas of expertise<input value={profile.expertise || ""} maxLength={500} onChange={(e) => update("expertise", e.target.value)} placeholder="e.g. Kundali, Career, Marriage"/></label>
            <label>Languages<input value={profile.languages || ""} maxLength={250} onChange={(e) => update("languages", e.target.value)} placeholder="e.g. Nepali, English, Hindi"/></label>
            <label className="profile-field-full">Professional biography<textarea rows={4} maxLength={1200} value={profile.biography || ""} onChange={(e) => update("biography", e.target.value)} placeholder="Introduce your experience, approach and the guidance you provide."/><small>{(profile.biography || "").length}/1200 characters</small></label>
          </div>
          <p className="profile-protected-note">Consultation fees and verification details are managed by Jyotish Sansar administrators to protect existing bookings and account verification.</p>
        </section>

        <section className="profile-panel">
          <div className="profile-panel-heading"><span className="profile-section-kicker">WORKING HOURS</span><h3>Availability</h3><p>Let customers know when you are generally available.</p></div>
          <label className="profile-availability-field">Available days and time slots<textarea rows={4} maxLength={1000} value={profile.availability || ""} onChange={(e) => update("availability", e.target.value)} placeholder="e.g. Sunday–Friday, 10:00 AM–5:00 PM"/></label>
          <div className="profile-availability-hint"><Clock3 size={16}/> Keep your availability accurate so customers can plan their consultation requests.</div>
        </section>

        <div className="profile-save-bar"><span>Your changes will update your public astrologer profile.</span><button className="primary" type="submit" disabled={saving}><Save size={16}/>{saving ? "Saving changes…" : "Save changes"}</button></div>
      </form>
    </div>
  );
}
