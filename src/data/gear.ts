import { GearItem } from '../types';

export const GEAR_ITEMS: GearItem[] = [
  {
    id: 'aero-helmet-pro',
    name: 'VÉLOCE AeroForge Visor Helmet',
    category: 'helmets',
    price: 360,
    image: '/src/assets/images/gear_cycling_helmet_pro_1794147663580.jpg',
    badge: 'UCI Approved',
    description: 'Class-leading aerodynamic helmet featuring internal Venturi wind channels, magnetic smoke Zeiss visor, and integrated MIPS Air Node rotational protection. Tested at 50 km/h to save 9.2 Watts.',
    sizes: ['Small (51-55cm)', 'Medium (55-59cm)', 'Large (59-63cm)'],
    colors: ['Matte White / Carbon', 'Obsidian Black', 'Cobalt Blue'],
    rating: 4.93,
    reviewsCount: 84,
    inStock: true,
    specs: {
      'Weight': '245 grams (Medium)',
      'Safety': 'MIPS Air Node + CE EN1078',
      'Visor': 'Magnetic Carl Zeiss Cat 3 UV400',
      'Retention': 'Boa Li2 Micro-Adjustment Dial'
    }
  },
  {
    id: 'pro-aero-jersey',
    name: 'AeroLine Pro Race Jersey',
    category: 'apparel',
    price: 195,
    image: '/src/assets/images/hero_cyclist_road_1794147662601.jpg',
    badge: 'Pro Fit',
    description: 'Ultra-close second-skin race cut crafted from Swiss textured dimpled fabric across shoulders and sleeves. Rapid moisture evacuation and thermal regulation for high-cadence efforts above 25°C.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Obsidian Black', 'Alpine White', 'Racing Green'],
    rating: 4.88,
    reviewsCount: 62,
    inStock: true,
    specs: {
      'Fabric': '82% Polyester, 18% Elastane Textured Aero-Mesh',
      'UPF Rating': '50+ Sun Protection',
      'Pockets': '3 Rear reinforced pockets + zipped waterproof key compartment',
      'Zipper': 'Full-length YKK Vislon with protective garage'
    }
  },
  {
    id: 'cargo-bib-shorts',
    name: 'Endurance Carbon Bib Shorts',
    category: 'apparel',
    price: 240,
    image: '/src/assets/images/hero_cyclist_road_1794147662601.jpg',
    badge: 'Best Seller',
    description: 'Featuring the multi-density Elastic Interface Pro Chamois engineered for 7+ hour rides. Compressive woven Lycra with raw-cut silicone leg grippers that never pinch or slip.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Midnight Black', 'Deep Navy'],
    rating: 4.96,
    reviewsCount: 114,
    inStock: true,
    specs: {
      'Chamois': 'Dual-density 120kg/m³ high-rebound perineal channel pad',
      'Straps': 'Seamless ultrasonic-welded laser-cut elastic suspenders',
      'Compression': 'Graduated 22-26 mmHg venous circulation boost',
      'Reflectivity': '360° micro-bead reflective ankle piping'
    }
  },
  {
    id: 'carbon-pro-shoes',
    name: 'Strata Monocoque Carbon Road Shoes',
    category: 'footwear',
    price: 420,
    image: '/src/assets/images/gear_cycling_helmet_pro_1794147663580.jpg',
    badge: 'Stiffness 15/15',
    description: 'Unidirectional Toray carbon sole with zero flex under maximum 1,500 Watt sprint outputs. Dual directional Boa Li2 dials for millimeter-precise instep and forefoot volume tuning.',
    sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45', 'EU 46'],
    colors: ['Matte White', 'Gloss Stealth Black'],
    rating: 4.91,
    reviewsCount: 47,
    inStock: true,
    specs: {
      'Sole': '100% UD Carbon with integrated sole cooling airflow ports',
      'Closure': 'Dual Aluminum Boa Li2 dials',
      'Upper': 'Laser-perforated microfiber with non-stretch TPU cage',
      'Weight': '218g per shoe (Size 42)'
    }
  },
  {
    id: 'aero-cockpit-mount',
    name: 'VÉLOCE Integrated GPS Carbon Mount',
    category: 'accessories',
    price: 75,
    image: '/src/assets/images/bike_aero_road_carbon_1794147663157.jpg',
    description: 'Forged carbon out-front computer mount compatible with Garmin, Wahoo, and Hammerhead. Includes detachable underside GoPro / headlight bracket.',
    sizes: ['One Size'],
    colors: ['Matte UD Carbon'],
    rating: 4.85,
    reviewsCount: 39,
    inStock: true,
    specs: {
      'Weight': '32 grams',
      'Compatibility': 'Garmin Edge, Wahoo Elemnt, Hammerhead Karoo',
      'Hardware': 'Titanium Torx T25 mounting bolts included'
    }
  },
  {
    id: 'carbon-bidon-cage',
    name: 'AeroCage 18g Ultra-Light Pair',
    category: 'accessories',
    price: 90,
    image: '/src/assets/images/bike_aero_road_carbon_1794147663157.jpg',
    description: 'Pair of featherweight 18g carbon bottle cages with tenacious retention arms that securely grip standard 500ml and 750ml bottles over rough cobblestones and gravel washboard.',
    sizes: ['Pair (2 Cages)'],
    colors: ['Matte Carbon 3K', 'Gloss Carbon'],
    rating: 4.9,
    reviewsCount: 56,
    inStock: true,
    specs: {
      'Weight': '18g each (36g pair)',
      'Material': 'Toray T700 continuous carbon filament',
      'Hardware': '4x Lightweight aluminum black bolts'
    }
  }
];
