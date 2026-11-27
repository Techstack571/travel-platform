"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/;

export function SignupForm({ next = "/account" }: { next?: string }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [sentTo, setSentTo] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const normalizedEmail = email.trim().toLowerCase();
    const name = fullName.trim();
    if (name.length < 2 || name.length > 100) return setError("Enter your full name (2 to 100 characters).");
    if (!EMAIL.test(normalizedEmail) || normalizedEmail.length > 254) return setError("Enter a valid email address.");
    if (!PASSWORD.test(password)) return setError("Use at least 10 characters, including an uppercase letter, a lowercase letter, and a number.");
    if (password !== confirm) return setError("Your passwords do not match.");
    if (!acceptedTerms) return setError("Accept the terms to create your account.");
    const client = getSupabaseBrowserClient();
    if (!client) return setError("Authentication is not configured. Add the Supabase URL and publishable key to .env.local.");

    setBusy(true);
    const callbackUrl = new URL("/auth/callback", window.location.origin);
    callbackUrl.searchParams.set("next", getSafeRedirectPath(next));
    try {
      const { error: signUpError } = await client.auth.signUp({
        email: normalizedEmail,
        password,
        options: { emailRedirectTo: callbackUrl.toString(), data: { full_name: name } },
      });
      if (signUpError) {
        const message = signUpError.message.toLowerCase();
        setError(message.includes("already") || message.includes("registered")
          ? "We could not create an account with those details. Try signing in or use another email address."
          : "We could not create your account right now. Check your details and try again.");
        return;
      }
      setSentTo(normalizedEmail);
    } catch {
      setError("We could not reach the account service. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    const client = getSupabaseBrowserClient();
    if (!client || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const { error: resendError } = await client.auth.resend({ type: "signup", email: sentTo });
      if (resendError) setError("We could not resend the verification email. Please wait a moment and try again.");
      else setNotice("If verification is still needed, a new email has been sent.");
    } catch {
      setError("We could not reach the account service. Try again shortly.");
    } finally {
      setBusy(false);
    }
  }

  if (sentTo) return <div className="account-form">
    <p role="status" className="form-message">If this address can be registered, a verification email is on its way to <strong>{sentTo}</strong>. Open the link to finish creating your account.</p>
    <button className="button-primary" type="button" onClick={() => void resend()} disabled={busy}>{busy ? "Sending…" : "Resend verification email"}</button>
    {error && <p role="alert" className="form-error">{error}</p>}
    {notice && <p role="status" className="form-message">{notice}</p>}
    <Link href="/login">Already have an account? Sign in</Link>
  </div>;

  return <form className="account-form" onSubmit={submit} noValidate>
    <label htmlFor="full-name">Full name<input id="full-name" name="name" autoComplete="name" maxLength={100} value={fullName} onChange={event => setFullName(event.target.value)} required /></label>
    <label htmlFor="signup-email">Email address<input id="signup-email" name="email" type="email" autoComplete="email" autoCapitalize="none" maxLength={254} value={email} onChange={event => setEmail(event.target.value)} required /></label>
    <label htmlFor="signup-password">Password<input id="signup-password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} required aria-describedby="password-hint" /><small id="password-hint">At least 10 characters, with uppercase, lowercase, and a number.</small></label>
    <label htmlFor="confirm-password">Confirm password<input id="confirm-password" name="confirm" type={showPassword ? "text" : "password"} autoComplete="new-password" value={confirm} onChange={event => setConfirm(event.target.value)} required /></label>
    <button className="otp-text-button" type="button" onClick={() => setShowPassword(value => !value)} aria-pressed={showPassword}>{showPassword ? "Hide passwords" : "Show passwords"}</button>
    <label className="terms-check"><input type="checkbox" checked={acceptedTerms} onChange={event => setAcceptedTerms(event.target.checked)} required /> <span>I accept the <Link href="/terms">TripGo terms</Link> and <Link href="/privacy">privacy notice</Link>.</span></label>
    {error && <p role="alert" className="form-error">{error}</p>}
    <button className="button-primary" type="submit" disabled={busy}>{busy ? "Creating account…" : "Create account →"}</button>
    <Link href={`/login?next=${encodeURIComponent(getSafeRedirectPath(next))}`}>Already have an account? Sign in</Link>
  </form>;
}
