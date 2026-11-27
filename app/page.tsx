import Link from "next/link";
import "./homepage.css";
import { HomepageHeader } from "@/components/homepage/homepage-header";
import { TravelSearchPanel } from "@/components/homepage/travel-search-panel";
import { HomeDestinationSection } from "@/components/homepage/home-destination-section";
import { Icon } from "@/components/homepage/icon";

export default function Home() {
  return <main className="home-redesign" id="top">
    <HomepageHeader />
    <section className="redesign-hero" aria-labelledby="hero-title">
      <div className="redesign-hero-image" />
      <div className="redesign-hero-overlay" />
      <div className="redesign-hero-copy">
        <p className="redesign-eyebrow is-light"><span>✦</span> YOUR WORLD, WIDE OPEN</p>
        <h1 id="hero-title">Somewhere<br/><em>is calling.</em></h1>
        <p className="redesign-hero-subtitle">Little escapes or long-awaited adventures.<br/>Find your next story with TripGo.</p>
        <a className="redesign-hero-link" href="#search">Start exploring <span>↓</span></a>
      </div>
      <div className="redesign-hero-meta"><span>40° 38&apos; N &nbsp; 14° 36&apos; E</span><span>AMALFI COAST · ITALY</span></div>
      <div className="redesign-hero-index"><strong>01</strong><span>/ 04</span></div>
    </section>

    <TravelSearchPanel />
    <HomeDestinationSection />

    <section className="redesign-editorial" id="why-us" aria-labelledby="editorial-title">
      <div className="redesign-editorial-image"><div className="redesign-round-stamp">GO<br/>SOMEWHERE<br/>GOOD</div></div>
      <div className="redesign-editorial-copy">
        <p className="redesign-eyebrow is-light"><span>02</span> THE TRIPGO WAY</p>
        <h2 id="editorial-title">Good trips start<br/>with a <em>good feeling.</em></h2>
        <p className="redesign-editorial-intro">Less time juggling tabs. More time imagining the view from your window. We bring every part of your journey together, simply.</p>
        <div className="redesign-benefit-list">
          <div><span>01</span><p><strong>Made around you</strong>Recommendations that feel personal, not generic.</p></div>
          <div><span>02</span><p><strong>Clear from the start</strong>Simple choices and no hidden surprises.</p></div>
          <div><span>03</span><p><strong>Here when you need us</strong>Thoughtful support, from idea to arrival.</p></div>
        </div>
        <Link href="/about" className="redesign-light-link">Get to know us <Icon name="arrow" size={17}/></Link>
      </div>
    </section>

    <section className="redesign-section redesign-journal" id="journal" aria-labelledby="journal-title">
      <div className="redesign-section-heading">
        <div><p className="redesign-eyebrow"><span>03</span> NOTES FROM THE ROAD</p><h2 id="journal-title">Stories worth <em>taking with you.</em></h2></div>
      </div>
      <div className="redesign-journal-grid">
        <article className="redesign-journal-feature">
          <div className="redesign-journal-photo is-coast" role="img" aria-label="Italian coastal village beside the sea"/>
          <p className="redesign-article-meta">THE SLOW GUIDE · 7 MIN READ</p>
          <h3>How to spend five unhurried days along the Italian coast</h3>
          <Link href="/destinations">Explore destinations <Icon name="arrow" size={16}/></Link>
        </article>
        <div className="redesign-journal-list">
          <article><div className="redesign-journal-photo is-japan" role="img" aria-label="A quiet Japanese street"/><div><p className="redesign-article-meta">CITY NOTES · 5 MIN READ</p><h3>Tokyo before breakfast</h3><Link href="/destinations">Explore destinations ↗</Link></div></article>
          <article><div className="redesign-journal-photo is-alps" role="img" aria-label="Mountain peaks in the Alps"/><div><p className="redesign-article-meta">WILD PLACES · 6 MIN READ</p><h3>A quieter side of the Alps</h3><Link href="/destinations">Explore destinations ↗</Link></div></article>
        </div>
      </div>
    </section>

    <section className="redesign-steps" aria-labelledby="steps-title">
      <p className="redesign-eyebrow is-light"><span>04</span> YOUR NEXT CHAPTER</p>
      <h2 id="steps-title">From “one day”<br/>to <em>on your way.</em></h2>
      <div className="redesign-steps-grid">
        <article><span>01</span><h3>Pick a place</h3><p>Start with a destination, or simply follow a feeling.</p></article>
        <article><span>02</span><h3>Find your fit</h3><p>Compare sample travel ideas that make sense for your plans.</p></article>
        <article><span>03</span><h3>Go make memories</h3><p>Review your demo itinerary, then leave the planning behind.</p></article>
      </div>
    </section>

    <section className="redesign-contact-band">
      <div><p className="redesign-eyebrow is-dark">LET&apos;S TALK TRAVEL</p><h2>Have a place<br/>in mind?</h2></div>
      <Link href="/contact">Start planning <Icon name="arrow" size={19}/></Link>
    </section>

    <footer className="redesign-footer">
      <div className="redesign-footer-top">
        <div className="redesign-footer-brand-wrap"><Link className="redesign-brand is-footer" href="/" aria-label="TripGo home">trip<span>go</span><i>✦</i></Link><p>Made for the places<br/>that stay with you.</p></div>
        <div className="redesign-footer-links">
          <div><strong>Explore</strong><Link href="/flights">Flights</Link><Link href="/hotels">Stays</Link><Link href="/buses">Buses</Link><Link href="/trains">Trains</Link><Link href="/holidays">Holidays</Link><Link href="/destinations">Destinations</Link></div>
          <div><strong>TripGo</strong><Link href="/about">About us</Link><Link href="/contact">Contact</Link><Link href="/faq">FAQs</Link><a href="#journal">Journal</a></div>
          <div><strong>The details</strong><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/account">Your account</Link></div>
        </div>
      </div>
      <div className="redesign-footer-bottom"><span>© 2026 TRIPGO. GO SOMEWHERE GOOD.</span><span>DEMO EXPERIENCE · SAMPLE TRAVEL PRICES</span></div>
    </footer>
  </main>;
}
