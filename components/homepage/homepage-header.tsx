"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/homepage/icon";

const anchors = [["Plan a trip", "#search"], ["Destinations", "#destinations"], ["Why TripGo", "#why-us"], ["Journal", "#journal"]] as const;

export function HomepageHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="redesign-header">
    <Link className="redesign-brand" href="/" aria-label="TripGo home">trip<span>go</span><i>✦</i></Link>
    <nav className="redesign-desktop-nav" aria-label="Main navigation">{anchors.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
    <div className="redesign-header-actions"><Link href="/login">Sign in</Link><Link className="redesign-join-button" href="/signup">Join TripGo <Icon name="arrow" size={16}/></Link></div>
    <button className="redesign-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="redesign-mobile-nav" onClick={() => setMenuOpen(open => !open)}><Icon name={menuOpen ? "close" : "menu"}/></button>
    {menuOpen && <nav className="redesign-mobile-nav" id="redesign-mobile-nav" aria-label="Mobile navigation">{anchors.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<Link href="/login" onClick={() => setMenuOpen(false)}>Sign in</Link><Link href="/signup" onClick={() => setMenuOpen(false)}>Join TripGo</Link></nav>}
  </header>;
}
