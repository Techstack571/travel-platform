import Link from "next/link";
import { AccountForm } from "@/components/account-form";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getSafeRedirectPath } from "@/lib/safe-redirect";
import { redirect } from "next/navigation";
import { PasswordLoginForm } from "@/components/password-login-form";

export const instant = false;

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const next = getSafeRedirectPath(typeof params.next === "string" ? params.next : null);
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  if (user) redirect(next);
  const initialError = params.auth_error === "callback"
    ? "That sign-in link could not be completed. It may have expired or already been used. Request a new link and open it in the same browser."
    : "";

  return (
    <main className="auth-page">
      <Link href="/" className="brand" aria-label="TripGo home">trip<span>go</span><b>✳</b></Link>
      <section className="auth-card">
        <div className="eyebrow">YOUR TRIPGO ACCOUNT</div>
        <h1>Sign in with email.</h1>
        <p>Use a one-time sign-in link or your account password to access your TripGo travel space.</p>
        <AccountForm initialError={initialError} next={next} />
        <PasswordLoginForm next={next} />
        <div className="auth-links"><Link href={`/signup?next=${encodeURIComponent(next)}`}>Create an account</Link><Link href="/forgot-password">Forgot password?</Link></div>
      </section>
    </main>
  );
}
