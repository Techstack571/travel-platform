import Link from "next/link";
import { Results, PageIntro } from "@/components/results";

export const instant = false;

export default async function FlightResults({ searchParams }: PageProps<"/flight-results">) {
  const q = await searchParams;
  const value = (input: string | string[] | undefined) => typeof input === "string" ? input : "";
  const destination = value(q.to);
  const origin = value(q.from);
  const destinationCode = value(q.toCode);
  const originCode = value(q.fromCode);
  const departure = value(q.date);
  const returnDate = value(q.returnDate);
  const tripType = value(q.tripType) === "one-way" ? "One-way" : "Round-trip";
  const cabin = value(q.cabin) || "Economy";
  const adults = value(q.adults) || "1";
  const children = value(q.children) || "0";
  const infants = value(q.infants) || "0";
  const passengers = `${adults} adult${adults === "1" ? "" : "s"}, ${children} children, ${infants} infants`;
  const itinerary = `${origin || "Any origin"}${originCode ? ` (${originCode})` : ""} to ${destination || "your destination"}${destinationCode ? ` (${destinationCode})` : ""}${departure ? ` · ${departure}` : ""}${returnDate ? ` · return ${returnDate}` : ""}`;
  const preferences = `${tripType} · ${passengers} · ${cabin}`;
  const nonStop = value(q.nonStop) === "true";

  return <main>
    <header className="simple-header"><Link href="/" className="brand">trip<span>go</span><b>✳</b></Link><nav><Link href="/flights">Edit search</Link><Link href="/account">My trips</Link></nav></header>
    <div className="page-shell"><PageIntro kicker="SAMPLE FLIGHT RESULTS" title={destination ? `Flights to ${destination}.` : "Explore sample flights."} description={`Demo fares · ${itinerary}. ${preferences}. No live airline inventory is checked.`}/><Results kind="flight" destination={destination} origin={origin} initialNonstop={nonStop}/></div>
  </main>;
}
