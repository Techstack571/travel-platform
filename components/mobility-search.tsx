"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowIcon, SwapIcon } from "@/components/arrow-icon";

function localDate(date: Date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`; }
export function MobilitySearch({ kind }: { kind: "bus" | "train" }) {
  const router = useRouter(); const [from,setFrom]=useState(kind === "bus" ? "Bengaluru" : "Bengaluru"); const [to,setTo]=useState(kind === "bus" ? "Mysuru" : "Chennai"); const [date,setDate]=useState(""); const [today,setToday]=useState(""); const [error,setError]=useState("");
  useEffect(()=>{const timer=window.setTimeout(()=>setToday(localDate(new Date())),0);return()=>window.clearTimeout(timer);},[]);
  function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setError("");if(!from.trim()||!to.trim()||from.trim().toLowerCase()===to.trim().toLowerCase())return setError("Choose two different cities.");if(!date||date<today)return setError("Choose a travel date from today onwards.");router.push(`/${kind === "bus" ? "bus-results" : "train-results"}?${new URLSearchParams({from,to,date})}`);}
  return <form className="inline-search mobility-search" onSubmit={submit}><label>From<input value={from} onChange={e=>setFrom(e.target.value)} required placeholder="Origin city"/></label><button className="swap-button" type="button" aria-label="Swap origin and destination" onClick={()=>{setFrom(to);setTo(from);}}><SwapIcon/></button><label>To<input value={to} onChange={e=>setTo(e.target.value)} required placeholder="Destination city"/></label><label>Travel date<input type="date" value={date} min={today||undefined} onChange={e=>setDate(e.target.value)} required/></label><button className="button-primary">Search {kind === "bus" ? "buses" : "trains"} <ArrowIcon/></button>{error&&<p className="form-error" role="alert">{error}</p>}</form>;
}

