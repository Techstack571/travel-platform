import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

export const instant = false;

export default async function VerifiedPage({ searchParams }: PageProps<"/auth/verified">) {
  const params = await searchParams;
  const next = getSafeRedirectPath(typeof params.next === "string" ? params.next : null);
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  return <main className="confirmation-card"><div className="confirmation-icon">✓</div><div className="eyebrow">EMAIL VERIFIED</div><h1>You’re all set.</h1><p>{user?.email ? `Your email ${user.email} is verified.` : "Your verification link has been accepted."} Your TripGo account is ready.</p><div className="confirmation-actions"><Link href={next} className="button-primary">Continue to TripGo →</Link><Link href="/account">Account overview</Link></div></main>;
}
