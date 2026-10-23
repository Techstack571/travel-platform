"use client";
import { useState } from "react";
import type { BusOption } from "@/lib/mobility-data";
import { money } from "@/lib/travel-data";
export function BusSeatBooking({bus}:{bus:BusOption}) {
  const [selected,setSelected]=useState<string[]>([]); const [confirmed,setConfirmed]=useState(false);
  const seats=bus.busType.toLowerCase().includes("sleeper")?["L1","L2","L3","L4","L5","L6","U1","U2","U3","U4","U5","U6"]:["1A","1B","1C","2A","2B","2C","3A","3B","3C","4A","4B","4C"];
  return <section className="seat-booking"><div><span className="eyebrow">SAMPLE SEAT MAP</span><h2>Select seats</h2><p>Seat positions are illustrative demo data. They do not reflect live operator inventory.</p><div className="seat-grid">{seats.map(seat=>{const available=bus.availableSeats.includes(seat);const active=selected.includes(seat);return <button key={seat} type="button" disabled={!available||confirmed} aria-pressed={active} className={`seat ${!available?"unavailable":""} ${active?"selected":""}`} onClick={()=>setSelected(prev=>active?prev.filter(s=>s!==seat):[...prev,seat])}>{seat}</button>;})}</div><div className="seat-legend"><span>Available sample seat</span><span className="chosen">Selected</span><span className="blocked">Unavailable sample seat</span></div></div><aside className="seat-summary"><h3>Your demo selection</h3><p>{selected.length ? selected.join(", ") : "Choose one or more sample seats."}</p><b>{money(selected.length*bus.price)}</b><span>illustrative total</span><button className="button-primary" disabled={!selected.length||confirmed} onClick={()=>setConfirmed(true)}>{confirmed?"Selection confirmed":"Continue demo"}</button>{confirmed&&<p role="status">Demo selection complete. No seat was reserved, payment taken, or booking stored.</p>}</aside></section>;
}
