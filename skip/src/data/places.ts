// Mock destination catalog. Every place the designs show lives here so any
// row, card or search result can open the same detail → confirm → skip flow.

export type Tag =
  | 'nature' | 'city' | 'adventure' | 'relax' | 'hidden' | 'quiet'
  | 'sunset' | 'landmark' | 'mountain' | 'romantic' | 'amalfi' | 'swiss';

export type TileIcon = 'building' | 'image' | 'umbrella';

export type Nearby = { name: string; kind: string; walk: string; image: string };

export type Place = {
  id: string;
  name: string;
  /** City/region line shown next to the pin on detail and cards. */
  location: string;
  tagline: string;
  /** Landmark used in the "pin · weather · local time" meta line. */
  landmark: string;
  sky?: string;
  tempF: number;
  tz: string;
  lat: number;
  lon: number;
  image?: string;
  gallery?: string[];
  arrivalImage?: string;
  icon: TileIcon;
  tags: Tag[];
  rating: number;
  reviews: number;
  avgTime: string;
  address: string;
  arrivalPoint: string;
  description: string;
  nearby?: Nearby[];
  arrivalPicks?: Nearby[];
};

const img = (name: string) => `/a/${name}.jpg`;

const pragueCastle: Nearby = { name: 'Prague Castle', kind: 'Historic landmark', walk: '15 min walk', image: img('prague-castle') };
const stVitus: Nearby = { name: 'St. Vitus Cathedral', kind: 'Cathedral', walk: '8 min walk', image: img('st-vitus') };
const oldTown: Nearby = { name: 'Old Town Square', kind: 'Square', walk: '3 min walk', image: img('old-town') };
const avoidCafe: Nearby = { name: 'A(void) Cafe', kind: 'Bar', walk: '8 min walk', image: img('cafe') };

export const HOME = { name: 'Boston', lat: 42.3601, lon: -71.0589, tz: 'America/New_York' };

