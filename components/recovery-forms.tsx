"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/;

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL.test(normalizedEmail) || normalizedEmail.length > 254) { setError("Enter a valid email address."); return; }
    const client = getSupabaseBrowserClient();
    if (!client) { setError("Authentication is not configured. Add the Supabase URL and publishable key to .env.local."); return; }
    setBusy(true);
    try {
      const redirectTo = new URL("/auth/callback?next=%2Freset-password", window.location.origin).toString();
      const { error: requestError } = await client.auth.resetPasswordForEmail(normalizedEmail, { redirectTo });
      if (requestError) setError("We could not send a reset link right now. Please try again shortly.");
      else setSent(true);
    } catch { setError("We could not reach the account service. Check your connection and try again."); }
    finally { setBusy(false); }
  }
  if (sent) return <div className="account-form"><p role="status" className="form-message">If an account matches that address, a password reset email is on its way. Check your inbox and follow the link in this browser.</p><Link href="/login">Back to sign in</Link></div>;
  return <form className="account-form" onSubmit={submit} noValidate><label htmlFor="recovery-email">Email address<input id="recovery-email" type="email" autoComplete="email" maxLength={254} value={email} onChange={event => setEmail(event.target.value)} required /></label>{error && <p role="alert" className="form-error">{error}</p>}<button className="button-primary" type="submit" disabled={busy}>{busy ? "Sending…" : "Send reset link →"}</button><Link href="/login">Back to sign in</Link></form>;
}

export function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    if (!PASSWORD.test(password)) { setError("Use at least 10 characters, including uppercase, lowercase, and a number."); return; }
    if (password !== confirm) { setError("Your passwords do not match."); return; }
    const client = getSupabaseBrowserClient();
    if (!client) { setError("Authentication is not configured. Please contact support."); return; }
    setBusy(true);
    try {
      const { data: { session }, error: sessionError } = await client.auth.getSession();
      if (sessionError || !session) { setReady(false); setError("This reset link is invalid or has expired. Request a new one to continue."); return; }
      setReady(true);
      const { error: updateError } = await client.auth.updateUser({ password });
      if (updateError) { setError("We could not update your password. The reset link may have expired; request a new one and try again."); return; }
      await client.auth.signOut();
      setDone(true);
    } catch { setError("We could not complete the password reset. Request a new link and try again."); }
    finally { setBusy(false); }
  }
  if (done) return <div className="account-form"><p role="status" className="form-message">Your password has been updated. Sign in with your new password when password sign-in is enabled for this project.</p><Link href="/login">Return to sign in</Link></div>;
  return <form className="account-form" onSubmit={submit} noValidate><label htmlFor="new-password">New password<input id="new-password" type="password" autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} required /></label><label htmlFor="new-password-confirm">Confirm new password<input id="new-password-confirm" type="password" autoComplete="new-password" value={confirm} onChange={event => setConfirm(event.target.value)} required /></label>{error && <p role="alert" className="form-error">{error}</p>}<button className="button-primary" type="submit" disabled={busy}>{busy ? "Updating…" : "Update password →"}</button>{ready && <p className="form-message">Recovery session verified.</p>}</form>;
}
