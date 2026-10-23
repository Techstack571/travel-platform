"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { DestinationPhoto } from "@/components/destination-photo";
import { ArrowIcon } from "@/components/arrow-icon";
import { FlightSearchForm } from "@/components/flight-search-form";
import { destinationCatalog, mergeDestinations, type Destination } from "@/lib/destinations";
function toLocalDateInputValue(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function SearchBox() {
  const router = useRouter();
  const [tab, setTab] = useState<"flights" | "hotels" | "buses" | "trains" | "holidays">("flights");
  const [from, setFrom] = useState("Bengaluru");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [guests, setGuests] = useState("1");
  const [error, setError] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setToday(toLocalDateInputValue(new Date())), 0);
    return () => window.clearTimeout(timer);
  }, []);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (tab === "flights") return;
    if (!to.trim()) return setError("Add a destination to start your search.");
    if (tab !== "holidays" && (!today || !date || date < today)) return setError("Choose a valid date from today onwards.");
    if ((tab === "buses" || tab === "trains") && from.trim().toLowerCase() === to.trim().toLowerCase()) return setError("Your origin and destination need to be different.");
    if (tab === "hotels" && (!returnDate || returnDate <= date)) return setError("Hotel check-out must be after check-in.");

    if (tab === "holidays") {
      router.push(`/holiday-results?${new URLSearchParams({ destination: to.trim(), travelers: guests })}`);
      return;
    }
    if (tab === "buses" || tab === "trains") {
      const path = tab === "buses" ? "bus-results" : "train-results";
      router.push(`/${path}?${new URLSearchParams({ from: from.trim(), to: to.trim(), date })}`);
      return;
    }
    router.push(`/hotel-results?${new URLSearchParams({ destination: to.trim(), checkin: date, checkout: returnDate, guests })}`);
  }

  const tabs = [["flights", "Flights"], ["hotels", "Stays"], ["buses", "Buses"], ["trains", "Trains"], ["holidays", "Holidays"]] as const;

  return <div className="search-box">
    <div className="search-tabs" role="tablist" aria-label="Travel service">
      {tabs.map(([key, label]) => <button key={key} type="button" role="tab" aria-selected={tab === key} className={tab === key ? "active" : ""} onClick={() => { setTab(key); setError(""); }}><span>{label}</span></button>)}
    </div>
    {tab === "flights" ? <FlightSearchForm /> : <form id="search" onSubmit={submit}>
      <div className="search-fields">
        {(tab === "buses" || tab === "trains") && <label>From<input aria-label="Origin city" value={from} onChange={event => setFrom(event.target.value)} placeholder="Departure city" required /></label>}
        <label>{tab === "buses" || tab === "trains" ? "Going to" : "Destination"}<input aria-label="Destination" value={to} onChange={event => setTo(event.target.value)} placeholder="Where to?" required /></label>
        {tab !== "holidays" && <label>{tab === "hotels" ? "Check in" : "Travel date"}<input aria-label="Travel date" type="date" min={today || undefined} value={date} onChange={event => setDate(event.target.value)} required /></label>}
        {tab === "hotels" && <label>Check out<input aria-label="Check-out date" type="date" min={date || undefined} value={returnDate} onChange={event => setReturnDate(event.target.value)} required /></label>}
        <label>{tab === "holidays" ? "Travellers" : tab === "hotels" ? "Guests" : "Passengers"}<select value={guests} onChange={event => setGuests(event.target.value)}><option value="1">1 {tab === "holidays" ? "traveller" : "guest"}</option>{[2, 3, 4, 5, 6].map(count => <option key={count} value={count}>{count} {tab === "holidays" ? "travellers" : "guests"}</option>)}</select></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="search-bottom"><span className="demo-note"><i /> Sample search - no live inventory</span><button className="button-primary" type="submit">Search {tab === "hotels" ? "stays" : tab} <span aria-hidden="true">→</span></button></div>
    </form>}
  </div>;
}
export default function Home() {
  const [destinations, setDestinations] = useState<Destination[]>(destinationCatalog); const [dbError, setDbError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const homepageDestinations = ["Dubai", "Bali", "Paris", "Singapore"].map(name => destinations.find(item => item.name.toLowerCase() === name.toLowerCase())).filter((item): item is Destination => Boolean(item));
  for (const item of destinations) if (homepageDestinations.length < 8 && !homepageDestinations.some(current => current.name.toLowerCase() === item.name.toLowerCase())) homepageDestinations.push(item);
  useEffect(() => { let live = true; async function load() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    const { data, error } = await supabase.from("destinations").select("id,name,country,description,image_url,starting_price,currency,is_featured").order("is_featured", { ascending: false }).order("id", { ascending: true });
    if (!live) return;
    if (error) setDbError(true); else setDestinations(mergeDestinations(data ?? []));
  } void load(); return () => { live = false; }; }, []);
  return <main>
    <header className="site-header">
      <Link href="/" className="brand" aria-label="TripGo home">trip<span>go</span><b>✳</b></Link>
      <nav className="desktop-navigation" aria-label="Main navigation"><Link href="/flights">Flights</Link><Link href="/hotels">Stays</Link><Link href="/buses">Buses</Link><Link href="/trains">Trains</Link><Link href="/holidays">Holidays</Link><Link href="#destinations">Explore</Link><Link href="/about">About</Link></nav>
      <div className="header-actions"><Link className="signin" href="/login">Sign in</Link><Link className="header-cta" href="/login">Join TripGo <span>↗</span></Link></div>
      <button ref={mobileMenuButtonRef} className="mobile-menu-toggle" type="button" aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileMenuOpen} aria-controls="tripgo-mobile-navigation" onClick={() => setMobileMenuOpen((open) => !open)}><span/><span/><span/></button>
      <div id="tripgo-mobile-navigation" className={`mobile-menu${mobileMenuOpen ? " is-open" : ""}`} onKeyDown={(event) => { if (event.key === "Escape") { setMobileMenuOpen(false); mobileMenuButtonRef.current?.focus(); } }}>
        <nav aria-label="Mobile navigation"><Link href="/flights" onClick={() => setMobileMenuOpen(false)}>Flights</Link><Link href="/hotels" onClick={() => setMobileMenuOpen(false)}>Stays</Link><Link href="/buses" onClick={() => setMobileMenuOpen(false)}>Buses</Link><Link href="/trains" onClick={() => setMobileMenuOpen(false)}>Trains</Link><Link href="/holidays" onClick={() => setMobileMenuOpen(false)}>Holidays</Link><Link href="#destinations" onClick={() => setMobileMenuOpen(false)}>Explore</Link><Link href="/about" onClick={() => setMobileMenuOpen(false)}>About</Link></nav>
      </div>
    </header>
    <section className="hero"><div className="hero-image"/><div className="hero-shade"/><div className="hero-content"><div className="eyebrow light"><span>✳</span> MAKE ROOM FOR WONDER</div><h1>Somewhere<br/><em>is calling.</em></h1><p>Little escapes or long-awaited adventures.<br/>Find your next story with TripGo.</p><a className="hero-link" href="#search">Start exploring <span>↓</span></a></div><div className="hero-caption"><span>01 — 04</span><span>COASTLINES · CULTURE · CURIOSITY</span></div></section>
    <div className="search-wrap"><SearchBox /></div>
    <section className="section service-discovery"><div className="section-heading"><div><div className="eyebrow"><span>01</span> MORE WAYS TO GO</div><h2>One trip, <em>many possibilities.</em></h2></div></div><div className="service-links"><Link href="/buses"><b>Bus journeys</b><span>Explore sample routes and seat layouts →</span></Link><Link href="/trains"><b>Train journeys</b><span>Browse illustrative rail schedules →</span></Link><Link href="/holidays"><b>Holiday ideas</b><span>Find a sample itinerary to shape →</span></Link><Link href="/hotel-results?destination=Manali"><b>Mountain stays</b><span>Homestays, hostels, hotels and villas →</span></Link></div></section>
    <section id="destinations" className="section destinations-section"><div className="section-heading"><div><div className="eyebrow"><span>01</span> FIND YOUR SOMEWHERE</div><h2>Places to <em>fall for.</em></h2></div><Link href="/destinations" className="text-link">All destinations <span>↗</span></Link></div><p className="section-intro">A little inspiration for wherever you&apos;re headed next.</p>{dbError && <p className="data-note">Showing sample inspiration while destination data is unavailable.</p>}
      {homepageDestinations.length ? <div className="destination-grid">{homepageDestinations.map((d,i) => <article className="destination-card" key={d.id}><Link className="destination-card-link" href={`/destinations/${d.id}`} aria-label={`View ${d.name} destination details`}><div className="destination-photo"><DestinationPhoto src={d.image_url} alt={`${d.name}, ${d.country}`} /><span className="card-number">0{i+1}</span><span className="card-arrow"><ArrowIcon direction="up-right"/></span></div><div className="destination-info"><div><h3>{d.name}</h3><p>{d.country}</p></div><span className="destination-price">{d.starting_price != null ? `from ${d.currency || "INR"} ${Number(d.starting_price).toLocaleString("en-IN")}` : "Explore"}</span></div><p className="destination-description">{d.description}</p></Link></article>)}</div> : <div className="empty-state">No destinations are available yet. Please check back soon.</div>}
    </section>
    <section className="editorial"><div className="editorial-copy"><div className="eyebrow light"><span>02</span> THE TRIPGO WAY</div><h2>Good trips<br/>start with <em>good feeling.</em></h2><p>Less time juggling tabs. More time imagining the view from your window. TripGo brings your travel ideas together, simply.</p><Link href="/about" className="light-link">Get to know us <span>→</span></Link></div><div className="editorial-image"><span className="editorial-stamp">GO<br/>SOMEWHERE<br/>GOOD</span></div></section>
    <section className="section offers"><div className="section-heading"><div><div className="eyebrow"><span>03</span> A LITTLE INSPIRATION</div><h2>Good things <em>await.</em></h2></div></div><div className="offer-grid"><article><span className="offer-icon">✈</span><div><p className="offer-kicker">CITY BREAK · DEMO PRICE</p><h3>Long weekend in Dubai</h3><p>Flights and stays, made for a change of scene.</p><b>From ₹28,900 <small>sample trip price</small></b></div></article><article><span className="offer-icon">☼</span><div><p className="offer-kicker">ISLAND TIME · DEMO PRICE</p><h3>Find your Bali rhythm</h3><p>Give yourself a few days somewhere slower.</p><b>From ₹34,500 <small>sample trip price</small></b></div></article><article><span className="offer-icon">⌂</span><div><p className="offer-kicker">CULTURE & COFFEE · DEMO PRICE</p><h3>Paris, at your pace</h3><p>A neighbourhood café is always a good start.</p><b>From ₹52,900 <small>sample trip price</small></b></div></article></div><p className="offer-disclaimer">Prices shown are illustrative examples only, not live offers or bookable inventory.</p></section>
    <section className="steps"><div className="eyebrow light"><span>04</span> YOUR NEXT CHAPTER</div><h2>From “one day”<br/>to <em>on your way.</em></h2><div className="step-grid"><div><span>01</span><h3>Pick a place</h3><p>Start with a destination or follow a feeling.</p></div><div><span>02</span><h3>Find your fit</h3><p>Explore sample flights and stays that suit your plans.</p></div><div><span>03</span><h3>Go make memories</h3><p>Review your demo itinerary and dream a little bigger.</p></div></div></section>
    <section className="faq section"><div className="eyebrow"><span>05</span> THE LITTLE DETAILS</div><h2>A few things <em>to know.</em></h2><div className="faq-list">{[["Are these prices live?","No. TripGo currently uses clearly labelled sample prices and demo listings. No flight or hotel inventory is checked."],["Can I book a real trip here?","Not yet. You can explore a demo booking flow, but it does not reserve travel or process payments."],["Do I need an account to explore?","No. Search and browse freely. Account and booking features are available as the app&apos;s connected services are configured."]].map(([q,a]) => <details key={q}><summary>{q}<span>＋</span></summary><p>{a}</p></details>)}</div></section>
    <section className="contact-band"><div><div className="eyebrow light">LET&apos;S TALK TRAVEL</div><h2>Have a place<br/>in mind?</h2></div><Link href="/contact" className="button-primary">Say hello <span>↗</span></Link></section>
    <footer className="site-footer"><div className="footer-top"><div><Link href="/" className="brand footer-brand">trip<span>go</span><b>✳</b></Link><p>Made for the places<br/>that stay with you.</p></div><div className="footer-links"><div><b>Explore</b><Link href="/flights">Flights</Link><Link href="/hotels">Stays</Link><Link href="/destinations">Destinations</Link></div><div><b>TripGo</b><Link href="/about">About us</Link><Link href="/contact">Contact</Link><Link href="/faq">FAQs</Link></div><div><b>The details</b><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/login">Your account</Link></div></div></div><div className="footer-bottom"><span>© 2026 TripGo. Go somewhere good.</span><span>DEMO EXPERIENCE · NO LIVE BOOKINGS OR PAYMENTS</span></div></footer>
  </main>;
}
