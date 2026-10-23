export type Flight = { id: string; airline: string; code: string; from: string; to: string; depart: string; arrive: string; duration: string; stops: number; price: number };
export type Hotel = { id: string; name: string; city: string; rating: number; type: string; amenities: string[]; image: string; price: number; description: string };

export const flights: Flight[] = [
  { id: "TG101", airline: "IndiGo", code: "6E 1463", from: "Bengaluru", to: "Dubai", depart: "06:10", arrive: "09:05", duration: "4h 25m", stops: 0, price: 18400 },
  { id: "TG202", airline: "Air India", code: "AI 933", from: "Bengaluru", to: "Dubai", depart: "10:40", arrive: "14:20", duration: "5h 10m", stops: 0, price: 22100 },
  { id: "TG303", airline: "Emirates", code: "EK 565", from: "Bengaluru", to: "Dubai", depart: "20:50", arrive: "23:45", duration: "4h 25m", stops: 0, price: 29750 },
  { id: "TG404", airline: "Vistara", code: "UK 813", from: "Mumbai", to: "Paris", depart: "08:15", arrive: "16:40", duration: "12h 55m", stops: 1, price: 42800 },
];

export const hotels: Hotel[] = [
  { id: "stay-1", name: "The Palm House", city: "Dubai", rating: 4.8, type: "Resort", amenities: ["Pool", "Breakfast", "Beachfront"], image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85", price: 12800, description: "A sunlit retreat with spacious rooms, a rooftop pool and easy access to the best of the city." },
  { id: "stay-2", name: "Azure Bay Resort", city: "Bali", rating: 4.9, type: "Resort", amenities: ["Pool", "Spa", "Breakfast"], image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85", price: 9600, description: "Tropical gardens and thoughtful Balinese details make this an easy place to slow down." },
  { id: "stay-3", name: "Maison Lumière", city: "Paris", rating: 4.6, type: "Hotel", amenities: ["Wi-Fi", "Breakfast"], image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85", price: 15400, description: "A charming city base tucked between neighbourhood cafés and Paris landmarks." },
  { id: "stay-4", name: "The Orchard House", city: "Singapore", rating: 4.7, type: "Hotel", amenities: ["Pool", "Wi-Fi", "Gym"], image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=85", price: 11900, description: "A calm, contemporary stay with excellent connections across the city." },
];

export function money(value: number) { return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value); }
