import Link from "next/link";
import { notFound } from "next/navigation";
import { buses } from "@/lib/mobility-data";
import { BusSeatBooking } from "@/components/bus-seat-booking";
import { PageIntro } from "@/components/results";
export const instant = false;
export default async function BusDetail({params}:{params:Promise<{id:string}>}){const {id}=await params;const bus=buses.find(b=>b.id===id);if(!bus)notFound();return <main><header className="simple-header"><Link href="/buses" className="brand">trip<span>go</span><b>✳</b></Link><nav><Link href={`/bus-results?from=${encodeURIComponent(bus.from)}&to=${encodeURIComponent(bus.to)}`}>Back to route</Link></nav></header><div className="page-shell"><PageIntro kicker="BUS SEAT DEMO" title={`${bus.from} to ${bus.to}.`} description={`${bus.operator} · ${bus.busType} · Sample departure ${bus.depart}. This is not a live schedule.`}/><BusSeatBooking bus={bus}/></div></main>}

