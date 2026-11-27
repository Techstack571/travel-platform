"use client";

import { useState, type FormEvent } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

export function PasswordLoginForm({ next = "/account" }: { next?: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || normalizedEmail.length > 254 || !password) { setError("Enter a valid email address and password."); return; }
    const client = getSupabaseBrowserClient();
    if (!client) { setError("Authentication is not configured. Add the Supabase URL and publishable key to .env.local."); return; }
    setBusy(true);
    try {
      const { error: signInError } = await client.auth.signInWithPassword({ email: normalizedEmail, password });
      if (signInError) { setError("We could not sign you in. Check your email and password, or use a sign-in link."); return; }
      window.location.assign(getSafeRedirectPath(next));
    } catch { setError("We could not reach the account service. Check your connection and try again."); }
    finally { setBusy(false); }
  }
  return <form className="account-form password-login-form" onSubmit={submit} noValidate>
    <div className="auth-divider"><span>OR USE YOUR PASSWORD</span></div>
    <label htmlFor="password-email">Email address<input id="password-email" type="email" autoComplete="email" autoCapitalize="none" maxLength={254} value={email} onChange={event => setEmail(event.target.value)} required /></label>
    <label htmlFor="login-password">Password<input id="login-password" type={visible ? "text" : "password"} autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required /></label>
    <button type="button" className="otp-text-button" onClick={() => setVisible(value => !value)} aria-pressed={visible}>{visible ? "Hide password" : "Show password"}</button>
    {error && <p role="alert" className="form-error">{error}</p>}
    <button className="button-primary" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in with password →"}</button>
  </form>;
}
