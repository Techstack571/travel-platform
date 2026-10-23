import Link from "next/link";
import { PageIntro } from "@/components/results";
import { HolidaySearch } from "@/components/holiday-search";
import { holidayPackages } from "@/lib/mobility-data";
import { money } from "@/lib/travel-data";
export default function HolidaysPage(){return <main><header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><nav><Link href="/flights">Flights</Link><Link href="/hotels">Stays</Link><Link href="/destinations">Explore</Link></nav></header><div className="page-shell"><PageIntro kicker="HOLIDAY IDEAS · SAMPLE PLANS" title="A few days away can go a long way." description="Browse illustrative itineraries and example per-person prices to help shape an idea. No package, transport, stay or activity is reserved."/><HolidaySearch/><div className="package-grid">{holidayPackages.map(p=><Link href={`/holidays/${p.id}`} className="package-card" key={p.id}><div style={{backgroundImage:`url('${p.scene}')`}}/><span className="eyebrow">{p.duration} · SAMPLE</span><h2>{p.title}</h2><p>{p.destination}</p><b>From {money(p.price)} <small>per person · illustrative</small></b></Link>)}</div></div></main>}
