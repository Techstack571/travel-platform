"use client";
import { useState } from "react";
import { money } from "@/lib/travel-data";
export function PackageEstimate({price}:{price:number}){const [travelers,setTravelers]=useState(2);return <section className="package-estimate"><h2>Shape this sample</h2><label>Travellers<select value={travelers} onChange={e=>setTravelers(Number(e.target.value))}>{[1,2,3,4,5,6].map(n=><option key={n} value={n}>{n}</option>)}</select></label><p>Illustrative estimate for {travelers} {travelers===1?"traveller":"travellers"}</p><b>{money(price*travelers)}</b><small>Sample rate multiplied by traveller count. This is not a quote, booking, or availability check.</small></section>}
