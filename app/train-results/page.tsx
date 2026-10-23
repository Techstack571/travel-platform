import Link from "next/link";
import { connection } from "next/server";
import { trains } from "@/lib/mobility-data";
import { PageIntro } from "@/components/results";
import { money } from "@/lib/travel-data";
export const instant=false;
export default async function TrainResults({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){await connection();const q=await searchParams;const from=typeof q.from==="string"?q.from:"";const to=typeof q.to==="string"?q.to:"";const rows=trains.filter(t=>(!from||t.from.toLowerCase().includes(from.toLowerCase()))&&(!to||t.to.toLowerCase().includes(to.toLowerCase())));return <main><header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><nav><Link href="/trains">Edit search</Link><Link href="/account/bookings">My bookings</Link></nav></header><div className="page-shell"><PageIntro kicker="SAMPLE TRAIN RESULTS" title={`${from||"Routes"} to ${to||"explore"}.`} description="Sample timetable and fare data only. TripGo does not check live schedules, seat availability, or provide ticketing."/><div className="results-list">{rows.map(t=><article className="result-card mobility-card" key={t.id}><div className="carrier-mark">R</div><div className="mobility-main"><span className="eyebrow">TRAIN {t.number} · SAMPLE TIMETABLE</span><h2>{t.name}</h2><p><b>{t.depart}</b> {t.from} <span>→</span> <b>{t.arrive}</b> {t.to} · {t.duration}</p><div className="train-fares">{t.classes.map(c=><span key={c.code}>{c.label} <b>{money(c.sampleFare)}</b> <small>sample</small></span>)}</div></div></article>)}</div>{!rows.length&&<div className="empty-state">No sample trains match these stations. Try Bengaluru–Chennai, Delhi–Jaipur, or Mumbai–Goa.</div>}</div></main>}


