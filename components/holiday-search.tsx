"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
export function HolidaySearch(){const router=useRouter();const [destination,setDestination]=useState("");const [travelers,setTravelers]=useState("2");return <form className="inline-search holiday-search" onSubmit={e=>{e.preventDefault();router.push(`/holiday-results?${new URLSearchParams({destination,travelers})}`);}}><label>Where would you like to go?<input value={destination} onChange={e=>setDestination(e.target.value)} placeholder="India, island, mountains…"/></label><label>Travellers<select value={travelers} onChange={e=>setTravelers(e.target.value)}>{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></label><button className="button-primary">Explore sample trips <ArrowIcon/></button></form>}
