"use client";

import { useState, type FormEvent } from "react";

export function ProfileForm({ initialName, initialPhone, email }: { initialName: string; initialPhone: string; email: string }) {
  const [name, setName] = useState(initialName);
  const [phone, setPhone] = useState(initialPhone);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage("");
    const fullName = name.trim(); const normalizedPhone = phone.trim();
    if (fullName.length < 2 || fullName.length > 100) { setError("Enter a name between 2 and 100 characters."); return; }
    if (normalizedPhone.length > 30 || (normalizedPhone && !/^[+\d().\s-]{7,30}$/.test(normalizedPhone))) { setError("Enter a valid phone number, or leave the field empty."); return; }
    setBusy(true);
    try {
      const response = await fetch("/api/account/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fullName, phone: normalizedPhone || null }) });
      const data = await response.json();
      if (!response.ok) { setError(data.error ?? "We could not save your profile."); return; }
      setMessage("Your profile has been updated.");
    } catch { setError("We could not reach the account service. Try again."); }
    finally { setBusy(false); }
  }
  return <form className="account-form profile-form" onSubmit={submit} noValidate>
    <label htmlFor="profile-name">Full name<input id="profile-name" autoComplete="name" minLength={2} maxLength={100} value={name} onChange={event => setName(event.target.value)} required /></label>
    <label htmlFor="profile-email">Email address<input id="profile-email" type="email" value={email} readOnly aria-describedby="email-note" /></label><small id="email-note">Email is managed by your sign-in provider.</small>
    <label htmlFor="profile-phone">Phone number <span>(optional)</span><input id="profile-phone" type="tel" autoComplete="tel" maxLength={30} value={phone} onChange={event => setPhone(event.target.value)} /></label>
    <div className="profile-image-placeholder"><b>Profile image</b><span>Image uploads are unavailable because Supabase Storage is not configured.</span></div>
    {error && <p role="alert" className="form-error">{error}</p>}{message && <p role="status" className="form-message">{message}</p>}
    <button className="button-primary" type="submit" disabled={busy}>{busy ? "Saving…" : "Save profile →"}</button>
  </form>;
}
