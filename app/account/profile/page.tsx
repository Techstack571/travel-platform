import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { AccountNav } from "@/components/account-nav";
import { ProfileForm } from "@/components/profile-form";

export const instant = false;

export default async function ProfilePage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/login?next=%2Faccount%2Fprofile");
  if (!user.email_confirmed_at) redirect("/auth/unverified");
  const { data: profile, error } = await supabase!.from("profiles").select("full_name,phone,email").eq("id", user.id).maybeSingle();
  return <main><header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><AccountNav active="/account/profile"/></header><section className="page-shell"><div className="page-intro"><div className="eyebrow">YOUR PROFILE</div><h1>Personal details.</h1><p>Keep the details on your account up to date.</p></div>{error ? <div className="empty-state">Profile storage is not set up yet. Review and manually apply the optional profile migration in <code>supabase/migrations/202611270001_profiles.sql</code>.</div> : <ProfileForm initialName={profile?.full_name ?? user.user_metadata?.full_name ?? ""} initialPhone={profile?.phone ?? ""} email={profile?.email ?? user.email ?? ""}/>}</section></main>;
}
