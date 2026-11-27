import Link from "next/link";
import { SignupForm } from "@/components/signup-form";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

export const instant = false;

export default async function SignupPage({ searchParams }: PageProps<"/signup">) {
  const params = await searchParams;
  const next = getSafeRedirectPath(typeof params.next === "string" ? params.next : null);
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  if (user) redirect(next);
  return <main className="auth-page">
    <Link href="/" className="brand" aria-label="TripGo home">trip<span>go</span><b>✳</b></Link>
    <section className="auth-card">
      <div className="eyebrow">START YOUR TRIPGO ACCOUNT</div>
      <h1>Make room for somewhere good.</h1>
      <p>Create an account and verify your email to access your TripGo travel space.</p>
      <SignupForm next={next} />
    </section>
  </main>;
}
