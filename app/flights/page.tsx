import Link from "next/link";
import { connection } from "next/server";
import { PageIntro } from "@/components/results";
import { FlightSearchForm } from "@/components/flight-search-form";
export const instant = false;
export default async function FlightsPage({ searchParams }: PageProps<"/flights">) {
  await connection(); const q=await searchParams; const destination=typeof q.destination==="string"?q.destination:"";
  return <main><header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><nav><Link href="/hotels">Stays</Link><Link href="/destinations">Explore</Link></nav></header><div className="page-shell"><PageIntro kicker="FLIGHTS" title="Your next takeoff starts here." description="Search sample flight options and compare your way. All fares are illustrative demo prices."/><section className="flight-standalone-card"><FlightSearchForm destination={destination}/></section><div className="results-link-cards"><Link href="/flight-results?from=Bengaluru&to=Dubai&date=2026-12-10">Browse sample Bengaluru → Dubai flights ↗</Link><Link href="/flight-results?from=Mumbai&to=Paris&date=2026-12-10">Browse sample Mumbai → Paris flights ↗</Link></div></div></main>;
}
