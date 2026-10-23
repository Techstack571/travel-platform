import Link from "next/link";
import { AccountForm } from "@/components/account-form";

export const instant = false;

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const initialError = params.auth_error === "callback"
    ? "That sign-in link could not be completed. It may have expired or already been used. Request a new link and open it in the same browser."
    : "";

  return (
    <main className="auth-page">
      <Link href="/" className="brand" aria-label="TripGo home">trip<span>go</span><b>✳</b></Link>
      <section className="auth-card">
        <div className="eyebrow">YOUR TRIPGO ACCOUNT</div>
        <h1>Sign in with email.</h1>
        <p>We&apos;ll email you a one-time sign-in link to access your saved demo bookings.</p>
        <AccountForm initialError={initialError} />
      </section>
    </main>
  );
}
