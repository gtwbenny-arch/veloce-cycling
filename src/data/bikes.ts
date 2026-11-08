import { Bike } from '../types';

export const BIKES: Bike[] = [
  {
    id: 'strata-slr',
    name: 'VÉLOCE Strata SLR',
    subtitle: 'WorldTour Aero Carbon Road Machine',
    category: 'road',
    tagline: 'Engineered for relentless speed and breakaway solo power',
    basePrice: 8990,
    image: '/src/assets/images/bike_aero_road_carbon_1794147663157.jpg',
    weightKg: 6.85,
    colors: [
      { name: 'Obsidian Matte', hex: '#171717', accentHex: '#3b82f6' },
      { name: 'Alpine Pearl', hex: '#f8fafc', accentHex: '#0f172a' },
      { name: 'Monaco Azure', hex: '#1e3a8a', accentHex: '#60a5fa' },
      { name: 'British Racing Green', hex: '#064e3b', accentHex: '#34d399' }
    ],
    overview: 'Developed in wind-tunnels with professional continental teams, the Strata SLR is an uncompromising aero road racer. Featuring our High-Modulus Toray T1100 1K carbon lay-up, fully internal cable integration, and kammtail tube profiles, it saves 18.4 Watts at 45 km/h over traditional round tubes while preserving sub-7kg climbing poise.',
    specs: {
      frame: 'VÉLOCE Ultra-HM Carbon T1100 1K, 12x142mm thru-axle, Flat Mount disc',
      fork: 'Strata Integrated Full Carbon, tapered 1-1/8" to 1-1/2"',
      groupset: 'Shimano Dura-Ace Di2 R9270 12-Speed Electronic (52/36T, 11-30T)',
      wheelset: 'VÉLOCE Aero 50 Carbon Tubeless-Ready, DT Swiss 180 Ceramic bearings',
      weightKg: 6.85,
      tyreClearance: '32mm measured width',
      brakes: 'Shimano Dura-Ace hydraulic disc, RT-CL900 rotors (160mm front / 140mm rear)',
      cockpit: 'VÉLOCE Monocoque Integrated Aero Carbon Bar & Stem (-8° drop)'
    },
    geometry: [
      { size: '49 (XS)', riderHeightRange: '160 - 168 cm', stackMm: 512, reachMm: 375, topTubeMm: 520, headAngleDeg: 71.5, seatAngleDeg: 74.5 },
      { size: '52 (S)', riderHeightRange: '167 - 174 cm', stackMm: 530, reachMm: 382, topTubeMm: 535, headAngleDeg: 72.0, seatAngleDeg: 74.0 },
      { size: '54 (M)', riderHeightRange: '173 - 181 cm', stackMm: 548, reachMm: 388, topTubeMm: 550, headAngleDeg: 72.8, seatAngleDeg: 73.5 },
      { size: '56 (L)', riderHeightRange: '180 - 188 cm', stackMm: 566, reachMm: 395, topTubeMm: 565, headAngleDeg: 73.2, seatAngleDeg: 73.0 },
      { size: '58 (XL)', riderHeightRange: '187 - 196 cm', stackMm: 588, reachMm: 402, topTubeMm: 582, headAngleDeg: 73.5, seatAngleDeg: 72.5 }
    ],
    highlights: [
      '18.4 Watts aero saving at 45 km/h verified by wind tunnel CFD',
      'Ultra-light 760g unpainted frame (Size 54)',
      'CeramicSpeed bottom bracket and low-friction headset bearings',
      'Integrated hidden computer and light mount underneath cockpit'
    ],
    reviewsCount: 42,
    rating: 4.95,
    inStock: true,
    isNew: true
  },
  {
    id: 'terra-carbon',
    name: 'VÉLOCE Terra Carbon',
    subtitle: 'High-Velocity All-Terrain Gravel Racer',
    category: 'gravel',
    tagline: 'Speed meets untamed terrain with tuned compliance',
    basePrice: 6790,
    image: '/src/assets/images/bike_gravel_adventure_1794147663170.jpg',
    weightKg: 7.9,
    colors: [
      { name: 'Forest Racing Green', hex: '#14532d', accentHex: '#fbbf24' },
      { name: 'Desert Sand Tan', hex: '#d97706', accentHex: '#18181b' },
      { name: 'Slate Granite', hex: '#334155', accentHex: '#f8fafc' }
    ],
    overview: 'Built for gravel races like Unbound and Traka, the Terra Carbon combines pure road sprint geometry with wide 50mm tire clearance and rear seatstay compliance zones. The tuned carbon lay-up damps high-frequency washboard vibrations while maintaining razor-sharp pedal response.',
    specs: {
      frame: 'VÉLOCE Terra Carbon Gravel HM, internal downtube storage cargo bay',
      fork: 'Terra Carbon Gravel Fork with three-bolt triple cage mounts',
      groupset: 'SRAM Force XPLR AXS 1x12 Wireless (42T aero ring, 10-44T cassette)',
      wheelset: 'VÉLOCE All-Road Carbon 35mm, 25mm internal width',
      weightKg: 7.9,
      tyreClearance: '50mm (700c) or 2.1" (650b)',
      brakes: 'SRAM Force hydraulic disc, Centerline XR rotors (160mm/160mm)',
      cockpit: 'VÉLOCE Gravel Flare Carbon Bar (16° flare, 75mm reach)'
    },
    geometry: [
      { size: '49 (XS)', riderHeightRange: '160 - 168 cm', stackMm: 535, reachMm: 370, topTubeMm: 525, headAngleDeg: 70.0, seatAngleDeg: 74.0 },
      { size: '52 (S)', riderHeightRange: '167 - 174 cm', stackMm: 554, reachMm: 377, topTubeMm: 540, headAngleDeg: 70.5, seatAngleDeg: 73.5 },
      { size: '54 (M)', riderHeightRange: '173 - 181 cm', stackMm: 572, reachMm: 384, topTubeMm: 556, headAngleDeg: 71.0, seatAngleDeg: 73.0 },
      { size: '56 (L)', riderHeightRange: '180 - 188 cm', stackMm: 592, reachMm: 391, topTubeMm: 572, headAngleDeg: 71.5, seatAngleDeg: 73.0 },
      { size: '58 (XL)', riderHeightRange: '187 - 196 cm', stackMm: 614, reachMm: 398, topTubeMm: 588, headAngleDeg: 71.5, seatAngleDeg: 72.5 }
    ],
    highlights: [
      'Integrated internal downtube storage for spares and tools',
      'Progressive gravel geometry with 71° head angle for stable fast descents',
      'Supple compliant seatstays absorb 35% more gravel vibration',
      'Universal Derailleur Hanger (UDH) compatible for worldwide trail repairs'
    ],
    reviewsCount: 38,
    rating: 4.88,
    inStock: true
  },
  {
    id: 'chronos-aero',
    name: 'VÉLOCE Chronos TT',
    subtitle: 'Wind-Tunnel Proven Triathlon & Time Trial Weapon',
    category: 'tt',
    tagline: 'Zero compromises against the clock',
    basePrice: 10450,
    image: '/src/assets/images/bike_aero_road_carbon_1794147663157.jpg',
    weightKg: 8.2,
    colors: [
      { name: 'Stealth Carbon Gloss', hex: '#0f172a', accentHex: '#38bdf8' },
      { name: 'Solaris Crimson', hex: '#991b1b', accentHex: '#ffffff' }
    ],
    overview: 'The Chronos TT is engineered strictly for time trials and Ironman distance triathlon stages. Featuring integrated 800ml hydration bladders concealed within the headtube, custom carbon armrest extensions, and laminar airflow frame fairings that trick the wind.',
    specs: {
      frame: 'VÉLOCE Chronos Aero Tri Monocoque Carbon, integrated hydration & bento box',
      fork: 'Chronos Aero Blade Fork with shielded brake integration',
      groupset: 'Shimano Dura-Ace Di2 TT Dual-Control shifters (54/40T, 11-28T)',
      wheelset: 'VÉLOCE Disc Rear + 80mm Front Carbon Aero Wheelset',
      weightKg: 8.2,
      tyreClearance: '30mm',
      brakes: 'Integrated aerodynamic hydraulic disc brakes',
      cockpit: 'Chronos Modular Carbon Cockpit with infinite tilt & reach adjustment'
    },
    geometry: [
      { size: '52 (S)', riderHeightRange: '166 - 175 cm', stackMm: 495, reachMm: 405, topTubeMm: 520, headAngleDeg: 72.5, seatAngleDeg: 78.5 },
      { size: '54 (M)', riderHeightRange: '174 - 183 cm', stackMm: 515, reachMm: 420, topTubeMm: 540, headAngleDeg: 73.0, seatAngleDeg: 78.5 },
      { size: '56 (L)', riderHeightRange: '182 - 192 cm', stackMm: 535, reachMm: 435, topTubeMm: 560, headAngleDeg: 73.5, seatAngleDeg: 78.0 }
    ],
    highlights: [
      'In-frame aerodynamic 800ml hydration bladder with hands-free straw',
      'UCI legal geometry modules with interchangeable triathlon configuration',
      'CeramicSpeed OSPW oversized pulley cage included as standard',
      'Full carbon basebar with 0-25° fore-arm tilt micro-adjusters'
    ],
    reviewsCount: 19,
    rating: 4.97,
    inStock: true
  },
  {
    id: 'pulse-urban',
    name: 'VÉLOCE Pulse Urban',
    subtitle: 'Integrated Lightweight Carbon E-Commuter',
    category: 'electric',
    tagline: 'Effortless city transit with concealed motor assist',
    basePrice: 5250,
    image: '/src/assets/images/bike_gravel_adventure_1794147663170.jpg',
    weightKg: 11.8,
    colors: [
      { name: 'Concrete Grey', hex: '#64748b', accentHex: '#0ea5e9' },
      { name: 'Matte Obsidian', hex: '#18181b', accentHex: '#f59e0b' }
    ],
    overview: 'Combining pure aerodynamic road aesthetics with a featherweight 40Nm hub motor and 250Wh battery hidden inside the carbon downtube. At just 11.8kg total weight, it rides like a conventional premium carbon bike when unassisted and levels out steep city gradients at the press of a stealth cockpit button.',
    specs: {
      frame: 'VÉLOCE E-Urban Carbon Monocoque with fully enclosed internal battery',
      fork: 'Carbon fork with internal cable routing and integrated Supernova LED light',
      groupset: 'Shimano GRX 11-Speed Electronic with stealth motor sensor',
      wheelset: 'VÉLOCE Alloy 30mm with rear integrated Mahle X20 hub motor',
      weightKg: 11.8,
      tyreClearance: '40mm with fenders',
      brakes: 'Shimano hydraulic disc 160mm flat mount',
      cockpit: 'VÉLOCE Urban Integrated Carbon Flat Bar with embedded LED display'
    },
    geometry: [
      { size: '52 (S)', riderHeightRange: '165 - 175 cm', stackMm: 550, reachMm: 380, topTubeMm: 540, headAngleDeg: 71.0, seatAngleDeg: 73.5 },
      { size: '55 (M)', riderHeightRange: '174 - 184 cm', stackMm: 575, reachMm: 395, topTubeMm: 560, headAngleDeg: 71.5, seatAngleDeg: 73.0 },
      { size: '58 (L)', riderHeightRange: '183 - 194 cm', stackMm: 600, reachMm: 410, topTubeMm: 580, headAngleDeg: 72.0, seatAngleDeg: 72.5 }
    ],
    highlights: [
      'Sub-12kg total system weight including battery and motor',
      '100km range per charge with optional 175Wh range extender water bottle',
      'Integrated Supernova 235-lumen high-beam front headlight and rear seatpost LEDs',
      'Bluetooth ANT+ smart lock and ride telemetry tracking'
    ],
    reviewsCount: 27,
    rating: 4.81,
    inStock: true
  }
];
