"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { searchAirports, type Airport } from "@/lib/airports";

type AirportAutocompleteProps = {
  label: string;
  query: string;
  selectedAirport: Airport | null;
  onQueryChange: (value: string) => void;
  onSelect: (airport: Airport) => void;
};

export function AirportAutocomplete({ label, query, selectedAirport, onQueryChange, onSelect }: AirportAutocompleteProps) {
  const inputId = useId();
  const listId = `${inputId}-airports`;
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const matches = searchAirports(query);

  useEffect(() => {
    if (!isOpen) return;

    function closeWhenOutside(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) setIsOpen(false);
    }

    document.addEventListener("pointerdown", closeWhenOutside);
    return () => document.removeEventListener("pointerdown", closeWhenOutside);
  }, [isOpen]);

  function choose(airport: Airport) {
    onSelect(airport);
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setIsOpen(false);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      if (matches.length) setActiveIndex((index) => !isOpen || index < 0 ? 0 : (index + 1) % matches.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      if (matches.length) setActiveIndex((index) => !isOpen || index < 0 ? matches.length - 1 : (index - 1 + matches.length) % matches.length);
      return;
    }

    if (event.key === "Enter" && isOpen && matches[activeIndex]) {
      event.preventDefault();
      choose(matches[activeIndex]);
    }
  }

  return (
    <div ref={containerRef} className={`airport-autocomplete${isOpen ? " is-open" : ""}`}>
      <label className="flight-field" htmlFor={inputId}>
        <span>{label}</span>
        <input
          id={inputId}
          type="text"
          role="combobox"
          aria-label={`${label} city or airport`}
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-activedescendant={isOpen && matches[activeIndex] ? `${listId}-${matches[activeIndex].iata}` : undefined}
          autoComplete="off"
          value={query}
          onFocus={() => { setIsOpen(true); setActiveIndex(-1); }}
          onChange={(event) => { onQueryChange(event.target.value); setIsOpen(true); setActiveIndex(-1); }}
          onKeyDown={handleKeyDown}
          placeholder="City or airport"
        />
      </label>
      {isOpen && <ul className="airport-autocomplete-list" id={listId} role="listbox" aria-label={`${label} airport suggestions`}>
        {matches.length ? matches.map((airport, index) => (
          <li
            id={`${listId}-${airport.iata}`}
            key={airport.iata}
            role="option"
            aria-selected={activeIndex === index}
            data-selected={selectedAirport?.iata === airport.iata ? "true" : undefined}
            className={activeIndex === index ? "active" : ""}
            onMouseEnter={() => setActiveIndex(index)}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => choose(airport)}
          >
            <span className="airport-code-badge">{airport.iata}</span>
            <span className="airport-suggestion-copy">
              <span className="airport-suggestion-city">{airport.city}<span>{airport.countryCode}</span></span>
              <span className="airport-suggestion-name" title={airport.airportName}>{airport.airportName}</span>
            </span>
          </li>
        )) : <li className="airport-no-results" role="status">No airports match “{query}”. Try a city or IATA code.</li>}
      </ul>}
    </div>
  );
}
