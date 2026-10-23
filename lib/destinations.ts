import { getDestinationPhoto } from "@/lib/destination-images";

export type DestinationRegion = "Asia" | "Europe" | "North America" | "South America" | "Africa" | "Oceania";
export type Destination = {
  id: number | string;
  name: string;
  country: string;
  region: DestinationRegion;
  description: string;
  image_url: string;
  starting_price: number | null;
  currency: string;
  is_featured: boolean;
  sample?: boolean;
};
type CatalogEntry = Omit<Destination, "id" | "image_url" | "currency" | "is_featured" | "sample"> & { id: string; photo: string };

const entries: CatalogEntry[] = [
  { id: "dubai", name: "Dubai", country: "United Arab Emirates", region: "Asia", description: "Desert sunsets, bold architecture and warm Arabian nights.", starting_price: 28900, photo: "photo-1634007626524-f47fa37810a7" },
  { id: "abu-dhabi", name: "Abu Dhabi", country: "United Arab Emirates", region: "Asia", description: "Grand mosque courtyards, a calm Corniche and desert horizons.", starting_price: 31200, photo: "photo-1512632578888-169bbbc64f33" },
  { id: "bali", name: "Bali", country: "Indonesia", region: "Asia", description: "Emerald rice terraces, temple visits and ocean air.", starting_price: 34500, photo: "photo-1752153417364-2e41ffac2db3" },
  { id: "singapore", name: "Singapore", country: "Singapore", region: "Asia", description: "A vibrant city break full of gardens, flavour and discovery.", starting_price: 31900, photo: "photo-1483070472046-4defb528eff3" },
  { id: "tokyo", name: "Tokyo", country: "Japan", region: "Asia", description: "Neon-lit avenues, quiet shrines and a city made for wandering.", starting_price: 58900, photo: "photo-1787226883805-be2916f98ae2" },
  { id: "kyoto", name: "Kyoto", country: "Japan", region: "Asia", description: "Temple paths, wooden lanes and gardens that invite a slower pace.", starting_price: 62400, photo: "photo-1493976040374-85c8e12f0c0e" },
  { id: "seoul", name: "Seoul", country: "South Korea", region: "Asia", description: "Palace rooftops, lively markets and contemporary city culture.", starting_price: 55700, photo: "photo-1538485399081-7191377e8241" },
  { id: "bangkok", name: "Bangkok", country: "Thailand", region: "Asia", description: "Riverside temples, food stalls and the energy of the old city.", starting_price: 28700, photo: "photo-1508009603885-50cf7c579365" },
  { id: "phuket", name: "Phuket", country: "Thailand", region: "Asia", description: "Andaman coves, island-hopping days and soft tropical evenings.", starting_price: 32900, photo: "photo-1589394815804-964ed0be2eb5" },
  { id: "kuala-lumpur", name: "Kuala Lumpur", country: "Malaysia", region: "Asia", description: "Twin towers, leafy streets and a wonderfully varied food scene.", starting_price: 26900, photo: "photo-1596422846543-75c6fc197f07" },
  { id: "hong-kong", name: "Hong Kong", country: "Hong Kong", region: "Asia", description: "Harbour views, hillside trails and busy neighbourhood markets.", starting_price: 46700, photo: "photo-1536599018102-9f803c140fc1" },
  { id: "maldives", name: "Maldives", country: "Maldives", region: "Asia", description: "Clear lagoons, quiet islands and days shaped by the water.", starting_price: 72900, photo: "photo-1691853735557-8d0605b9fa13" },
  { id: "colombo", name: "Colombo", country: "Sri Lanka", region: "Asia", description: "Oceanfront promenades, colonial streets and island flavours.", starting_price: 24800, photo: "photo-1588258524675-c7ce5d1f6f48" },
  { id: "kathmandu", name: "Kathmandu", country: "Nepal", region: "Asia", description: "Temple squares, prayer flags and Himalayan foothill scenery.", starting_price: 22400, photo: "photo-1605649487212-47bdab064df7" },
  { id: "jaipur", name: "Jaipur", country: "India", region: "Asia", description: "Old-city lanes, pink facades and a generous helping of Rajasthani food.", starting_price: 14900, photo: "photo-1599661046827-dacff0c0f09a" },
  { id: "goa", name: "Goa", country: "India", region: "Asia", description: "A slower coastal break with village cafes and long beach walks.", starting_price: 18500, photo: "photo-1512343879784-a960bf40e7f2" },
  { id: "kerala", name: "Kerala", country: "India", region: "Asia", description: "Palm-lined backwaters, spice gardens and a green coastal calm.", starting_price: 23800, photo: "photo-1602216056096-3b40cc0c9944" },
  { id: "kashmir", name: "Kashmir", country: "India", region: "Asia", description: "Mountain lakes, cedar valleys and striking Himalayan views.", starting_price: 31600, photo: "photo-1595815771614-ade9d652a65d" },
  { id: "agra", name: "Agra", country: "India", region: "Asia", description: "Mughal architecture and the luminous marble of the Taj Mahal.", starting_price: 11200, photo: "photo-1564507592333-c60657eea523" },
  { id: "varanasi", name: "Varanasi", country: "India", region: "Asia", description: "Riverfront ghats, temple lanes and a deep sense of history.", starting_price: 13800, photo: "photo-1561361513-2d000a50f0dc" },
  { id: "paris", name: "Paris", country: "France", region: "Europe", description: "Neighbourhood cafes, galleries and long walks by the river.", starting_price: 52900, photo: "photo-1449531586198-dc4f236609c4" },
  { id: "london", name: "London", country: "United Kingdom", region: "Europe", description: "Historic landmarks, neighbourhood markets and riverside walks.", starting_price: 61400, photo: "photo-1454793147212-9e7e57e89a4f" },
  { id: "rome", name: "Rome", country: "Italy", region: "Europe", description: "Ancient landmarks, lively piazzas and long Italian lunches.", starting_price: 55700, photo: "photo-1552832230-c0197dd311b5" },
  { id: "venice", name: "Venice", country: "Italy", region: "Europe", description: "Canal-side palaces, quiet bridges and unmistakable lagoon light.", starting_price: 58900, photo: "photo-1523906834658-6e24ef2386f9" },
  { id: "barcelona", name: "Barcelona", country: "Spain", region: "Europe", description: "Gaudi landmarks, Mediterranean light and lively old-town streets.", starting_price: 53500, photo: "photo-1583422409516-2895a77efded" },
  { id: "amsterdam", name: "Amsterdam", country: "Netherlands", region: "Europe", description: "Tree-lined canals, narrow houses and relaxed neighbourhood cafes.", starting_price: 57300, photo: "photo-1512470876302-972faa2aa9a4" },
  { id: "prague", name: "Prague", country: "Czech Republic", region: "Europe", description: "Gothic towers, a historic bridge and winding cobblestone lanes.", starting_price: 44800, photo: "photo-1541849546-216549ae216d" },
  { id: "vienna", name: "Vienna", country: "Austria", region: "Europe", description: "Grand palaces, coffee houses and elegant imperial boulevards.", starting_price: 49300, photo: "photo-1516550893923-42d28e5677af" },
  { id: "santorini", name: "Santorini", country: "Greece", region: "Europe", description: "Whitewashed lanes, caldera views and blue Aegean horizons.", starting_price: 68400, photo: "photo-1533105079780-92b9be482077" },
  { id: "interlaken", name: "Interlaken", country: "Switzerland", region: "Europe", description: "Alpine railways, clear lakes and dramatic mountain scenery.", starting_price: 63500, photo: "photo-1531366936337-7c912a4589a7" },
  { id: "zurich", name: "Zurich", country: "Switzerland", region: "Europe", description: "A lakeside old town with mountain views and a polished city feel.", starting_price: 61900, photo: "photo-1515488764276-beab7607c1e6" },
  { id: "lisbon", name: "Lisbon", country: "Portugal", region: "Europe", description: "Trams, tiled facades and sunlit hills above the Tagus.", starting_price: 47900, photo: "photo-1555881400-74d7acaacd8b" },
  { id: "new-york-city", name: "New York City", country: "United States", region: "North America", description: "A skyline of its own, world-class museums and busy avenues.", starting_price: 72900, photo: "photo-1531696198210-11ca2ec07e96" },
  { id: "los-angeles", name: "Los Angeles", country: "United States", region: "North America", description: "Palm-lined streets, Pacific beaches and far-reaching city views.", starting_price: 75800, photo: "photo-1534190760961-74e8c1c5c3da" },
  { id: "san-francisco", name: "San Francisco", country: "United States", region: "North America", description: "The Golden Gate, steep streets and a distinctive bay-side skyline.", starting_price: 77800, photo: "photo-1501594907352-04cda38ebc29" },
  { id: "las-vegas", name: "Las Vegas", country: "United States", region: "North America", description: "Desert mountains, bright nights and an unmistakable Strip.", starting_price: 69700, photo: "photo-1605833556294-ea5c7a74f57d" },
  { id: "vancouver", name: "Vancouver", country: "Canada", region: "North America", description: "A harbour city framed by forested mountains and the Pacific.", starting_price: 71400, photo: "photo-1559511260-66a654ae982a" },
  { id: "banff", name: "Banff", country: "Canada", region: "North America", description: "Turquoise glacial lakes, pine forests and the Canadian Rockies.", starting_price: 79200, photo: "photo-1503614472-8c93d56cd938" },
  { id: "cancun", name: "Cancun", country: "Mexico", region: "North America", description: "Caribbean beaches, turquoise water and Mayan heritage nearby.", starting_price: 63800, photo: "photo-1510414842594-a61c69b5ae57" },
  { id: "rio-de-janeiro", name: "Rio de Janeiro", country: "Brazil", region: "South America", description: "Sugarloaf views, sweeping beaches and a lively hillside city.", starting_price: 78900, photo: "photo-1483729558449-99ef09a8c325" },
  { id: "buenos-aires", name: "Buenos Aires", country: "Argentina", region: "South America", description: "Tree-lined avenues, tango halls and grand European-inspired plazas.", starting_price: 81200, photo: "photo-1589909202802-8f4aadce1849" },
  { id: "cusco-machu-picchu", name: "Cusco / Machu Picchu", country: "Peru", region: "South America", description: "Andean streets, Inca heritage and a journey to Machu Picchu.", starting_price: 84900, photo: "photo-1526392060635-9d6019884377" },
  { id: "cape-town", name: "Cape Town", country: "South Africa", region: "Africa", description: "Table Mountain, Atlantic coves and colourful city neighbourhoods.", starting_price: 68400, photo: "photo-1580060839134-75a5edca2e99" },
  { id: "marrakech", name: "Marrakech", country: "Morocco", region: "Africa", description: "Rose-coloured medina walls, garden courtyards and souk lanes.", starting_price: 53800, photo: "photo-1597212618440-806262de4f6b" },
  { id: "cairo", name: "Cairo", country: "Egypt", region: "Africa", description: "Nile-side city life and the ancient pyramids on the horizon.", starting_price: 48900, photo: "photo-1572252009286-268acec5ca0a" },
  { id: "zanzibar", name: "Zanzibar", country: "Tanzania", region: "Africa", description: "Stone Town history, spice farms and warm Indian Ocean beaches.", starting_price: 69700, photo: "photo-1544551763-46a013bb70d5" },
  { id: "mauritius", name: "Mauritius", country: "Mauritius", region: "Africa", description: "Reef-fringed shores, volcanic peaks and tropical garden paths.", starting_price: 73900, photo: "photo-1500375592092-40eb2168fd21" },
  { id: "sydney", name: "Sydney", country: "Australia", region: "Oceania", description: "Harbour landmarks, coastal walks and golden beaches.", starting_price: 84900, photo: "photo-1506973035872-a4ec16b8e8d9" },
  { id: "melbourne", name: "Melbourne", country: "Australia", region: "Oceania", description: "Laneway art, cafe culture and a lively waterfront.", starting_price: 82700, photo: "photo-1514395462725-fb4566210144" },
  { id: "queenstown", name: "Queenstown", country: "New Zealand", region: "Oceania", description: "Lake Wakatipu, alpine peaks and a welcoming lakeside town.", starting_price: 91600, photo: "photo-1507699622108-4be3abd695ad" },
  { id: "fiji", name: "Fiji", country: "Fiji", region: "Oceania", description: "South Pacific islands, clear lagoons and palm-fringed beaches.", starting_price: 88900, photo: "photo-1507525428034-b723cf961d3e" },
];

