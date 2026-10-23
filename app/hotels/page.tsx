import Link from "next/link";
import { connection } from "next/server";
import { PageIntro } from "@/components/results";
import { StandaloneSearch } from "@/components/standalone-search";
export const instant = false;
export default async function HotelsPage({searchParams}:PageProps<"/hotels">) {
  await connection();const q=await searchParams;const destination=typeof q.destination==="string"?q.destination:"";
  return <main><header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><nav><Link href="/flights">Flights</Link><Link href="/destinations">Explore</Link></nav></header><div className="page-shell"><PageIntro kicker="STAYS" title="Find a place to stay awhile." description="Discover sample stays for your next getaway. All rates are illustrative and availability is not live."/><StandaloneSearch kind="hotel" destination={destination}/><div className="results-link-cards"><Link href="/hotel-results?destination=Dubai">Browse Dubai stays ↗</Link><Link href="/hotel-results?destination=Bali">Browse Bali stays ↗</Link><Link href="/hotel-results?destination=Paris">Browse Paris stays ↗</Link></div></div></main>;
}
