export type Airport = {
  iata: string;
  city: string;
  country: string;
  countryCode: string;
  airportName: string;
};

export const airports: Airport[] = [
  { iata: "BLR", city: "Bengaluru", country: "India", countryCode: "IN", airportName: "Kempegowda International Airport" },
  { iata: "BOM", city: "Mumbai", country: "India", countryCode: "IN", airportName: "Chhatrapati Shivaji Maharaj International Airport" },
  { iata: "CCU", city: "Kolkata", country: "India", countryCode: "IN", airportName: "Netaji Subhas Chandra Bose International Airport" },
  { iata: "DEL", city: "New Delhi", country: "India", countryCode: "IN", airportName: "Indira Gandhi International Airport" },
  // GOI is Dabolim; Manohar International is Goa's GOX airport.
  { iata: "GOI", city: "Goa", country: "India", countryCode: "IN", airportName: "Dabolim Airport" },
  { iata: "GOX", city: "Goa", country: "India", countryCode: "IN", airportName: "Manohar International Airport" },
  { iata: "HYD", city: "Hyderabad", country: "India", countryCode: "IN", airportName: "Rajiv Gandhi International Airport" },
  { iata: "MAA", city: "Chennai", country: "India", countryCode: "IN", airportName: "Chennai International Airport" },
  { iata: "AMD", city: "Ahmedabad", country: "India", countryCode: "IN", airportName: "Sardar Vallabhbhai Patel International Airport" },
  { iata: "ATQ", city: "Amritsar", country: "India", countryCode: "IN", airportName: "Sri Guru Ram Dass Jee International Airport" },
  { iata: "BBI", city: "Bhubaneswar", country: "India", countryCode: "IN", airportName: "Biju Patnaik International Airport" },
  { iata: "BHO", city: "Bhopal", country: "India", countryCode: "IN", airportName: "Raja Bhoj Airport" },
  { iata: "COK", city: "Kochi", country: "India", countryCode: "IN", airportName: "Cochin International Airport" },
  { iata: "GAU", city: "Guwahati", country: "India", countryCode: "IN", airportName: "Lokpriya Gopinath Bordoloi International Airport" },
  { iata: "IDR", city: "Indore", country: "India", countryCode: "IN", airportName: "Devi Ahilya Bai Holkar Airport" },
  { iata: "IXC", city: "Chandigarh", country: "India", countryCode: "IN", airportName: "Shaheed Bhagat Singh International Airport" },
  { iata: "IXE", city: "Mangaluru", country: "India", countryCode: "IN", airportName: "Mangaluru International Airport" },
  { iata: "JAI", city: "Jaipur", country: "India", countryCode: "IN", airportName: "Jaipur International Airport" },
  { iata: "LKO", city: "Lucknow", country: "India", countryCode: "IN", airportName: "Chaudhary Charan Singh International Airport" },
  { iata: "NAG", city: "Nagpur", country: "India", countryCode: "IN", airportName: "Dr. Babasaheb Ambedkar International Airport" },
  { iata: "PAT", city: "Patna", country: "India", countryCode: "IN", airportName: "Jay Prakash Narayan Airport" },
  { iata: "PNQ", city: "Pune", country: "India", countryCode: "IN", airportName: "Pune Airport" },
  { iata: "RPR", city: "Raipur", country: "India", countryCode: "IN", airportName: "Swami Vivekananda Airport" },
  { iata: "SXR", city: "Srinagar", country: "India", countryCode: "IN", airportName: "Srinagar International Airport" },
  { iata: "TRV", city: "Thiruvananthapuram", country: "India", countryCode: "IN", airportName: "Thiruvananthapuram International Airport" },
  { iata: "VNS", city: "Varanasi", country: "India", countryCode: "IN", airportName: "Lal Bahadur Shastri International Airport" },
  { iata: "UDR", city: "Udaipur", country: "India", countryCode: "IN", airportName: "Maharana Pratap Airport" },
  { iata: "KTM", city: "Kathmandu", country: "Nepal", countryCode: "NP", airportName: "Tribhuvan International Airport" },
  { iata: "DXB", city: "Dubai", country: "United Arab Emirates", countryCode: "AE", airportName: "Dubai International Airport" },
  { iata: "AUH", city: "Abu Dhabi", country: "United Arab Emirates", countryCode: "AE", airportName: "Zayed International Airport" },
  { iata: "SIN", city: "Singapore", country: "Singapore", countryCode: "SG", airportName: "Singapore Changi Airport" },
  { iata: "CMB", city: "Colombo", country: "Sri Lanka", countryCode: "LK", airportName: "Bandaranaike International Airport" },
  { iata: "DPS", city: "Denpasar", country: "Indonesia", countryCode: "ID", airportName: "I Gusti Ngurah Rai International Airport" },
  { iata: "BKK", city: "Bangkok", country: "Thailand", countryCode: "TH", airportName: "Suvarnabhumi Airport" },
  { iata: "KUL", city: "Kuala Lumpur", country: "Malaysia", countryCode: "MY", airportName: "Kuala Lumpur International Airport" },
  { iata: "HKG", city: "Hong Kong", country: "Hong Kong", countryCode: "HK", airportName: "Hong Kong International Airport" },
  { iata: "HND", city: "Tokyo", country: "Japan", countryCode: "JP", airportName: "Haneda Airport" },
  { iata: "NRT", city: "Tokyo", country: "Japan", countryCode: "JP", airportName: "Narita International Airport" },
  { iata: "DOH", city: "Doha", country: "Qatar", countryCode: "QA", airportName: "Hamad International Airport" },
  { iata: "MCT", city: "Muscat", country: "Oman", countryCode: "OM", airportName: "Muscat International Airport" },
  { iata: "LHR", city: "London", country: "United Kingdom", countryCode: "GB", airportName: "Heathrow Airport" },
  { iata: "CDG", city: "Paris", country: "France", countryCode: "FR", airportName: "Charles de Gaulle Airport" },
  { iata: "AMS", city: "Amsterdam", country: "Netherlands", countryCode: "NL", airportName: "Amsterdam Airport Schiphol" },
  { iata: "FRA", city: "Frankfurt", country: "Germany", countryCode: "DE", airportName: "Frankfurt Airport" },
  { iata: "ZRH", city: "Zurich", country: "Switzerland", countryCode: "CH", airportName: "Zurich Airport" },
  { iata: "IST", city: "Istanbul", country: "Türkiye", countryCode: "TR", airportName: "Istanbul Airport" },
  { iata: "JFK", city: "New York", country: "United States", countryCode: "US", airportName: "John F. Kennedy International Airport" },
  { iata: "LAX", city: "Los Angeles", country: "United States", countryCode: "US", airportName: "Los Angeles International Airport" },
  { iata: "SFO", city: "San Francisco", country: "United States", countryCode: "US", airportName: "San Francisco International Airport" },
  { iata: "YVR", city: "Vancouver", country: "Canada", countryCode: "CA", airportName: "Vancouver International Airport" },
  { iata: "SYD", city: "Sydney", country: "Australia", countryCode: "AU", airportName: "Sydney Kingsford Smith Airport" },
  { iata: "MEL", city: "Melbourne", country: "Australia", countryCode: "AU", airportName: "Melbourne Airport" },
];

export const defaultOriginAirport = airports.find((airport) => airport.iata === "BLR")!;

export function airportLabel(airport: Airport) {
  return `${airport.city} (${airport.iata})`;
}

export function searchAirports(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return airports;

  return airports.filter((airport) =>
    [airport.iata, airport.city, airport.country, airport.countryCode, airport.airportName]
      .some((value) => value.toLowerCase().includes(normalized)),
  );
}
