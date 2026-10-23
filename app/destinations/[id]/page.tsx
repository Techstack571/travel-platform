import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { ArrowIcon } from "@/components/arrow-icon";
import { DestinationPhoto } from "@/components/destination-photo";
import { getDestinationPhoto } from "@/lib/destination-images";
import { destinationCatalog, type Destination } from "@/lib/destinations";

export const instant = false;
type DatabaseDestination = { id: string; name: string; country: string; description: string | null; image_url: string | null; starting_price: number | null; currency: string; is_featured?: boolean };

export default async function DestinationDetail({ params }: PageProps<"/destinations/[id]">) {
  const { id } = await params;
  let destination: Destination | DatabaseDestination | undefined = destinationCatalog.find(item => String(item.id) === id);
  if (!destination) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) notFound();
    const client = createClient(url, key);
    const { data } = await client.from("destinations").select("id,name,country,description,image_url,starting_price,currency,is_featured").eq("id", id).maybeSingle();
    if (!data) notFound();
    destination = data as DatabaseDestination;
  }
  const catalogMatch = destinationCatalog.find(item => item.name.toLowerCase() === destination?.name.toLowerCase());
  const image = catalogMatch?.image_url ?? ("region" in destination ? destination.image_url : getDestinationPhoto(destination.name, destination.country, destination.image_url));

  return <main>
    <header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link></header>
    <div className="detail-hero"><DestinationPhoto src={image} alt={`${destination.name}, ${destination.country}`} /></div>
    <article className="detail-copy"><div className="eyebrow">DESTINATION GUIDE · {destination.country.toUpperCase()}</div><h1>{destination.name}, {destination.country}</h1><p>{destination.description || "A place to make your own memories."}</p><p>{destination.starting_price ? `Sample trips from ${destination.currency} ${Number(destination.starting_price).toLocaleString("en-IN")}. Illustrative price only.` : "Browse TripGo for sample trip inspiration."}</p><Link href={`/flights?destination=${encodeURIComponent(destination.name)}`} className="button-primary">Explore a trip to {destination.name} <ArrowIcon /></Link></article>
  </main>;
}
