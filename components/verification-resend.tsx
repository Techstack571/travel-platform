"use client";

import { useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

export function VerificationResend({ email }: { email: string }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function resend() {
    const client = getSupabaseBrowserClient();
    if (!client || !email || busy) return;
    setBusy(true); setMessage("");
    try {
      const { error } = await client.auth.resend({ type: "signup", email });
      setMessage(error ? "We could not resend the verification email. Try again shortly." : "If verification is still needed, a new email has been sent.");
    } catch { setMessage("We could not reach the account service. Try again shortly."); }
    finally { setBusy(false); }
  }
  return <div className="verification-resend"><button className="otp-text-button" type="button" onClick={() => void resend()} disabled={busy || !email}>{busy ? "Sending…" : "Resend verification email"}</button>{message && <p role="status">{message}</p>}</div>;
}
