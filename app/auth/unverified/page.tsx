import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import { VerificationResend } from "@/components/verification-resend";

export const instant = false;

export default async function UnverifiedPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/login");
  if (user.email_confirmed_at) redirect("/account");
  return <main className="confirmation-card"><div className="confirmation-icon">✉</div><div className="eyebrow">VERIFY YOUR EMAIL</div><h1>One quick step.</h1><p>Verify your email address before opening account features. Check your inbox for the confirmation link.</p><VerificationResend email={user.email ?? ""}/><div className="confirmation-actions"><Link href="/login">Back to sign in</Link><form action="/auth/signout" method="post"><button className="otp-text-button" type="submit">Sign out</button></form></div></main>;
}
