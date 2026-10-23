import Link from "next/link";
import { connection } from "next/server";
import { PageIntro } from "@/components/results";
import { holidayPackages } from "@/lib/mobility-data";
import { money } from "@/lib/travel-data";
export const instant=false;
export default async function HolidayResults({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){await connection();const q=await searchParams;const destination=typeof q.destination==="string"?q.destination.trim():"";const rows=holidayPackages.filter(p=>!destination||`${p.destination} ${p.title} ${p.summary}`.toLowerCase().includes(destination.toLowerCase()));return <main><header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><nav><Link href="/holidays">Edit search</Link></nav></header><div className="page-shell"><PageIntro kicker="SAMPLE PACKAGE IDEAS" title={destination?`Ideas for ${destination}.`:"Find a trip that feels like you."} description="Sample itineraries and illustrative prices. Availability is not checked and no booking or enquiry is submitted."/><div className="package-grid">{rows.map(p=><Link href={`/holidays/${p.id}`} className="package-card" key={p.id}><div style={{backgroundImage:`url('${p.scene}')`}}/><span className="eyebrow">{p.duration} · SAMPLE</span><h2>{p.title}</h2><p>{p.destination}</p><b>From {money(p.price)} <small>per person · illustrative</small></b></Link>)}</div>{!rows.length&&<div className="empty-state">No sample package matches. Browse all <Link href="/holidays">holiday ideas</Link>.</div>}</div></main>}


