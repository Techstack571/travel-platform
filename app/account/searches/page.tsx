import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { AccountNav } from "@/components/account-nav";

export const instant = false;

export default async function SearchesPage() {
  const supabase = await createSupabaseServerClient(); const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/login?next=%2Faccount%2Fsearches");
  if (!user.email_confirmed_at) redirect("/auth/unverified");
  return <main><header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><AccountNav active="/account/searches"/></header><section className="page-shell"><div className="page-intro"><div className="eyebrow">RECENT SEARCHES</div><h1>Pick up where you left off.</h1><p>Recent search history is not stored yet.</p></div><div className="empty-state">Search for flights, stays, buses, trains, or holiday ideas to get started.</div><Link className="button-primary" href="/">Explore TripGo →</Link></section></main>;
}
