"use client";

import { useState } from "react";
import { FlightSearchForm } from "@/components/flight-search-form";
import { StandaloneSearch } from "@/components/standalone-search";
import { MobilitySearch } from "@/components/mobility-search";
import { HolidaySearch } from "@/components/holiday-search";
import { Icon, type IconName } from "@/components/homepage/icon";

const services = [
  { id: "flights", label: "Flights", icon: "plane" },
  { id: "hotels", label: "Stays", icon: "bed" },
  { id: "buses", label: "Buses", icon: "bus" },
  { id: "trains", label: "Trains", icon: "train" },
  { id: "holidays", label: "Holidays", icon: "sun" },
] as const satisfies readonly { id: string; label: string; icon: IconName }[];

type ServiceId = typeof services[number]["id"];

export function TravelSearchPanel() {
  const [active, setActive] = useState<ServiceId>("flights");
  return <section className="redesign-search-shell" id="search" aria-label="Plan your trip">
    <div className="redesign-search-card">
      <div className="redesign-service-tabs" role="tablist" aria-label="Travel service">
        {services.map(service => <button key={service.id} type="button" role="tab" aria-selected={active === service.id} aria-controls="redesign-search-panel" id={`tab-${service.id}`} className={active === service.id ? "is-active" : ""} onClick={() => setActive(service.id)}><Icon name={service.icon}/>{service.label}</button>)}
      </div>
      <div className="redesign-search-content" role="tabpanel" id="redesign-search-panel" aria-labelledby={`tab-${active}`}>
        {active === "flights" && <FlightSearchForm/>}
        {active === "hotels" && <StandaloneSearch kind="hotel"/>}
        {active === "buses" && <MobilitySearch kind="bus"/>}
        {active === "trains" && <MobilitySearch kind="train"/>}
        {active === "holidays" && <HolidaySearch/>}
        <p className="redesign-search-note"><span/> Thoughtful planning, sample fares — no surprise fees.</p>
      </div>
    </div>
  </section>;
}
