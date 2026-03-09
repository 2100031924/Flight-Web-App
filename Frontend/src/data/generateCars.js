const carImages = [
  'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
  'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
  'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80',
  'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
  'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
  'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
];

const carModels = [
  { name: 'Toyota Camry', category: 'Sedan', seats: 5, fuel: 'Gasoline', transmission: 'Automatic' },
  { name: 'Honda Civic', category: 'Sedan', seats: 5, fuel: 'Gasoline', transmission: 'Automatic' },
  { name: 'Hyundai Creta', category: 'SUV', seats: 5, fuel: 'Diesel', transmission: 'Automatic' },
  { name: 'Kia Seltos', category: 'SUV', seats: 5, fuel: 'Petrol', transmission: 'Automatic' },
  { name: 'Toyota Fortuner', category: 'SUV', seats: 7, fuel: 'Diesel', transmission: 'Automatic' },
  { name: 'Maruti Suzuki Swift', category: 'Hatchback', seats: 5, fuel: 'Petrol', transmission: 'Manual' },
  { name: 'Volkswagen Polo', category: 'Hatchback', seats: 5, fuel: 'Petrol', transmission: 'Manual' },
  { name: 'BMW 3 Series', category: 'Luxury', seats: 5, fuel: 'Petrol', transmission: 'Automatic' },
  { name: 'Mercedes-Benz C-Class', category: 'Luxury', seats: 5, fuel: 'Petrol', transmission: 'Automatic' },
  { name: 'Audi A4', category: 'Luxury', seats: 5, fuel: 'Petrol', transmission: 'Automatic' },
  { name: 'Tesla Model 3', category: 'Electric', seats: 5, fuel: 'Electric', transmission: 'Automatic' },
  { name: 'Tata Nexon EV', category: 'Electric', seats: 5, fuel: 'Electric', transmission: 'Automatic' },
  { name: 'Toyota Innova', category: 'MPV', seats: 7, fuel: 'Diesel', transmission: 'Manual' },
  { name: 'Ford EcoSport', category: 'Compact SUV', seats: 5, fuel: 'Petrol', transmission: 'Automatic' },
  { name: 'Nissan Kicks', category: 'SUV', seats: 5, fuel: 'Petrol', transmission: 'Automatic' },
  { name: 'Jeep Compass', category: 'SUV', seats: 5, fuel: 'Diesel', transmission: 'Automatic' },
  { name: 'Range Rover Evoque', category: 'Luxury SUV', seats: 5, fuel: 'Diesel', transmission: 'Automatic' },
  { name: 'Mahindra Thar', category: 'Off-Road', seats: 4, fuel: 'Diesel', transmission: 'Manual' },
];

const providers = ['Hertz', 'Avis', 'Enterprise', 'Budget', 'Europcar', 'Sixt', 'Zoomcar', 'Revv', 'Myles', 'National'];

const tags = ['Popular', 'Premium', 'Best Value', 'Adventure', 'Luxury', 'Eco-Friendly', 'Budget', 'Family Pick', null, null];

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
 * Generate cars for any pickup location.
 * Uses seeded random so the same location always produces the same cars.
 */
export function generateCarsForLocation(location) {
  if (!location || !location.trim()) return [];

  const city = formatCity(location);
  const seed = hashString(location.toLowerCase().trim());
  const rng = seededRandom(seed);

  const carCount = 5 + Math.floor(rng() * 4); // 5-8 cars
  const cars = [];

  // Shuffle car models using seed
  const shuffled = [...carModels].sort(() => rng() - 0.5);

  for (let i = 0; i < carCount; i++) {
    const model = shuffled[i % shuffled.length];
    const provider = providers[Math.floor(rng() * providers.length)];
    const tag = tags[Math.floor(rng() * tags.length)];
    const image = carImages[Math.floor(rng() * carImages.length)];
    const rating = Math.round((3.9 + rng() * 1.0) * 10) / 10;

    // Price varies by category
    let basePrice;
    switch (model.category) {
      case 'Luxury': case 'Luxury SUV': basePrice = 80 + Math.floor(rng() * 80); break;
      case 'SUV': case 'Off-Road': basePrice = 40 + Math.floor(rng() * 50); break;
      case 'Sports': case 'Supercar': basePrice = 100 + Math.floor(rng() * 150); break;
      case 'Electric': basePrice = 35 + Math.floor(rng() * 60); break;
      case 'MPV': basePrice = 35 + Math.floor(rng() * 35); break;
      default: basePrice = 20 + Math.floor(rng() * 40); break;
    }

    cars.push({
      id: 60000 + seed % 30000 + i,
      name: model.name,
      category: model.category,
      location: city,
      image,
      seats: model.seats,
      transmission: model.transmission,
      fuel: model.fuel,
      price: basePrice,
      rating: Math.min(rating, 4.9),
      provider,
      tag,
    });
  }

  return cars;
}
