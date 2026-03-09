// Airline database with logos and codes
const airlines = [
  { name: 'Air India', code: 'AI', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/69/Air_India_logo.svg/300px-Air_India_logo.svg.png' },
  { name: 'IndiGo', code: '6E', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/IndiGo_Airlines_logo.svg/1200px-IndiGo_Airlines_logo.svg.png' },
  { name: 'Emirates', code: 'EK', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Emirates_logo.svg/1200px-Emirates_logo.svg.png' },
  { name: 'Delta Air Lines', code: 'DL', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Delta_logo.svg/1200px-Delta_logo.svg.png' },
  { name: 'United Airlines', code: 'UA', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e0/United_Airlines_Logo.svg/1200px-United_Airlines_Logo.svg.png' },
  { name: 'British Airways', code: 'BA', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/42/British_Airways_Logo.svg/1200px-British_Airways_Logo.svg.png' },
  { name: 'Singapore Airlines', code: 'SQ', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6b/Singapore_Airlines_Logo_2.svg/1200px-Singapore_Airlines_Logo_2.svg.png' },
  { name: 'Qatar Airways', code: 'QR', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/9b/Qatar_Airways_Logo.svg/1200px-Qatar_Airways_Logo.svg.png' },
  { name: 'Lufthansa', code: 'LH', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Lufthansa_Logo_2018.svg/1200px-Lufthansa_Logo_2018.svg.png' },
  { name: 'Turkish Airlines', code: 'TK', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Turkish_Airlines_logo_2019_compact.svg/1200px-Turkish_Airlines_logo_2019_compact.svg.png' },
  { name: 'American Airlines', code: 'AA', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/2/23/American_Airlines_logo_2013.svg/1200px-American_Airlines_logo_2013.svg.png' },
  { name: 'Vistara', code: 'UK', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/3e/Vistara_logo.svg/1200px-Vistara_logo.svg.png' },
  { name: 'SpiceJet', code: 'SG', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/a3/SpiceJet_logo.svg/1200px-SpiceJet_logo.svg.png' },
  { name: 'Air France', code: 'AF', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Air_France_Logo.svg/1200px-Air_France_Logo.svg.png' },
  { name: 'Japan Airlines', code: 'JL', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/ff/Japan_Airlines_logo_%282011%29.svg/1200px-Japan_Airlines_logo_%282011%29.svg.png' },
  { name: 'Cathay Pacific', code: 'CX', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/1/17/Cathay_Pacific_logo.svg/1200px-Cathay_Pacific_logo.svg.png' },
  { name: 'KLM', code: 'KL', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/KLM_logo.svg/1200px-KLM_logo.svg.png' },
  { name: 'Etihad Airways', code: 'EY', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Etihad-airways-logo.svg/1200px-Etihad-airways-logo.svg.png' },
  { name: 'Swiss Air', code: 'LX', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Swiss_International_Air_Lines_Logo_2011.svg/1200px-Swiss_International_Air_Lines_Logo_2011.svg.png' },
  { name: 'Thai Airways', code: 'TG', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/Thai_Airways_logo.svg/1200px-Thai_Airways_logo.svg.png' },
];

// City to airport code mapping
const airportCodes = {
  'mumbai': 'BOM', 'delhi': 'DEL', 'bangalore': 'BLR', 'bengaluru': 'BLR',
  'chennai': 'MAA', 'hyderabad': 'HYD', 'kolkata': 'CCU', 'pune': 'PNQ',
  'ahmedabad': 'AMD', 'goa': 'GOI', 'jaipur': 'JAI', 'lucknow': 'LKO',
  'kochi': 'COK', 'cochin': 'COK', 'thiruvananthapuram': 'TRV', 'trivandrum': 'TRV',
  'guwahati': 'GAU', 'patna': 'PAT', 'bhopal': 'BHO', 'indore': 'IDR',
  'chandigarh': 'IXC', 'varanasi': 'VNS', 'srinagar': 'SXR', 'amritsar': 'ATQ',
  'nagpur': 'NAG', 'coimbatore': 'CJB', 'vizag': 'VTZ', 'visakhapatnam': 'VTZ',
  'ranchi': 'IXR', 'raipur': 'RPR', 'mangalore': 'IXE', 'udaipur': 'UDR',
  'new york': 'JFK', 'los angeles': 'LAX', 'chicago': 'ORD', 'houston': 'IAH',
  'phoenix': 'PHX', 'san francisco': 'SFO', 'seattle': 'SEA', 'miami': 'MIA',
  'dallas': 'DFW', 'denver': 'DEN', 'boston': 'BOS', 'atlanta': 'ATL',
  'las vegas': 'LAS', 'orlando': 'MCO', 'san diego': 'SAN', 'washington': 'IAD',
  'philadelphia': 'PHL', 'minneapolis': 'MSP', 'detroit': 'DTW', 'portland': 'PDX',
  'london': 'LHR', 'paris': 'CDG', 'tokyo': 'NRT', 'dubai': 'DXB',
  'singapore': 'SIN', 'hong kong': 'HKG', 'bangkok': 'BKK', 'sydney': 'SYD',
  'melbourne': 'MEL', 'toronto': 'YYZ', 'vancouver': 'YVR', 'berlin': 'BER',
  'frankfurt': 'FRA', 'amsterdam': 'AMS', 'rome': 'FCO', 'madrid': 'MAD',
  'barcelona': 'BCN', 'istanbul': 'IST', 'moscow': 'SVO', 'cairo': 'CAI',
  'johannesburg': 'JNB', 'nairobi': 'NBO', 'doha': 'DOH', 'abu dhabi': 'AUH',
  'kuala lumpur': 'KUL', 'jakarta': 'CGK', 'seoul': 'ICN', 'taipei': 'TPE',
  'shanghai': 'PVG', 'beijing': 'PEK', 'mumbai': 'BOM', 'kathmandu': 'KTM',
  'colombo': 'CMB', 'dhaka': 'DAC', 'karachi': 'KHI', 'lahore': 'LHE',
  'male': 'MLE', 'maldives': 'MLE', 'bali': 'DPS', 'denpasar': 'DPS',
  'zurich': 'ZRH', 'vienna': 'VIE', 'munich': 'MUC', 'lisbon': 'LIS',
  'athens': 'ATH', 'dublin': 'DUB', 'edinburgh': 'EDI', 'milan': 'MXP',
  'prague': 'PRG', 'budapest': 'BUD', 'warsaw': 'WAW', 'oslo': 'OSL',
  'stockholm': 'ARN', 'copenhagen': 'CPH', 'helsinki': 'HEL', 'brussels': 'BRU',
  'rio de janeiro': 'GIG', 'sao paulo': 'GRU', 'buenos aires': 'EZE',
  'lima': 'LIM', 'bogota': 'BOG', 'mexico city': 'MEX', 'cancun': 'CUN',
  'auckland': 'AKL', 'wellington': 'WLG', 'perth': 'PER', 'brisbane': 'BNE',
  'hawaii': 'HNL', 'honolulu': 'HNL', 'anchorage': 'ANC',
};

// Seeded random number generator for consistency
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

function getAirportCode(city) {
  const lower = city.toLowerCase().trim();
  // Check direct match
  if (airportCodes[lower]) return airportCodes[lower];
  // Check partial match
  for (const [key, code] of Object.entries(airportCodes)) {
    if (lower.includes(key) || key.includes(lower)) return code;
  }
  // Generate a 3-letter code from city name
  return city.replace(/[^a-zA-Z]/g, '').substring(0, 3).toUpperCase() || 'XXX';
}

function formatCity(city) {
  // Capitalize each word
  return city.trim().replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatTime(hours, minutes) {
  const h = hours % 24;
  const m = minutes % 60;
  const period = h >= 12 ? 'PM' : 'AM';
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${String(displayH).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`;
}

function formatDuration(totalMinutes) {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${h}h ${String(m).padStart(2, '0')}m`;
}

// Estimate flight duration based on route characteristics
function estimateBaseDuration(from, to) {
  const fromL = from.toLowerCase();
  const toL = to.toLowerCase();

  // India domestic
  const indianCities = ['mumbai', 'delhi', 'bangalore', 'bengaluru', 'chennai', 'hyderabad', 'kolkata', 'pune', 'ahmedabad', 'goa', 'jaipur', 'lucknow', 'kochi', 'cochin', 'guwahati', 'patna', 'bhopal', 'indore', 'chandigarh', 'varanasi', 'srinagar', 'amritsar', 'nagpur', 'coimbatore', 'vizag', 'visakhapatnam', 'ranchi', 'raipur', 'mangalore', 'udaipur', 'thiruvananthapuram', 'trivandrum'];
  const isFromIndia = indianCities.some((c) => fromL.includes(c));
  const isToIndia = indianCities.some((c) => toL.includes(c));

  // US domestic
  const usCities = ['new york', 'los angeles', 'chicago', 'houston', 'phoenix', 'san francisco', 'seattle', 'miami', 'dallas', 'denver', 'boston', 'atlanta', 'las vegas', 'orlando', 'san diego', 'washington', 'philadelphia', 'minneapolis', 'detroit', 'portland'];
  const isFromUS = usCities.some((c) => fromL.includes(c));
  const isToUS = usCities.some((c) => toL.includes(c));

  // Europe
  const euroCities = ['london', 'paris', 'berlin', 'frankfurt', 'amsterdam', 'rome', 'madrid', 'barcelona', 'istanbul', 'moscow', 'zurich', 'vienna', 'munich', 'lisbon', 'athens', 'dublin', 'edinburgh', 'milan', 'prague', 'budapest', 'warsaw', 'oslo', 'stockholm', 'copenhagen', 'helsinki', 'brussels'];
  const isFromEurope = euroCities.some((c) => fromL.includes(c));
  const isToEurope = euroCities.some((c) => toL.includes(c));

  // Same region domestic
  if (isFromIndia && isToIndia) return 130; // ~2h 10m
  if (isFromUS && isToUS) return 270; // ~4h 30m
  if (isFromEurope && isToEurope) return 150; // ~2h 30m

  // Cross-region
  if ((isFromIndia && isToUS) || (isFromUS && isToIndia)) return 960; // ~16h
  if ((isFromIndia && isToEurope) || (isFromEurope && isToIndia)) return 540; // ~9h
  if ((isFromUS && isToEurope) || (isFromEurope && isToUS)) return 510; // ~8h 30m

  // Middle East / SE Asia connections
  const middleEast = ['dubai', 'doha', 'abu dhabi'];
  const seAsia = ['singapore', 'bangkok', 'kuala lumpur', 'jakarta', 'bali', 'denpasar'];
  const eastAsia = ['tokyo', 'seoul', 'shanghai', 'beijing', 'hong kong', 'taipei'];
  const oceania = ['sydney', 'melbourne', 'auckland', 'wellington', 'perth', 'brisbane'];

  const isFromME = middleEast.some((c) => fromL.includes(c));
  const isToME = middleEast.some((c) => toL.includes(c));
  const isFromSEA = seAsia.some((c) => fromL.includes(c));
  const isToSEA = seAsia.some((c) => toL.includes(c));
  const isFromEA = eastAsia.some((c) => fromL.includes(c));
  const isToEA = eastAsia.some((c) => toL.includes(c));
  const isFromOC = oceania.some((c) => fromL.includes(c));
  const isToOC = oceania.some((c) => toL.includes(c));

  if ((isFromIndia && isToME) || (isFromME && isToIndia)) return 210; // ~3h 30m
  if ((isFromIndia && isToSEA) || (isFromSEA && isToIndia)) return 300; // ~5h
  if ((isFromIndia && isToEA) || (isFromEA && isToIndia)) return 420; // ~7h
  if ((isFromME && isToEurope) || (isFromEurope && isToME)) return 390; // ~6h 30m
  if ((isFromME && isToUS) || (isFromUS && isToME)) return 840; // ~14h
  if ((isFromSEA && isToEA) || (isFromEA && isToSEA)) return 330; // ~5h 30m
  if ((isFromSEA && isToOC) || (isFromOC && isToSEA)) return 480; // ~8h
  if ((isFromUS && isToEA) || (isFromEA && isToUS)) return 720; // ~12h
  if ((isFromUS && isToOC) || (isFromOC && isToUS)) return 900; // ~15h
  if ((isFromEurope && isToEA) || (isFromEA && isToEurope)) return 660; // ~11h
  if ((isFromEurope && isToOC) || (isFromOC && isToEurope)) return 1320; // ~22h
  if ((isFromIndia && isToOC) || (isFromOC && isToIndia)) return 660; // ~11h

  // Default for unknown routes
  return 300; // ~5h
}

// Estimate base price from duration
function estimateBasePrice(durationMinutes) {
  if (durationMinutes <= 150) return 65;    // Short domestic
  if (durationMinutes <= 300) return 130;   // Medium
  if (durationMinutes <= 480) return 250;   // Long
  if (durationMinutes <= 720) return 420;   // International
  return 580;                                // Ultra long-haul
}

// Pick airlines appropriate to the route
function pickAirlinesForRoute(from, to, rng) {
  const fromL = from.toLowerCase();
  const toL = to.toLowerCase();
  const combined = fromL + toL;

  const indianCities = ['mumbai', 'delhi', 'bangalore', 'bengaluru', 'chennai', 'hyderabad', 'kolkata', 'pune', 'ahmedabad', 'goa', 'jaipur', 'lucknow', 'kochi'];
  const isIndiaRoute = indianCities.some((c) => combined.includes(c));

  const usCities = ['new york', 'los angeles', 'chicago', 'houston', 'san francisco', 'seattle', 'miami', 'dallas', 'denver', 'boston', 'atlanta'];
  const isUSRoute = usCities.some((c) => combined.includes(c));

  const euroRoute = ['london', 'paris', 'berlin', 'amsterdam', 'rome', 'madrid', 'frankfurt'].some((c) => combined.includes(c));
  const meRoute = ['dubai', 'doha', 'abu dhabi'].some((c) => combined.includes(c));
  const asiaRoute = ['singapore', 'tokyo', 'bangkok', 'hong kong', 'seoul', 'kuala lumpur'].some((c) => combined.includes(c));

  let pool = [];

  if (isIndiaRoute) pool.push(...airlines.filter((a) => ['AI', '6E', 'UK', 'SG'].includes(a.code)));
  if (isUSRoute) pool.push(...airlines.filter((a) => ['DL', 'UA', 'AA'].includes(a.code)));
  if (euroRoute) pool.push(...airlines.filter((a) => ['BA', 'AF', 'LH', 'KL'].includes(a.code)));
  if (meRoute) pool.push(...airlines.filter((a) => ['EK', 'QR', 'EY'].includes(a.code)));
  if (asiaRoute) pool.push(...airlines.filter((a) => ['SQ', 'TG', 'CX', 'JL'].includes(a.code)));

  // Always add some international airlines for variety
  const internationalPool = airlines.filter((a) => ['EK', 'QR', 'SQ', 'BA', 'LH', 'TK'].includes(a.code));
  pool.push(...internationalPool);

  // Remove duplicates
  const uniquePool = [...new Map(pool.map((a) => [a.code, a])).values()];

  // Shuffle and pick 4-7 airlines
  const shuffled = uniquePool.sort(() => rng() - 0.5);
  const count = Math.min(shuffled.length, 4 + Math.floor(rng() * 4));
  return shuffled.slice(0, count);
}

// Stop cities based on route
function getStopCity(from, to, rng) {
  const stops = ['Dubai', 'Singapore', 'Delhi', 'Mumbai', 'Istanbul', 'Doha', 'Frankfurt', 'London', 'Bangkok', 'Hong Kong', 'Kuala Lumpur', 'Abu Dhabi', 'Chicago', 'Denver', 'Atlanta'];
  const filtered = stops.filter((s) => !from.toLowerCase().includes(s.toLowerCase()) && !to.toLowerCase().includes(s.toLowerCase()));
  return filtered[Math.floor(rng() * filtered.length)] || 'Transit';
}

/**
 * Generate flights for any from/to city combination.
 * Uses seeded random so the same route always produces the same flights.
 * IDs start from a high number (10000+) to avoid conflicts with static data.
 */
export function generateFlightsForRoute(fromCity, toCity) {
  if (!fromCity || !toCity) return [];

  const fromFormatted = formatCity(fromCity);
  const toFormatted = formatCity(toCity);
  const fromCode = getAirportCode(fromCity);
  const toCode = getAirportCode(toCity);

  const routeKey = `${fromCity.toLowerCase().trim()}-${toCity.toLowerCase().trim()}`;
  const seed = hashString(routeKey);
  const rng = seededRandom(seed);

  const baseDuration = estimateBaseDuration(fromCity, toCity);
  const basePrice = estimateBasePrice(baseDuration);
  const routeAirlines = pickAirlinesForRoute(fromCity, toCity, rng);

  const flights = [];
  const flightCount = 5 + Math.floor(rng() * 4); // 5-8 flights

  // Departure times spread across the day
  const departureTimes = [];
  for (let i = 0; i < flightCount; i++) {
    const hour = Math.floor(rng() * 20) + 4; // 4 AM to midnight
    const minute = Math.floor(rng() * 4) * 15; // 0, 15, 30, 45
    departureTimes.push({ hour, minute });
  }
  departureTimes.sort((a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute));

  for (let i = 0; i < flightCount; i++) {
    const airline = routeAirlines[i % routeAirlines.length];
    const { hour: depH, minute: depM } = departureTimes[i];

    // Duration variation: -15% to +25%
    const durationVariation = 1 + (rng() * 0.4 - 0.15);
    let duration = Math.round(baseDuration * durationVariation);

    // Determine stops
    let stops = 'Non-stop';
    let stopCity = undefined;
    const stopRoll = rng();
    if (stopRoll > 0.7) {
      stops = '1 Stop';
      duration += 60 + Math.floor(rng() * 90); // Add layover time
      stopCity = getStopCity(fromCity, toCity, rng);
    } else if (stopRoll > 0.92 && baseDuration > 300) {
      stops = '2+ Stops';
      duration += 150 + Math.floor(rng() * 120);
      const city1 = getStopCity(fromCity, toCity, rng);
      let city2 = getStopCity(fromCity, toCity, rng);
      if (city2 === city1) city2 = 'Transit';
      stopCity = `${city1}, ${city2}`;
    }

    // Price variation: -30% to +40%
    const priceVariation = 1 + (rng() * 0.7 - 0.3);
    const price = Math.round(basePrice * priceVariation);

    // Arrival time
    const totalDepMinutes = depH * 60 + depM;
    const arrMinutes = (totalDepMinutes + duration) % 1440;
    const arrH = Math.floor(arrMinutes / 60);
    const arrM = arrMinutes % 60;

    const flight = {
      id: 10000 + seed % 90000 + i,
      airline: airline.name,
      airlineCode: airline.code,
      logo: airline.logo,
      from: `${fromFormatted} (${fromCode})`,
      to: `${toFormatted} (${toCode})`,
      departureTime: formatTime(depH, depM),
      arrivalTime: formatTime(arrH, arrM),
      duration: formatDuration(duration),
      stops,
      price: Math.max(price, 35), // Minimum $35
      cabin: 'Economy',
    };
    if (stopCity) flight.stopCity = stopCity;

    flights.push(flight);
  }

  return flights;
}
