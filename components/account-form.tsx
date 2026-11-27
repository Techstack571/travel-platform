"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

const RESEND_DELAY_SECONDS = 60;

export function AccountForm({ initialError = "", next = "/account" }: { initialError?: string; next?: string }) {
  const [email, setEmail] = useState("");
  const [linkRequested, setLinkRequested] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(initialError);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (resendSeconds === 0) return;
    const timer = window.setTimeout(() => {
      setResendSeconds((remaining) => Math.max(remaining - 1, 0));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  async function sendSignInLink() {
    const normalizedEmail = email.trim().toLowerCase();
    const client = getSupabaseBrowserClient();
    setError("");
    setNotice("");
    if (!client) {
      setError("Authentication is not configured. Add the Supabase URL and publishable key to .env.local.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || normalizedEmail.length > 254) {
      setError("Enter a valid email address.");
      return;
    }

    const callbackUrl = new URL("/auth/callback", window.location.origin);
    callbackUrl.searchParams.set("next", getSafeRedirectPath(next));

    setBusy(true);
    try {
      const { error: requestError } = await client.auth.signInWithOtp({
        email: normalizedEmail,
        options: { emailRedirectTo: callbackUrl.toString() },
      });
      if (requestError) {
        setError("We could not send a sign-in link right now. Check the address and try again shortly.");
        return;
      }
      setEmail(normalizedEmail);
      setLinkRequested(true);
      setResendSeconds(RESEND_DELAY_SECONDS);
      setNotice("Supabase accepted the request. If this address is allowed by your email provider, check your inbox and click the sign-in link.");
    } catch {
      setError("We could not reach Supabase to request a sign-in link. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  function requestLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendSignInLink();
  }

  function changeEmail() {
    setLinkRequested(false);
    setResendSeconds(0);
    setError("");
    setNotice("");
  }

  return (
    <form className="account-form" onSubmit={requestLink}>
      {linkRequested && <p className="otp-destination">A sign-in link was requested for <strong>{email}</strong>. Open it in this browser to finish signing in.</p>}
      {!linkRequested && <label htmlFor="email">Email address
          <input id="email" name="email" type="email" autoComplete="email" autoCapitalize="none" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} required />
      </label>}
      <button className="button-primary" type="submit" disabled={busy || (linkRequested && resendSeconds > 0)}>
        {busy ? "Requesting link…" : linkRequested ? resendSeconds > 0 ? `Resend in ${resendSeconds}s` : "Resend sign-in link →" : "Email me a sign-in link →"}
      </button>
      {error && <p role="alert" className="form-error">{error}</p>}
      {notice && <p role="status" className="form-message">{notice}</p>}
      {linkRequested && <button className="otp-text-button" type="button" onClick={changeEmail} disabled={busy}>Use a different email</button>}
    </form>
  );
}
