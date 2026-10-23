"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AirportAutocomplete } from "@/components/airport-autocomplete";
import { airportLabel, airports, defaultOriginAirport, type Airport } from "@/lib/airports";

type CabinClass = "Economy" | "Premium Economy" | "Business" | "First Class";
type TripType = "one-way" | "round-trip";

function localDateValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function PassengerStepper({
  label,
  value,
  minimum,
  maximum,
  onChange,
}: {
  label: string;
  value: number;
  minimum: number;
  maximum: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flight-passenger-row">
      <span>{label}</span>
      <div className="flight-stepper">
          <button type="button" aria-label={`Remove one ${label.toLowerCase()}`} disabled={value <= minimum} onClick={() => onChange(value - 1)}>&#8722;</button>
        <output aria-live="polite">{value}</output>
        <button type="button" aria-label={`Add one ${label.toLowerCase()}`} disabled={value >= maximum} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}

export function FlightSearchForm({ destination = "" }: { destination?: string }) {
  const router = useRouter();
  const initialDestinationAirport = airports.find((airport) => airport.city.toLowerCase() === destination.trim().toLowerCase()) ?? null;
  const [tripType, setTripType] = useState<TripType>("round-trip");
  const [fromAirport, setFromAirport] = useState<Airport | null>(defaultOriginAirport);
  const [fromQuery, setFromQuery] = useState(airportLabel(defaultOriginAirport));
  const [toAirport, setToAirport] = useState<Airport | null>(initialDestinationAirport);
  const [toQuery, setToQuery] = useState(initialDestinationAirport ? airportLabel(initialDestinationAirport) : destination);
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [today, setToday] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabin, setCabin] = useState<CabinClass>("Economy");
  const [nonStop, setNonStop] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setToday(localDateValue(new Date())), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const passengerCount = adults + children + infants;

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const minimumDate = today || localDateValue(new Date());
    if (!fromAirport) return setError("Choose an origin airport from the suggestions.");
    if (!toAirport) return setError("Choose a destination airport from the suggestions.");
    if (fromAirport.iata === toAirport.iata) return setError("Choose a different origin and destination airport.");
    if (!departureDate || departureDate < minimumDate) return setError("Choose a departure date from today onwards.");
    if (tripType === "round-trip" && !returnDate) return setError("Choose a return date or switch to one-way.");
    if (tripType === "round-trip" && returnDate < departureDate) return setError("Your return date must be on or after departure.");

    const params = new URLSearchParams({
      from: fromAirport.city,
      fromCode: fromAirport.iata,
      to: toAirport.city,
      toCode: toAirport.iata,
      date: departureDate,
      returnDate: tripType === "round-trip" ? returnDate : "",
      tripType,
      adults: String(adults),
      children: String(children),
      infants: String(infants),
      travellers: String(passengerCount),
      cabin,
      nonStop: String(nonStop),
    });
    router.push(`/flight-results?${params.toString()}`);
  }

  return (
    <form id="search" className="flight-search-form" onSubmit={submit}>
      <div className="flight-search-options">
        <fieldset className="flight-trip-type">
          <legend>Trip type</legend>
          {(["one-way", "round-trip"] as const).map((type) => (
            <label key={type} className={tripType === type ? "selected" : ""}>
              <input type="radio" name="tripType" value={type} checked={tripType === type} onChange={() => setTripType(type)} />
              {type === "one-way" ? "One-way" : "Round-trip"}
            </label>
          ))}
        </fieldset>
        <label className="flight-nonstop"><input type="checkbox" checked={nonStop} onChange={(event) => setNonStop(event.target.checked)} /> Non-stop flights</label>
      </div>

      <div className="flight-search-grid">
        <div className="flight-route-fields">
          <AirportAutocomplete label="From" query={fromQuery} selectedAirport={fromAirport} onQueryChange={(value) => { setFromQuery(value); setFromAirport(null); }} onSelect={(airport) => { setFromAirport(airport); setFromQuery(airportLabel(airport)); setError(""); }} />
          <button className="flight-swap" type="button" aria-label="Swap origin and destination" onClick={() => { setFromAirport(toAirport); setToAirport(fromAirport); setFromQuery(toQuery); setToQuery(fromQuery); setError(""); }}><span aria-hidden="true">&#8644;</span></button>
          <AirportAutocomplete label="To" query={toQuery} selectedAirport={toAirport} onQueryChange={(value) => { setToQuery(value); setToAirport(null); }} onSelect={(airport) => { setToAirport(airport); setToQuery(airportLabel(airport)); setError(""); }} />
        </div>

        <label className="flight-field"><span>Departure</span><input aria-label="Departure date" type="date" min={today || undefined} value={departureDate} onChange={(event) => { const next = event.target.value; setDepartureDate(next); if (returnDate && next && returnDate < next) setReturnDate(""); }} required /></label>
        <label className={`flight-field ${tripType === "one-way" ? "is-disabled" : ""}`}><span>Return</span><input aria-label="Return date" type="date" min={departureDate || today || undefined} value={returnDate} onChange={(event) => setReturnDate(event.target.value)} disabled={tripType === "one-way"} required={tripType === "round-trip"} /></label>

        <details className="flight-traveller-picker">
          <summary><span>Travellers &amp; cabin</span><strong>{passengerCount} {passengerCount === 1 ? "traveller" : "travellers"} · {cabin}</strong></summary>
          <div className="flight-traveller-popover">
            <PassengerStepper label="Adults" value={adults} minimum={1} maximum={9 - children - infants} onChange={(next) => { setAdults(next); if (infants > next) setInfants(next); }} />
            <PassengerStepper label="Children" value={children} minimum={0} maximum={9 - adults - infants} onChange={setChildren} />
            <PassengerStepper label="Infants" value={infants} minimum={0} maximum={Math.min(adults, 9 - adults - children)} onChange={setInfants} />
            <label className="flight-cabin-select">Cabin class<select value={cabin} onChange={(event) => setCabin(event.target.value as CabinClass)}><option>Economy</option><option>Premium Economy</option><option>Business</option><option>First Class</option></select></label>
          </div>
        </details>
      </div>

      {error && <p className="flight-search-error" role="alert">{error}</p>}
      <div className="flight-search-footer">
        <p><span className="flight-demo-dot" /> Sample fares only — no live airline inventory</p>
        <button className="button-primary flight-search-submit" type="submit">Search Flights <span aria-hidden="true">→</span></button>
      </div>
    </form>
  );
}
