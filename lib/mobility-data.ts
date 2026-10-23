export type BusOption = {
  id: string; operator: string; from: string; to: string; depart: string; arrive: string;
  duration: string; busType: string; boarding: string; dropoff: string; price: number;
  amenities: string[]; availableSeats: string[];
};

export const buses: BusOption[] = [
  { id: "bus-blr-mys-1", operator: "Greenline Travels", from: "Bengaluru", to: "Mysuru", depart: "06:30", arrive: "10:15", duration: "3h 45m", busType: "AC sleeper", boarding: "Satellite Bus Station", dropoff: "Mysuru Suburban Bus Stand", price: 780, amenities: ["AC", "Sleeper", "USB charging"], availableSeats: ["L1", "L2", "L5", "L6", "U2", "U3", "U6"] },
  { id: "bus-blr-mys-2", operator: "Southern Routes", from: "Bengaluru", to: "Mysuru", depart: "08:15", arrive: "12:30", duration: "4h 15m", busType: "AC seater", boarding: "Majestic Bus Terminal", dropoff: "Mysuru Suburban Bus Stand", price: 520, amenities: ["AC", "Seater", "Water"], availableSeats: ["1A", "1B", "2A", "3A", "3B", "4A", "5B"] },
  { id: "bus-mum-goa-1", operator: "Coastal Nightliner", from: "Mumbai", to: "Goa", depart: "20:00", arrive: "08:00", duration: "12h", busType: "AC sleeper", boarding: "Borivali National Park", dropoff: "Panjim Kadamba Stand", price: 1450, amenities: ["AC", "Sleeper", "Blanket"], availableSeats: ["L2", "L3", "L7", "U1", "U4", "U5"] },
  { id: "bus-mum-goa-2", operator: "Konkan Express Coach", from: "Mumbai", to: "Goa", depart: "21:30", arrive: "09:45", duration: "12h 15m", busType: "Non-AC sleeper", boarding: "Dadar East", dropoff: "Mapusa Bus Stand", price: 980, amenities: ["Sleeper", "Water"], availableSeats: ["L1", "L4", "L5", "U2", "U6"] },
  { id: "bus-del-jaipur-1", operator: "Pink City Lines", from: "Delhi", to: "Jaipur", depart: "07:00", arrive: "12:30", duration: "5h 30m", busType: "AC seater", boarding: "Kashmere Gate ISBT", dropoff: "Sindhi Camp", price: 690, amenities: ["AC", "Seater", "USB charging"], availableSeats: ["1A", "1C", "2B", "3A", "4B", "5A"] },
  { id: "bus-del-jaipur-2", operator: "Pink City Lines", from: "Delhi", to: "Jaipur", depart: "22:00", arrive: "04:30", duration: "6h 30m", busType: "AC sleeper", boarding: "Dhaula Kuan", dropoff: "Sindhi Camp", price: 1120, amenities: ["AC", "Sleeper", "Reading light"], availableSeats: ["L1", "L2", "L4", "U3", "U4", "U6"] },
];

export type TrainOption = {
  id: string; name: string; number: string; from: string; to: string; depart: string;
  arrive: string; duration: string; classes: { code: string; label: string; sampleFare: number }[];
};

export const trains: TrainOption[] = [
  { id: "train-blr-che-1", name: "Shatabdi Express", number: "12028", from: "KSR Bengaluru (SBC)", to: "MGR Chennai Central (MAS)", depart: "06:00", arrive: "11:00", duration: "5h", classes: [{ code: "CC", label: "AC Chair Car", sampleFare: 890 }, { code: "EC", label: "Executive Chair Car", sampleFare: 1790 }] },
  { id: "train-blr-che-2", name: "Lalbagh Express", number: "12608", from: "KSR Bengaluru (SBC)", to: "MGR Chennai Central (MAS)", depart: "06:20", arrive: "12:45", duration: "6h 25m", classes: [{ code: "2S", label: "Second Sitting", sampleFare: 210 }, { code: "CC", label: "AC Chair Car", sampleFare: 720 }] },
  { id: "train-del-jai-1", name: "Ajmer Shatabdi", number: "12015", from: "New Delhi (NDLS)", to: "Jaipur Junction (JP)", depart: "06:10", arrive: "10:40", duration: "4h 30m", classes: [{ code: "CC", label: "AC Chair Car", sampleFare: 760 }, { code: "EC", label: "Executive Chair Car", sampleFare: 1530 }] },
  { id: "train-mum-goa-1", name: "Konkan Kanya Express", number: "10111", from: "Chhatrapati Shivaji Maharaj Terminus (CSMT)", to: "Madgaon Junction (MAO)", depart: "23:05", arrive: "10:45", duration: "11h 40m", classes: [{ code: "SL", label: "Sleeper", sampleFare: 430 }, { code: "3A", label: "AC 3 Tier", sampleFare: 1180 }, { code: "2A", label: "AC 2 Tier", sampleFare: 1690 }] },
];

