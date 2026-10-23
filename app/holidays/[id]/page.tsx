import Link from "next/link";
import { notFound } from "next/navigation";
import { holidayPackages } from "@/lib/mobility-data";
import { money } from "@/lib/travel-data";
import { PackageEstimate } from "@/components/package-estimate";
export const instant = false;
export default async function HolidayDetail({params}:{params:Promise<{id:string}>}){const {id}=await params;const trip=holidayPackages.find(p=>p.id===id);if(!trip)notFound();return <main><header className="simple-header"><Link href="/holidays" className="brand">trip<span>go</span><b>✳</b></Link><nav><Link href="/destinations">Destinations</Link></nav></header><div className="holiday-hero" style={{backgroundImage:`url('${trip.scene}')`}}/><div className="detail-copy"><span className="eyebrow">SAMPLE ITINERARY · {trip.duration}</span><h1>{trip.title}</h1><p>{trip.summary}</p><p><b>{trip.destination}</b> · From {money(trip.price)} per person (illustrative)</p><PackageEstimate price={trip.price}/><section><h2>Day by day</h2><ol className="itinerary">{trip.itinerary.map(d=><li key={d.day}><b>Day {d.day} · {d.title}</b><p>{d.description}</p></li>)}</ol></section><div className="package-inclusions"><section><h2>Included in this sample</h2><ul>{trip.inclusions.map(x=><li key={x}>{x}</li>)}</ul></section><section><h2>Not included</h2><ul>{trip.exclusions.map(x=><li key={x}>{x}</li>)}</ul></section></div><p className="offer-disclaimer">This is an illustrative plan, not a live offer. No provider, accommodation, transport or activity has been contacted or reserved.</p><Link className="button-primary" href="/holidays">Explore more sample ideas →</Link></div></main>}