export const PLACES: Place[] = [
  {
    id: 'charles-bridge',
    name: 'Charles Bridge',
    location: 'Prague, Czech Republic',
    tagline: 'Gothic, romantic, storied, and atmospheric.',
    landmark: 'Old Town Bridge Tower',
    tempF: 60,
    tz: 'Europe/Prague',
    lat: 50.0865,
    lon: 14.4114,
    image: img('charles'),
    gallery: [img('charles'), img('prague-castle'), img('old-town'), img('st-vitus'), img('prague')],
    arrivalImage: img('prague'),
    icon: 'building',
    tags: ['city', 'romantic', 'landmark'],
    rating: 4.95,
    reviews: 85,
    avgTime: '3 hours',
    address: 'Karlův most, 110 00 Praha 1, Czechia',
    arrivalPoint: 'Eastern Entrance, Charles Bridge',
    description:
      'Prague is a city where centuries of history meet vibrant modern culture. Stunning Gothic architecture, winding cobblestone streets, and charming riverside views. Wander across the iconic Charles Bridge or discover hidden courtyards and lively cafés. At dawn the bridge is almost empty — the best time to see the thirty baroque statues without the crowds.',
    nearby: [pragueCastle, stVitus, oldTown, avoidCafe],
    arrivalPicks: [pragueCastle, avoidCafe, oldTown],
  },
  {
    id: 'rio',
    name: 'Rio de Janeiro, Brazil',
    location: 'Rio de Janeiro, Brazil',
    tagline: 'Lively, scenic, festive, cultural, and tropical.',
    landmark: 'Christ the Redeemer',
    tempF: 83,
    tz: 'America/Sao_Paulo',
    lat: -22.9519,
    lon: -43.2105,
    image: img('rio'),
    icon: 'umbrella',
    tags: ['city', 'sunset', 'adventure', 'landmark'],
    rating: 4.88,
    reviews: 212,
    avgTime: '2 hours',
    address: 'Parque Nacional da Tijuca, Alto da Boa Vista, Rio de Janeiro',
    arrivalPoint: 'Corcovado summit terrace',
    description:
      'Arrive on the Corcovado summit, 700 meters above the city, with Sugarloaf, Copacabana and Guanabara Bay laid out below. Come back down for samba in Lapa and a late caipirinha on Ipanema.',
  },
  {
    id: 'shakespeare-garden',
    name: 'Shakespeare Garden',
    location: 'San Francisco, CA, USA',
    tagline: 'Quiet, floral, literary, and tucked away.',
    landmark: 'Golden Gate Park',
    sky: 'Foggy',
    tempF: 61,
    tz: 'America/Los_Angeles',
    lat: 37.77,
    lon: -122.4669,
    image: img('shakespeare'),
    icon: 'image',
    tags: ['nature', 'quiet', 'relax', 'hidden'],
    rating: 4.71,
    reviews: 64,
    avgTime: '45 minutes',
    address: '335 Martin Luther King Jr Dr, San Francisco, CA',
    arrivalPoint: 'Sundial path, east gate',
    description:
      'A walled garden in Golden Gate Park planted only with flowers named in Shakespeare’s plays. Brick paths, benches and almost no one around on a weekday morning.',
  },
  {
    id: 'orta',
    name: 'Orta San Giulio Historic Center',
    location: 'Orta San Giulio, Italy',
    tagline: 'Peaceful, lakeside, medieval, and unhurried.',
    landmark: 'Isola San Giulio',
    tempF: 66,
    tz: 'Europe/Rome',
    lat: 45.7988,
    lon: 8.4065,
    image: img('orta'),
    icon: 'image',
    tags: ['nature', 'quiet', 'romantic', 'hidden', 'relax'],
    rating: 4.9,
    reviews: 47,
    avgTime: '4 hours',
    address: 'Piazza Motta, 28016 Orta San Giulio NO, Italy',
    arrivalPoint: 'Piazza Motta waterfront',
    description:
      'A car-free village on Lake Orta with frescoed façades and a tiny island monastery a five-minute boat ride away. Slower and quieter than Como, ten minutes from it.',
  },
  {
    id: 'phipps',
    name: 'Phipps Conservatory and Botanical Gardens',
    location: 'Pittsburgh, PA, USA',
    tagline: 'Lush, glassy, botanical, and calm.',
    landmark: 'Palm Court',
    tempF: 72,
    tz: 'America/New_York',
    lat: 40.439,
    lon: -79.9474,
    image: img('phipps'),
    icon: 'image',
    tags: ['nature', 'quiet', 'relax'],
    rating: 4.82,
    reviews: 131,
    avgTime: '2 hours',
    address: '1 Schenley Park, Pittsburgh, PA 15213',
    arrivalPoint: 'Welcome Center atrium',
    description:
      'A Victorian glasshouse with fourteen rooms of orchids, desert succulents and a tropical forest. Warm and humid all year, even in a Pittsburgh January.',
  },
  {
    id: 'st-louis',
    name: 'St. Louis, MO, USA',
    location: 'St. Louis, MO, USA',
    tagline: 'Historic, riverfront, affordable, friendly, and distinctive.',
    landmark: 'Gateway Arch National Park',
    sky: 'Sunny',
    tempF: 76,
    tz: 'America/Chicago',
    lat: 38.6247,
    lon: -90.1848,
    image: img('stlouis'),
    icon: 'building',
    tags: ['city', 'landmark'],
    rating: 4.62,
    reviews: 98,
    avgTime: '3 hours',
    address: '11 N 4th St, St. Louis, MO 63102',
    arrivalPoint: 'Arch grounds, north leg',
    description:
      'Ride the tram to the top of the 630-foot Gateway Arch, then walk the Mississippi riverfront to Laclede’s Landing for toasted ravioli and live blues.',
  },
  {
    id: 'sintra',
    name: 'Sintra, Portugal',
    location: 'Sintra, Portugal',
    tagline: 'Romantic, magical, fairy-tale-like, and mystical.',
    landmark: 'Quinta da Regaleira',
    sky: 'Cloudy',
    tempF: 52,
    tz: 'Europe/Lisbon',
    lat: 38.7964,
    lon: -9.3962,
    image: img('sintra'),
    icon: 'image',
    tags: ['romantic', 'hidden', 'nature'],
    rating: 4.93,
    reviews: 176,
    avgTime: '5 hours',
    address: 'R. Barbosa du Bocage 5, 2710-567 Sintra, Portugal',
    arrivalPoint: 'Quinta da Regaleira main gate',
    description:
      'Misty hills full of palaces, mossy gardens and the spiral Initiation Well. Go early — by noon the tour buses from Lisbon have arrived.',
  },
  {
    id: 'cairo',
    name: 'Cairo, Egypt',
    location: 'Cairo, Egypt',
    tagline: 'Ancient, bustling, mysterious, and vibrant',
    landmark: 'Giza Pyramid Complex',
    tempF: 89,
    tz: 'Africa/Cairo',
    lat: 29.9792,
    lon: 31.1342,
    image: img('cairo'),
    icon: 'building',
    tags: ['landmark', 'adventure', 'city', 'sunset'],
    rating: 4.8,
    reviews: 304,
    avgTime: '4 hours',
    address: 'Al Haram, Nazlet El-Semman, Giza Governorate, Egypt',
    arrivalPoint: 'Panorama Point, Giza Plateau',
    description:
      'Stand in front of the last surviving Wonder of the Ancient World, then cross the Nile for Khan el-Khalili’s spice stalls and mint tea at El Fishawy.',
  },
  {
    id: 'tokyo',
    name: 'Tokyo, Japan',
    location: 'Tokyo, Japan',
    tagline: 'Vibrant, bustling, innovative, historical, and energetic',
    landmark: 'Shinjuku Gyoen National Garden',
    tempF: 72,
    tz: 'Asia/Tokyo',
    lat: 35.6852,
    lon: 139.71,
    image: img('tokyo'),
    icon: 'building',
    tags: ['city', 'landmark'],
    rating: 4.91,
    reviews: 388,
    avgTime: '6 hours',
    address: '11 Naitomachi, Shinjuku City, Tokyo 160-0014, Japan',
    arrivalPoint: 'Shinjuku Gate',
    description:
      'Start in the calm of Shinjuku Gyoen, then step out into the neon of Shinjuku: ramen counters, record shops and the view from the Metropolitan Government Building.',
  },
  {
    id: 'berlin',
    name: 'Berlin, Germany',
    location: 'Berlin, Germany',
    tagline: 'Artistic, eclectic, historical, modern, and resilient',
    landmark: 'Brandenburg Gate',
    tempF: 60,
    tz: 'Europe/Berlin',
    lat: 52.5163,
    lon: 13.3777,
    icon: 'image',
    tags: ['city', 'landmark'],
    rating: 4.77,
    reviews: 156,
    avgTime: '4 hours',
    address: 'Pariser Platz, 10117 Berlin, Germany',
    arrivalPoint: 'Pariser Platz',
    description:
      'Walk through the Brandenburg Gate, follow the line of the old Wall to the East Side Gallery, and end the night in a Kreuzberg courtyard bar.',
  },
  {
    id: 'cape-town',
    name: 'Cape Town, South Africa',
    location: 'Cape Town, South Africa',
    tagline: 'Scenic, multicultural, adventurous, coastal, and vibrant',
    landmark: 'Table Mountain National Park',
    tempF: 68,
    tz: 'Africa/Johannesburg',
    lat: -33.9628,
    lon: 18.4098,
    icon: 'umbrella',
    tags: ['nature', 'adventure', 'sunset', 'mountain'],
    rating: 4.89,
    reviews: 142,
    avgTime: '5 hours',
    address: 'Tafelberg Rd, Table Mountain, Cape Town, 8001',
    arrivalPoint: 'Upper Cableway Station',
    description:
      'Arrive on the flat top of Table Mountain with the Atlantic on one side and the city bowl on the other. Stay for sunset, then head to Camps Bay for dinner.',
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles, CA, USA',
    location: 'Los Angeles, CA, USA',
    tagline: 'Sprawling, diverse, sunny, paradoxical, and ambitious',
    landmark: 'Griffith Observatory',
    tempF: 76,
    tz: 'America/Los_Angeles',
    lat: 34.1184,
    lon: -118.3004,
    icon: 'building',
    tags: ['city', 'sunset', 'landmark'],
    rating: 4.58,
    reviews: 221,
    avgTime: '3 hours',
    address: '2800 E Observatory Rd, Los Angeles, CA 90027',
    arrivalPoint: 'Observatory front lawn',
    description:
      'The best free view in LA: the Hollywood sign, downtown and the Pacific on a clear day. Skip the 45-minute parking hunt entirely.',
  },
  {
    id: 'patagonia',
    name: 'Patagonia, Argentina',
    location: 'Santa Cruz, Argentina',
    tagline: 'Rugged, windswept, dramatic, wild.',
    landmark: 'Perito Moreno Glacier',
    sky: 'Windy',
    tempF: 48,
    tz: 'America/Argentina/Rio_Gallegos',
    lat: -50.4967,
    lon: -73.1377,
    icon: 'image',
    tags: ['nature', 'adventure', 'mountain', 'hidden'],
    rating: 4.97,
    reviews: 89,
    avgTime: '3 hours',
    address: 'Parque Nacional Los Glaciares, Santa Cruz, Argentina',
    arrivalPoint: 'Upper balcony walkway',
    description:
      'A wall of blue ice 60 meters tall that groans and calves into Lago Argentino every few minutes. Bring a jacket — it is colder than the temperature says.',
  },
  {
    id: 'balearic',
    name: 'Balearic Islands, Spain',
    location: 'Mallorca, Spain',
    tagline: 'Sun-drenched, diverse, historic, and coastal.',
    landmark: 'Caló des Moro',
    sky: 'Sunny',
    tempF: 79,
    tz: 'Europe/Madrid',
    lat: 39.3092,
    lon: 3.2486,
    icon: 'umbrella',
    tags: ['relax', 'sunset', 'romantic', 'nature'],
    rating: 4.84,
    reviews: 118,
    avgTime: '4 hours',
    address: 'Caló des Moro, 07691 Santanyí, Illes Balears, Spain',
    arrivalPoint: 'Cliff path above the cove',
    description:
      'A turquoise cove between pine-covered cliffs on Mallorca’s southeast coast. Arrive before 9am and you might have it to yourself.',
  },
  {
    id: 'positano',
    name: 'Positano, Italy',
    location: 'Amalfi Coast, Italy',
    tagline: 'Pastel, cliffside, glamorous, and sunlit.',
    landmark: 'Spiaggia Grande',
    sky: 'Sunny',
    tempF: 78,
    tz: 'Europe/Rome',
    lat: 40.6281,
    lon: 14.485,
    icon: 'umbrella',
    tags: ['romantic', 'sunset', 'amalfi', 'relax'],
    rating: 4.9,
    reviews: 203,
    avgTime: '5 hours',
    address: 'Via Positanesi d’America, 84017 Positano SA, Italy',
    arrivalPoint: 'Spiaggia Grande promenade',
    description:
      'Pastel houses stacked up a cliff above a pebble beach. Lemon granita, a boat to Fornillo, and dinner on a terrace as the town lights up.',
  },
  {
    id: 'lauterbrunnen',
    name: 'Lauterbrunnen, Switzerland',
    location: 'Bernese Oberland, Switzerland',
    tagline: 'Alpine, quiet, cascading, and storybook.',
    landmark: 'Staubbach Falls',
    tempF: 55,
    tz: 'Europe/Zurich',
    lat: 46.5935,
    lon: 7.9091,
    icon: 'image',
    tags: ['mountain', 'swiss', 'nature', 'quiet'],
    rating: 4.96,
    reviews: 167,
    avgTime: '4 hours',
    address: '3822 Lauterbrunnen, Switzerland',
    arrivalPoint: 'Staubbach Falls viewpoint',
    description:
      'A village at the bottom of a sheer-walled valley with 72 waterfalls. Take the cogwheel train up to Wengen for views of the Jungfrau.',
  },
];