export type HolidayPackage = {
  id: string; title: string; destination: string; duration: string; nights: number;
  price: number; scene: string; summary: string; inclusions: string[];
  exclusions: string[]; itinerary: { day: number; title: string; description: string }[];
};

export const holidayPackages: HolidayPackage[] = [
  { id: "kerala-backwaters", title: "Kerala, at an easy pace", destination: "Kochi & Alleppey", duration: "5 days · 4 nights", nights: 4, price: 28900, scene: "/scenes/coast.svg", summary: "A sample coastal and backwater route, with time to wander between transfers.", inclusions: ["4 nights sample accommodation", "Breakfast each day", "Private demo transfer between Kochi and Alleppey", "One backwater cruise experience"], exclusions: ["Flights or rail tickets", "Lunches and dinners unless noted", "Personal expenses", "Travel insurance"], itinerary: [{ day: 1, title: "Arrive in Kochi", description: "Settle in and explore Fort Kochi's lanes at your own pace." }, { day: 2, title: "Coastal stories", description: "A sample day for the waterfront, local cafés and heritage quarter." }, { day: 3, title: "Journey to Alleppey", description: "Travel south through the coastal landscape and check in." }, { day: 4, title: "Backwater day", description: "A relaxed sample cruise and village-side afternoon." }, { day: 5, title: "Depart", description: "Return to Kochi for your onward journey." }] },
  { id: "rajasthan-colors", title: "Rajasthan in color", destination: "Jaipur & Jodhpur", duration: "6 days · 5 nights", nights: 5, price: 34700, scene: "/scenes/heritage.svg", summary: "A sample heritage itinerary through pink-city streets and blue-city corners.", inclusions: ["5 nights sample accommodation", "Breakfast each day", "Intercity demo transfer", "Guided old-city walk in each city"], exclusions: ["Flights or train tickets", "Most meals", "Entry tickets", "Personal expenses"], itinerary: [{ day: 1, title: "Welcome to Jaipur", description: "Check in and take an evening stroll through the old city." }, { day: 2, title: "Jaipur landmarks", description: "A sample day for forts, markets and local craft." }, { day: 3, title: "A slower morning", description: "Choose a café, museum or neighbourhood walk." }, { day: 4, title: "On to Jodhpur", description: "Travel west and settle in near the old quarter." }, { day: 5, title: "Blue-city day", description: "Explore the fort area, stepwells and market lanes." }, { day: 6, title: "Departure", description: "Make your way to the station or airport." }] },
  { id: "bali-island-days", title: "Bali, beyond the beach", destination: "Ubud & Sanur", duration: "6 days · 5 nights", nights: 5, price: 52900, scene: "/scenes/island.svg", summary: "A sample island stay balancing green inland days with a soft coastal finish.", inclusions: ["5 nights sample accommodation", "Breakfast each day", "Demo airport transfer", "One guided Ubud day"], exclusions: ["International flights", "Visa costs", "Meals not listed", "Activities not listed"], itinerary: [{ day: 1, title: "Arrive in Bali", description: "Transfer to Ubud and settle in among the greenery." }, { day: 2, title: "Ubud at your pace", description: "A sample day for rice terraces, galleries and cafés." }, { day: 3, title: "Village and craft", description: "Explore a few local craft stops with a guide." }, { day: 4, title: "Move to Sanur", description: "Travel to the coast for a change of pace." }, { day: 5, title: "Coastal day", description: "Leave room for the shoreline, market and a sunset walk." }, { day: 6, title: "Fly home", description: "A sample transfer back to the airport." }] },
  { id: "himachal-weekend", title: "A mountain reset", destination: "Shimla & Mashobra", duration: "4 days · 3 nights", nights: 3, price: 19800, scene: "/scenes/mountain.svg", summary: "A sample short break among cedar trails and cool mountain air.", inclusions: ["3 nights sample stay", "Breakfast each day", "Demo local transfer", "One guided nature walk"], exclusions: ["Travel to Shimla", "Lunch and dinner", "Personal expenses", "Travel insurance"], itinerary: [{ day: 1, title: "Arrive in Shimla", description: "Check in and take a gentle walk along the ridge." }, { day: 2, title: "Forest-side day", description: "A sample nature walk and a quiet afternoon in Mashobra." }, { day: 3, title: "Explore locally", description: "Choose a market visit, trail or long lunch." }, { day: 4, title: "Return", description: "Depart after breakfast for your onward trip." }] },
];

export const popularBusRoutes = [
  { from: "Bengaluru", to: "Mysuru", note: "Garden city to palace city" },
  { from: "Mumbai", to: "Goa", note: "A coastal night journey" },
  { from: "Delhi", to: "Jaipur", note: "A quick heritage escape" },
];
