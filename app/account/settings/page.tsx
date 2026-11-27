import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { AccountNav } from "@/components/account-nav";

export const instant = false;

export default async function SettingsPage() {
  const supabase = await createSupabaseServerClient(); const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/login?next=%2Faccount%2Fsettings");
  if (!user.email_confirmed_at) redirect("/auth/unverified");
  return <main><header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><AccountNav active="/account/settings"/></header><section className="page-shell"><div className="page-intro"><div className="eyebrow">ACCOUNT SETTINGS</div><h1>Your account preferences.</h1><p>Manage your TripGo account details.</p></div><div className="results-link-cards"><Link href="/account/profile">Update profile →</Link><Link href="/forgot-password">Reset password →</Link></div><div className="empty-state">Password sign-in availability depends on your Supabase Email provider configuration.</div></section></main>;
}
