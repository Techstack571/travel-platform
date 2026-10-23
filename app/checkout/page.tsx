import Link from "next/link";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/checkout-form";
import { PageIntro } from "@/components/results";
export default function CheckoutPage(){return <main><header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><nav><Link href="/account">My trips</Link></nav></header><div className="page-shell"><PageIntro kicker="YOUR ITINERARY" title="Review your next adventure." description="Add guest details to review and save a demo booking. No travel is reserved and no payment is taken."/><Suspense fallback={<div className="empty-state">Loading your selection…</div>}><CheckoutForm/></Suspense></div></main>}
