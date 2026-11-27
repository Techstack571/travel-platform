"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DestinationPhoto } from "@/components/destination-photo";
import { ArrowIcon } from "@/components/arrow-icon";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { destinationCatalog, mergeDestinations, type Destination } from "@/lib/destinations";

export function HomeDestinationSection() {
  const [destinations, setDestinations] = useState<Destination[]>(destinationCatalog);
  const [dbError, setDbError] = useState(false);
  const featured = ["Dubai", "Bali", "Paris", "Singapore"]
    .map(name => destinations.find(item => item.name.toLowerCase() === name.toLowerCase()))
    .filter((item): item is Destination => Boolean(item));
  for (const item of destinations) {
    if (featured.length >= 4) break;
    if (!featured.some(current => current.name.toLowerCase() === item.name.toLowerCase())) featured.push(item);
  }

  useEffect(() => {
    let live = true;
    async function loadDestinations() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;
      const { data, error } = await supabase.from("destinations").select("id,name,country,description,image_url,starting_price,currency,is_featured").order("is_featured", { ascending: false }).order("id", { ascending: true });
      if (!live) return;
      if (error) setDbError(true);
      else setDestinations(mergeDestinations(data ?? []));
    }
    void loadDestinations();
    return () => { live = false; };
  }, []);

  return <section className="redesign-section redesign-destinations" id="destinations" aria-labelledby="destinations-title">
    <div className="redesign-section-heading"><div><p className="redesign-eyebrow"><span>01</span> FIND YOUR SOMEWHERE</p><h2 id="destinations-title">Places to <em>fall for.</em></h2></div><Link href="/destinations">View all places <ArrowIcon direction="right"/></Link></div>
    <p className="redesign-section-intro">A little inspiration for wherever you&apos;re headed next.</p>
    {dbError && <p className="redesign-data-note">Showing sample inspiration while destination data is unavailable.</p>}
    {featured.length ? <div className="redesign-destination-grid">{featured.map((place, index) => <article className="redesign-destination-card" key={place.id}>
      <Link href={`/destinations/${place.id}`} aria-label={`View ${place.name}, ${place.country}`}>
        <div className="redesign-destination-photo"><DestinationPhoto src={place.image_url} alt={`${place.name}, ${place.country}`} className="redesign-destination-image"/><span className="redesign-card-number">0{index + 1}</span><span className="redesign-card-arrow" aria-hidden="true">↗</span></div>
        <div className="redesign-destination-title"><div><h3>{place.name}</h3><p>{place.country}</p></div><span>from <strong>{place.starting_price != null ? `${place.currency || "INR"} ${Number(place.starting_price).toLocaleString("en-IN")}` : "Explore"}</strong></span></div>
        <p className="redesign-destination-copy">{place.description}</p>
      </Link>
    </article>)}</div> : <div className="redesign-empty-state">No destinations are available yet. Please check back soon.</div>}
  </section>;
}
