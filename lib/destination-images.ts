/** Curated Unsplash image IDs verified against the photographers' photo pages. */
const photos: Record<string, string> = {
  dubai: "https://images.unsplash.com/photo-1634007626524-f47fa37810a7?auto=format&fit=crop&w=1200&q=85",
  bali: "https://images.unsplash.com/photo-1752153417364-2e41ffac2db3?auto=format&fit=crop&w=1200&q=85",
  paris: "https://images.unsplash.com/photo-1449531586198-dc4f236609c4?auto=format&fit=crop&w=1200&q=85",
  singapore: "https://images.unsplash.com/photo-1483070472046-4defb528eff3?auto=format&fit=crop&w=1200&q=85",
  tokyo: "https://images.unsplash.com/photo-1787226883805-be2916f98ae2?auto=format&fit=crop&w=1200&q=85",
  japan: "https://images.unsplash.com/photo-1787226883805-be2916f98ae2?auto=format&fit=crop&w=1200&q=85",
  london: "https://images.unsplash.com/photo-1454793147212-9e7e57e89a4f?auto=format&fit=crop&w=1200&q=85",
  rome: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=85",
  italy: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=85",
  "new york": "https://images.unsplash.com/photo-1531696198210-11ca2ec07e96?auto=format&fit=crop&w=1200&q=85",
  usa: "https://images.unsplash.com/photo-1531696198210-11ca2ec07e96?auto=format&fit=crop&w=1200&q=85",
  switzerland: "https://images.unsplash.com/photo-1755611532271-4ac09b51f2bc?auto=format&fit=crop&w=1200&q=85",
  maldives: "https://images.unsplash.com/photo-1691853735557-8d0605b9fa13?auto=format&fit=crop&w=1200&q=85",
};

export const destinationPhotoFallback = "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85";

export function getDestinationPhoto(name: string, country?: string, existingUrl?: string | null) {
  const normalizedName = name.trim().toLowerCase();
  const namedPhoto = photos[normalizedName] ?? Object.entries(photos).find(([key]) => normalizedName.includes(key))?.[1];
  if (namedPhoto) return namedPhoto;
  const normalizedCountry = country?.trim().toLowerCase() ?? "";
  const countryPhoto = photos[normalizedCountry];
  if (countryPhoto) return countryPhoto;
  if (existingUrl && /^https:\/\/images\.unsplash\.com\//i.test(existingUrl) && !/\.svg(?:\?|$)/i.test(existingUrl)) return existingUrl;
  return destinationPhotoFallback;
}
