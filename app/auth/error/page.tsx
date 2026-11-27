import Link from "next/link";

export const instant = false;

export default async function AuthErrorPage({ searchParams }: PageProps<"/auth/error">) {
  const params = await searchParams;
  const isRecovery = params.kind === "recovery";
  return <main className="confirmation-card"><div className="confirmation-icon error-icon">!</div><div className="eyebrow">LINK UNAVAILABLE</div><h1>This link can’t be used.</h1><p>{isRecovery ? "The password reset link is invalid or expired. Request a fresh link to continue." : "This sign-in or verification link is invalid, expired, or has already been used. Request a new email and open its link in the same browser."}</p><div className="confirmation-actions"><Link href={isRecovery ? "/forgot-password" : "/login"} className="button-primary">{isRecovery ? "Request a reset link" : "Request a new sign-in link"}</Link><Link href="/">Back to TripGo</Link></div></main>;
}
