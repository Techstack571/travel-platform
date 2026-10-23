
"use client";

import { useState } from "react";

const destinations = [
  { city: "Dubai", country: "UAE", emoji: "🏙️" },
  { city: "Bali", country: "Indonesia", emoji: "🏝️" },
  { city: "Paris", country: "France", emoji: "🗼" },
  { city: "Singapore", country: "Singapore", emoji: "🌆" },
];

export default function Home() {
  const [tab, setTab] = useState<"flights" | "hotels">("flights");
  const [from, setFrom] = useState("Bengaluru");
  const [to, setTo] = useState("Dubai");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("1");

  function handleSearch() {
    if (!to.trim() || !date) {
      alert("Please enter a destination and travel date.");
      return;
    }

    alert(
      `${tab === "flights" ? "Flight" : "Hotel"} search\n` +
      `Destination: ${to}\nDate: ${date}\nGuests: ${guests}`
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="flex items-center justify-between border-b bg-white px-6 py-5 md:px-12">
        <a href="/" className="text-2xl font-black tracking-tight text-blue-700">
          trip<span className="text-orange-500">go</span>
        </a>
        <nav className="flex gap-5 text-sm font-medium">
          <a href="#search" className="hover:text-blue-700">Flights</a>
          <a href="#search" className="hover:text-blue-700">Hotels</a>
          <a href="#destinations" className="hover:text-blue-700">Explore</a>
        </nav>
      </header>

      <section className="bg-gradient-to-r from-blue-950 to-blue-700 px-6 py-16 text-white md:px-12 md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 font-semibold text-orange-300">
            YOUR NEXT ADVENTURE STARTS HERE
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Travel more. Worry less.
          </h1>
          <p className="mt-5 max-w-xl text-blue-100">
            Discover destinations, compare options and plan your next trip
            with one simple travel platform.
          </p>

          <div id="search" className="mt-10 rounded-2xl bg-white p-5 text-slate-900 shadow-xl md:p-7">
            <div className="mb-6 flex gap-3">
              <button
                onClick={() => setTab("flights")}
                className={`rounded-full px-5 py-2 font-semibold ${
                  tab === "flights"
                    ? "bg-blue-700 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                ✈ Flights
              </button>
              <button
                onClick={() => setTab("hotels")}
                className={`rounded-full px-5 py-2 font-semibold ${
                  tab === "hotels"
                    ? "bg-blue-700 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                🏨 Hotels
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {tab === "flights" && (
                <label className="text-sm font-medium">
                  From
                  <input
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder="Departure city"
                    className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                  />
                </label>
              )}

              <label className="text-sm font-medium">
                {tab === "flights" ? "To" : "Destination"}
                <input
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Where do you want to go?"
                  className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                />
              </label>

              <label className="text-sm font-medium">
                {tab === "flights" ? "Departure date" : "Check-in date"}
                <input
                  type="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                />
              </label>

              <label className="text-sm font-medium">
                {tab === "flights" ? "Travellers" : "Guests"}
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="mt-2 w-full rounded-lg border bg-white p-3 outline-none focus:border-blue-600"
                >
                  <option value="1">1 person</option>
                  <option value="2">2 people</option>
                  <option value="3">3 people</option>
                  <option value="4">4 people</option>
                  <option value="5">5 people</option>
                </select>
              </label>
            </div>

            <button
              onClick={handleSearch}
              className="mt-6 w-full rounded-xl bg-orange-500 px-6 py-4 font-bold text-white transition hover:bg-orange-600 md:w-auto"
            >
              Search {tab === "flights" ? "Flights" : "Hotels"} →
            </button>
          </div>
        </div>
      </section>

      <section id="destinations" className="mx-auto max-w-6xl px-6 py-16 md:px-12">
        <h2 className="text-3xl font-bold">Explore popular destinations</h2>
        <p className="mt-3 text-slate-600">
          Get inspired for your next getaway.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination) => (
            <button
              key={destination.city}
              onClick={() => {
                setTo(destination.city);
                document.getElementById("search")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="rounded-2xl border bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="text-4xl">{destination.emoji}</div>
              <h3 className="mt-4 text-xl font-bold">{destination.city}</h3>
              <p className="mt-1 text-sm text-slate-500">{destination.country}</p>
              <p className="mt-4 text-sm font-semibold text-blue-700">
                Explore destination →
              </p>
            </button>
          ))}
        </div>
      </section>

      <footer className="border-t bg-white px-6 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} TripGo. Your journey starts here.
        <p className="mt-2">Travel booking demo — sample data only.</p>
      </footer>
    </main>
  );
}