const photoUrl = (photo: string) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1200&q=85`;
export const destinationCatalog: Destination[] = entries.map(entry => ({ ...entry, image_url: photoUrl(entry.photo), currency: "INR", is_featured: ["dubai", "bali", "paris", "singapore", "tokyo", "kyoto", "london", "rome"].includes(entry.id), sample: true }));

export function destinationKey(name: string) {
  return name.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function mergeDestinations(records: readonly Partial<Destination>[]): Destination[] {
  const merged = new Map<string, Destination>();
  for (const sample of destinationCatalog) merged.set(destinationKey(sample.name), sample);
  for (const record of records) {
    if (!record.name || !record.country || record.id == null) continue;
    const key = destinationKey(record.name);
    const sample = merged.get(key);
    const region = sample?.region ?? inferRegion(record.country);
    merged.set(key, {
      id: record.id,
      name: record.name,
      country: record.country,
      region,
      description: record.description ?? sample?.description ?? `Explore ${record.name} and discover its local sights, culture and landscapes.`,
      image_url: sample?.image_url ?? getDestinationPhoto(record.name, record.country, record.image_url),
      starting_price: record.starting_price ?? sample?.starting_price ?? null,
      currency: record.currency ?? sample?.currency ?? "INR",
      is_featured: record.is_featured ?? sample?.is_featured ?? false,
      sample: false,
    });
  }
  return [...merged.values()];
}

function inferRegion(country: string): DestinationRegion {
  const normalized = country.toLowerCase();
  if (["united states", "canada", "mexico"].includes(normalized)) return "North America";
  if (["brazil", "argentina", "peru", "chile", "colombia"].includes(normalized)) return "South America";
  if (["south africa", "morocco", "egypt", "tanzania", "mauritius", "kenya"].includes(normalized)) return "Africa";
  if (["australia", "new zealand", "fiji"].includes(normalized)) return "Oceania";
  if (["france", "united kingdom", "italy", "spain", "netherlands", "czech republic", "austria", "greece", "switzerland", "portugal"].includes(normalized)) return "Europe";
  return "Asia";
}

export { getDestinationPhoto };
