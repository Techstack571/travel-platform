"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { DestinationPhoto } from "@/components/destination-photo";
import { PageIntro } from "@/components/results";
import { destinationCatalog, mergeDestinations, type Destination, type DestinationRegion } from "@/lib/destinations";
import { getSupabaseBrowserClient } from "@/lib/supabase";

const regions: Array<"All regions" | DestinationRegion> = ["All regions", "Asia", "Europe", "North America", "South America", "Africa", "Oceania"];

export default function DestinationsPage() {
  const [data, setData] = useState<Destination[]>(destinationCatalog);
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<"All regions" | DestinationRegion>("All regions");
  const [databaseError, setDatabaseError] = useState(false);

  useEffect(() => {
    let live = true;
    async function load() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;
      const result = await supabase.from("destinations").select("id,name,country,description,image_url,starting_price,currency,is_featured").order("is_featured", { ascending: false }).order("id");
      if (!live) return;
      if (result.error) setDatabaseError(true);
      else setData(mergeDestinations(result.data ?? []));
    }
    void load();
    return () => { live = false; };
  }, []);

  const rows = useMemo(() => data.filter(destination =>
    (region === "All regions" || destination.region === region)
    && `${destination.name} ${destination.country} ${destination.description}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [data, query, region]);

  return <main>
    <header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><nav><Link href="/flights">Flights</Link><Link href="/hotels">Stays</Link><Link href="/holidays">Holiday ideas</Link></nav></header>
    <section className="section destinations-section">
      <PageIntro kicker="EXPLORE THE GUIDE" title="Somewhere to dream about." description="Browse places by region or search for a city to start planning your next getaway." />
      {databaseError && <p className="data-note">Showing the destination guide while connected destination data is temporarily unavailable.</p>}
      <div className="destination-tools">
        <label>Search destinations<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Kyoto, island or France" /></label>
        <div className="destination-filters" aria-label="Filter destination region">{regions.map(item => <button type="button" key={item} aria-pressed={region === item} className={region === item ? "active" : ""} onClick={() => setRegion(item)}>{item}</button>)}</div>
      </div>
      {rows.length ? <div className="destination-grid">{rows.map((destination, index) => <Link href={`/destinations/${destination.id}`} className="destination-card" key={destination.id}><div className="destination-photo"><DestinationPhoto src={destination.image_url} alt={`${destination.name}, ${destination.country}`} /><span className="card-number">{String(index + 1).padStart(2, "0")}</span></div><div className="destination-info"><div><h3>{destination.name}</h3><p>{destination.country}</p></div>{destination.starting_price != null && <span className="destination-price">from {destination.currency} {Number(destination.starting_price).toLocaleString("en-IN")}</span>}</div><p className="destination-description">{destination.description}</p></Link>)}</div> : <div className="empty-state">No places match that search. Try another city or region.</div>}
      <p className="offer-disclaimer">{rows.length} destinations · Prices are illustrative examples; availability is not live.</p>
    </section>
  </main>;
}
