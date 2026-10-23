export type Flight = { id: string; airline: string; code: string; from: string; to: string; depart: string; arrive: string; duration: string; stops: number; price: number };
export type Hotel = { id: string; name: string; city: string; area: string; rating?: number; type: "Hotel" | "Resort" | "Homestay" | "Hostel" | "Villa"; amenities: string[]; image: string; price: number; description: string; rooms: { name: string; capacity: number; price: number }[] };

export const flights: Flight[] = [
  { id: "TG101", airline: "IndiGo", code: "6E 1463", from: "Bengaluru", to: "Dubai", depart: "06:10", arrive: "09:05", duration: "4h 25m", stops: 0, price: 18400 },
  { id: "TG202", airline: "Air India", code: "AI 933", from: "Bengaluru", to: "Dubai", depart: "10:40", arrive: "14:20", duration: "5h 10m", stops: 0, price: 22100 },
  { id: "TG303", airline: "Emirates", code: "EK 565", from: "Bengaluru", to: "Dubai", depart: "20:50", arrive: "23:45", duration: "4h 25m", stops: 0, price: 29750 },
  { id: "TG404", airline: "Vistara", code: "UK 813", from: "Mumbai", to: "Paris", depart: "08:15", arrive: "16:40", duration: "12h 55m", stops: 1, price: 42800 },
];

// These are clearly labelled sample properties. Ratings are omitted unless a source supports them.
export const hotels: Hotel[] = [
  { id: "stay-1", name: "The Palm House", city: "Dubai", area: "Downtown Dubai", type: "Resort", amenities: ["Pool", "Breakfast", "Beachfront"], image: "/scenes/desert.svg", price: 12800, description: "A sunlit retreat with spacious rooms, a rooftop pool and easy access to the best of the city.", rooms: [{ name: "Garden room", capacity: 2, price: 12800 }, { name: "Palm suite", capacity: 3, price: 18600 }] },
  { id: "stay-2", name: "Azure Bay Resort", city: "Bali", area: "Ubud", type: "Resort", amenities: ["Pool", "Spa", "Breakfast"], image: "/scenes/island.svg", price: 9600, description: "Tropical gardens and thoughtful Balinese details make this an easy place to slow down.", rooms: [{ name: "Terrace room", capacity: 2, price: 9600 }, { name: "Garden villa", capacity: 4, price: 17400 }] },
  { id: "stay-3", name: "Maison Lumière", city: "Paris", area: "Le Marais", type: "Hotel", amenities: ["Wi-Fi", "Breakfast"], image: "/scenes/city.svg", price: 15400, description: "A charming city base tucked between neighbourhood cafés and Paris landmarks.", rooms: [{ name: "Classic double", capacity: 2, price: 15400 }, { name: "Family room", capacity: 4, price: 23100 }] },
  { id: "stay-4", name: "The Orchard House", city: "Singapore", area: "Orchard Road", type: "Hotel", amenities: ["Pool", "Wi-Fi", "Gym"], image: "/scenes/city.svg", price: 11900, description: "A calm, contemporary stay with excellent connections across the city.", rooms: [{ name: "City room", capacity: 2, price: 11900 }, { name: "Corner suite", capacity: 3, price: 18600 }] },
  { id: "stay-5", name: "Misty Pine Cottage", city: "Manali", area: "Old Manali", type: "Homestay", amenities: ["Mountain view", "Kitchen", "Parking"], image: "/scenes/mountain.svg", price: 5200, description: "A sample hillside home with a shared garden and quiet mountain mornings.", rooms: [{ name: "Cedar room", capacity: 2, price: 5200 }, { name: "Family loft", capacity: 4, price: 8900 }] },
  { id: "stay-6", name: "Casa Verde", city: "Goa", area: "Assagao", type: "Villa", amenities: ["Pool", "Kitchen", "Garden"], image: "/scenes/coast.svg", price: 14200, description: "A sample private villa near village cafés, with a courtyard pool and relaxed common spaces.", rooms: [{ name: "Entire villa", capacity: 6, price: 14200 }] },
  { id: "stay-7", name: "The Travellers' Nook", city: "Jaipur", area: "Pink City", type: "Hostel", amenities: ["Wi-Fi", "Breakfast", "Lounge"], image: "/scenes/heritage.svg", price: 1800, description: "A sample social stay with shared rooms, a common lounge and easy access to the old city.", rooms: [{ name: "Shared bunk", capacity: 1, price: 1800 }, { name: "Private twin", capacity: 2, price: 3900 }] },
  { id: "stay-8", name: "Lagoon House", city: "Kochi", area: "Fort Kochi", type: "Homestay", amenities: ["Breakfast", "Garden", "Wi-Fi"], image: "/scenes/coast.svg", price: 4300, description: "A sample family-run home near the waterfront lanes and art cafés of Fort Kochi.", rooms: [{ name: "Courtyard room", capacity: 2, price: 4300 }, { name: "Family room", capacity: 4, price: 7200 }] },
];

export function money(value: number) { return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value); }
