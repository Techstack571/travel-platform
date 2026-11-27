import Link from "next/link";
import { ResetPasswordForm } from "@/components/recovery-forms";

export default function ResetPasswordPage() {
  return <main className="auth-page"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><section className="auth-card">
    <div className="eyebrow">ACCOUNT RECOVERY</div><h1>Choose a new password.</h1><p>Use at least 10 characters, including uppercase, lowercase, and a number.</p><ResetPasswordForm />
  </section></main>;
}
