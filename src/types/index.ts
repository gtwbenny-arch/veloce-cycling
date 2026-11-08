export type BikeCategory = 'all' | 'road' | 'gravel' | 'tt' | 'electric';

export interface BikeSpec {
  frame: string;
  fork: string;
  groupset: string;
  wheelset: string;
  weightKg: number;
  tyreClearance: string;
  brakes: string;
  cockpit: string;
}

export interface GeometryData {
  size: string;
  riderHeightRange: string;
  stackMm: number;
  reachMm: number;
  topTubeMm: number;
  headAngleDeg: number;
  seatAngleDeg: number;
}

export interface Bike {
  id: string;
  name: string;
  subtitle: string;
  category: 'road' | 'gravel' | 'tt' | 'electric';
  tagline: string;
  basePrice: number;
  image: string;
  weightKg: number;
  colors: {
    name: string;
    hex: string;
    accentHex: string;
  }[];
  overview: string;
  specs: BikeSpec;
  geometry: GeometryData[];
  highlights: string[];
  reviewsCount: number;
  rating: number;
  inStock: boolean;
  isNew?: boolean;
}

export interface GearItem {
  id: string;
  name: string;
  category: 'helmets' | 'apparel' | 'footwear' | 'accessories';
  price: number;
  image: string;
  badge?: string;
  description: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  specs: Record<string, string>;
}

export interface ElevationPoint {
  distanceKm: number;
  elevationM: number;
}

export interface CyclingRoute {
  id: string;
  name: string;
  location: string;
  country: string;
  distanceKm: number;
  elevationGainM: number;
  avgGradientPct: number;
  maxGradientPct: number;
  terrain: 'Asphalt' | 'Gravel & Paved' | 'Alpine Hairpins' | 'Coastal Road';
  difficulty: 'Moderate' | 'Challenging' | 'Hors Catégorie (HC)';
  estimatedTimeHours: {
    recreational: string; // ~200W
    trained: string;     // ~260W
    pro: string;         // ~340W
  };
  description: string;
  elevationProfile: ElevationPoint[];
  keyWaypoints: {
    km: number;
    name: string;
    elevationM: number;
    description: string;
  }[];
  gpxFilename: string;
  bestSeason: string;
  image: string;
}

export interface CustomBikeConfig {
  bikeId: string;
  bikeName: string;
  colorName: string;
  colorHex: string;
  frameSize: '49' | '52' | '54' | '56' | '58' | '61';
  groupset: 'shimano_dura_ace' | 'sram_red_etap' | 'shimano_ultegra' | 'sram_force';
  wheelset: 'aero_50' | 'climb_35' | 'deep_65' | 'gravel_wide';
  cockpitWidthMm: number;
  stemLengthMm: number;
  crankLengthMm: number;
  saddleType: '3d_honeycomb_carbon' | 'microtex_titanium' | 'comfort_gel';
  powerMeter: boolean;
  calculatedPrice: number;
  calculatedWeightKg: number;
  leadTimeWeeks: number;
}

export interface CartItem {
  id: string; // unique item cart identifier
  productId: string;
  name: string;
  category: string;
  variantDescription: string;
  price: number;
  image: string;
  quantity: number;
  isCustomBuild?: boolean;
  customDetails?: Partial<CustomBikeConfig>;
}

export interface OrderConfirmation {
  orderId: string;
  orderDate: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  estimatedDelivery: string;
  trackingNumber: string;
}
