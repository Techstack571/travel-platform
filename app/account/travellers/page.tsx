import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { AccountNav } from "@/components/account-nav";

export const instant = false;

export default async function TravellersPage() {
  const supabase = await createSupabaseServerClient(); const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/login?next=%2Faccount%2Ftravellers");
  if (!user.email_confirmed_at) redirect("/auth/unverified");
  return <main><header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><AccountNav active="/account/travellers"/></header><section className="page-shell"><div className="page-intro"><div className="eyebrow">SAVED TRAVELLERS</div><h1>Your travel companions.</h1><p>Saved traveller details will be available here when that feature is connected.</p></div><div className="empty-state">No traveller data is stored in TripGo yet.</div></section></main>;
}
