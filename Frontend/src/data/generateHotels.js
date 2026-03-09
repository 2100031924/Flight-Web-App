const hotelImages = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
];

const hotelBrands = [
  'Grand', 'Royal', 'The Ritz', 'Taj', 'Marriott', 'Hilton', 'Hyatt',
  'Sheraton', 'Radisson', 'Novotel', 'ITC', 'Oberoi', 'Le Meridien',
  'Four Seasons', 'InterContinental', 'Holiday Inn', 'Crowne Plaza',
  'Lemon Tree', 'Treebo', 'FabHotel', 'OYO Townhouse', 'ibis',
];

const hotelSuffixes = [
  'Hotel & Spa', 'Resort', 'Palace', 'Inn', 'Suites',
  'Grand Hotel', 'Plaza', 'Residency', 'Tower', 'Regency',
];

const tags = [
  'Best Seller', 'Luxury Pick', 'Great Value', 'Top Rated',
  'Premium Stay', 'Budget Friendly', null, null, 'Heritage',
  'Beach Access', null, 'Business Hub',
];

const allAmenities = ['wifi', 'restaurant', 'gym', 'parking'];

function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function formatCity(city) {
  return city.trim().replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Generate hotels for any destination.
 * Uses seeded random so the same city always produces the same hotels.
 */
export function generateHotelsForCity(destination) {
  if (!destination || !destination.trim()) return [];

  const city = formatCity(destination);
  const seed = hashString(destination.toLowerCase().trim());
  const rng = seededRandom(seed);

  const hotelCount = 5 + Math.floor(rng() * 4); // 5-8 hotels
  const hotels = [];

  for (let i = 0; i < hotelCount; i++) {
    const brand = hotelBrands[Math.floor(rng() * hotelBrands.length)];
    const suffix = hotelSuffixes[Math.floor(rng() * hotelSuffixes.length)];
    const name = `${brand} ${city} ${suffix}`;

    const rating = Math.round((3.8 + rng() * 1.2) * 10) / 10; // 3.8-5.0
    const reviews = 300 + Math.floor(rng() * 3000);

    // Price varies: budget to luxury
    const priceBase = 50 + Math.floor(rng() * 500);
    const price = Math.round(priceBase / 5) * 5; // Round to nearest 5

    // Amenities: always wifi, randomly add others
    const amenities = ['wifi'];
    if (rng() > 0.2) amenities.push('restaurant');
    if (rng() > 0.4) amenities.push('gym');
    if (rng() > 0.3) amenities.push('parking');

    const tag = tags[Math.floor(rng() * tags.length)];
    const image = hotelImages[Math.floor(rng() * hotelImages.length)];

    hotels.push({
      id: 50000 + seed % 40000 + i,
      name,
      location: city,
      image,
      rating: Math.min(rating, 4.9),
      reviews,
      price,
      amenities,
      tag,
    });
  }

  return hotels;
}
