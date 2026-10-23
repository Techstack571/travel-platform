"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { flights, hotels, money } from "@/lib/travel-data";

export function Results({ kind, destination, origin }: { kind: "flight" | "hotel"; destination?: string; origin?: string }) {
  const [sort, setSort] = useState("recommended");
  const [max, setMax] = useState(60000);
  const [nonstop, setNonstop] = useState(false);
  const [airline, setAirline] = useState("");
  const [departure, setDeparture] = useState("");
  const [amenity, setAmenity] = useState("");
  const [property, setProperty] = useState("");
  const [minRating, setMinRating] = useState(0);
  const rows = useMemo(() => kind === "flight"
    ? flights.filter(f => (!destination || f.to.toLowerCase().includes(destination.toLowerCase())) && (!origin || f.from.toLowerCase().includes(origin.toLowerCase())) && f.price <= max && (!nonstop || !f.stops) && (!airline || f.airline === airline) && (!departure || (departure === "morning" ? Number(f.depart.slice(0,2)) < 12 : departure === "afternoon" ? Number(f.depart.slice(0,2)) >= 12 && Number(f.depart.slice(0,2)) < 18 : Number(f.depart.slice(0,2)) >= 18)))
      .sort((a,b) => sort === "price" ? a.price-b.price : sort === "departure" ? a.depart.localeCompare(b.depart) : 0)
    : hotels.filter(h => (!destination || h.city.toLowerCase().includes(destination.toLowerCase())) && h.price <= max && (!amenity || h.amenities.includes(amenity)) && (!property || h.type === property) && h.rating >= minRating)
      .sort((a,b) => sort === "price" ? a.price-b.price : sort === "rating" ? b.rating-a.rating : 0),
  [kind,destination,origin,max,nonstop,airline,departure,amenity,property,minRating,sort]);
  return <>
    <div className="results-controls">
      <label>Sort by <select value={sort} onChange={e=>setSort(e.target.value)}><option value="recommended">Recommended</option><option value="price">Lowest price</option>{kind === "flight" ? <option value="departure">Departure time</option> : <option value="rating">Guest rating</option>}</select></label>
      <label className="range-label">Max {kind === "flight" ? "fare" : "nightly price"} <input type="range" min="8000" max="60000" step="1000" value={max} onChange={e=>setMax(Number(e.target.value))}/><b>{money(max)}</b></label>
      {kind === "flight" ? <><label>Airline <select value={airline} onChange={e=>setAirline(e.target.value)}><option value="">Any airline</option>{[...new Set(flights.map(f=>f.airline))].map(x=><option key={x}>{x}</option>)}</select></label><label>Departure <select value={departure} onChange={e=>setDeparture(e.target.value)}><option value="">Any time</option><option value="morning">Morning</option><option value="afternoon">Afternoon</option><option value="evening">Evening</option></select></label><label className="check-filter"><input type="checkbox" checked={nonstop} onChange={e=>setNonstop(e.target.checked)}/> Non-stop only</label></>
      : <><label>Property <select value={property} onChange={e=>setProperty(e.target.value)}><option value="">Any type</option>{[...new Set(hotels.map(h=>h.type))].map(x=><option key={x}>{x}</option>)}</select></label><label>Amenity <select value={amenity} onChange={e=>setAmenity(e.target.value)}><option value="">Any amenity</option>{[...new Set(hotels.flatMap(h=>h.amenities))].sort().map(x=><option key={x}>{x}</option>)}</select></label><label>Rating <select value={minRating} onChange={e=>setMinRating(Number(e.target.value))}><option value="0">Any rating</option><option value="4.5">4.5+</option><option value="4.7">4.7+</option><option value="4.9">4.9+</option></select></label></>}
    </div>
    <p className="results-count">{rows.length} sample {kind === "flight" ? "flights" : "stays"} {destination && `for ${destination}`}</p>
    {rows.length ? <div className="results-list">{kind === "flight" ? (rows as typeof flights).map(f=><article className="result-card" key={f.id}><div className="result-main"><div className="carrier-mark">{f.airline.slice(0,1)}</div><div className="carrier-name"><b>{f.airline}</b><span>{f.code}</span></div><div className="time-block"><b>{f.depart}</b><span>{f.from}</span></div><div className="duration-block"><span>{f.duration}</span><i/><small>{f.stops ? `${f.stops} stop` : "Non-stop"}</small></div><div className="time-block"><b>{f.arrive}</b><span>{f.to}</span></div><div className="result-price"><b>{money(f.price)}</b><span>per traveller · demo</span></div></div><div className="result-action"><Link href={`/flights/${f.id}`} className="text-link">Flight details ↗</Link><span>Sample fare · not live inventory</span><Link className="button-primary" href={`/checkout?type=flight&id=${f.id}`}>Select flight →</Link></div></article>) : (rows as typeof hotels).map(h=><article className="result-card hotel-result" key={h.id}><div className="hotel-result-image" role="img" aria-label={`${h.name} in ${h.city}`} style={{backgroundImage:`url("${h.image}")`}}/><div className="hotel-result-copy"><span className="eyebrow">{h.type} · {h.city}</span><h2>{h.name}</h2><p>{h.description}</p><div className="amenities">{h.amenities.map(x=><span key={x}>{x}</span>)}</div></div><div className="result-price"><b>{money(h.price)}</b><span>per night · demo</span><span>★ {h.rating}</span><Link href={`/hotels/${h.id}`} className="text-link">Details ↗</Link><Link className="button-primary" href={`/checkout?type=hotel&id=${h.id}`}>Choose stay →</Link></div></article>)}</div> : <div className="empty-state">No sample options match these filters. Try a different destination or price range.</div>}
    <p className="offer-disclaimer">Demo results for exploration only. Prices and availability are not live or confirmed.</p>
  </>;
}

export function PageIntro({ kicker, title, description }: { kicker: string; title: string; description: string }) { return <div className="page-intro"><div className="eyebrow"><span>✳</span> {kicker}</div><h1>{title}</h1><p>{description}</p></div>; }