export const byId = (id: string) => PLACES.find((p) => p.id === id);

export const SUGGESTIONS: { label: string; tag: Tag }[][] = [
  [
    { label: 'Somewhere with a beautiful sunset', tag: 'sunset' },
    { label: 'Visit a famous landmark', tag: 'landmark' },
    { label: 'Mountain views', tag: 'mountain' },
  ],
  [
    { label: 'Somewhere romantic', tag: 'romantic' },
    { label: 'Somewhere along the Amalfi Coast', tag: 'amalfi' },
    { label: 'Village in the Swiss mountains', tag: 'swiss' },
  ],
];

export const FILTERS: { id: 'all' | Tag; label: string; icon: string }[] = [
  { id: 'all', label: 'For you', icon: 'chip-stars' },
  { id: 'nature', label: 'Nature', icon: 'chip-image' },
  { id: 'city', label: 'City', icon: 'chip-building' },
  { id: 'adventure', label: 'Adventure', icon: 'chip-luggage' },
  { id: 'relax', label: 'Relax', icon: 'chip-umbrella' },
  { id: 'hidden', label: 'Hidden gems', icon: 'chip-diamond' },
];

export const QUIET_IDS = ['shakespeare-garden', 'orta', 'phipps'];
export const NEAR_IDS = ['st-louis', 'sintra'];
export const EXPLORE_IDS = ['cairo', 'rio', 'tokyo'];
export const TRENDING_IDS = ['los-angeles', 'patagonia', 'balearic'];
