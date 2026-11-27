import Link from "next/link";
import { ForgotPasswordForm } from "@/components/recovery-forms";

export default function ForgotPasswordPage() {
  return <main className="auth-page"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><section className="auth-card">
    <div className="eyebrow">ACCOUNT RECOVERY</div><h1>Reset your password.</h1><p>Enter your email and we’ll send a secure password reset link if an account matches.</p><ForgotPasswordForm />
  </section></main>;
}
