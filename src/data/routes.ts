import { CyclingRoute } from '../types';

export const ROUTES: CyclingRoute[] = [
  {
    id: 'stelvio-pass',
    name: 'Passo dello Stelvio (Prato Ascent)',
    location: 'South Tyrol & Lombardy',
    country: 'Italy',
    distanceKm: 24.3,
    elevationGainM: 1848,
    avgGradientPct: 7.4,
    maxGradientPct: 14.0,
    terrain: 'Alpine Hairpins',
    difficulty: 'Hors Catégorie (HC)',
    estimatedTimeHours: {
      recreational: '2h 45m',
      trained: '2h 05m',
      pro: '1h 22m'
    },
    description: 'The definitive cathedral of mountain cycling. 48 numbered hairpin bends snaking up to 2,757 meters above sea level under the towering Ortler glacier. Thin air, snowbanks in summer, and iconic Giro d’Italia lore.',
    bestSeason: 'June to Late September',
    image: '/src/assets/images/hero_cyclist_road_1794147662601.jpg',
    gpxFilename: 'veloce_stelvio_pass_prato.gpx',
    elevationProfile: [
      { distanceKm: 0, elevationM: 915 },
      { distanceKm: 3.5, elevationM: 1080 },
      { distanceKm: 7.0, elevationM: 1290 },
      { distanceKm: 11.0, elevationM: 1560 },
      { distanceKm: 14.5, elevationM: 1850 },
      { distanceKm: 18.0, elevationM: 2180 },
      { distanceKm: 21.5, elevationM: 2520 },
      { distanceKm: 24.3, elevationM: 2758 }
    ],
    keyWaypoints: [
      { km: 0.0, name: 'Prato allo Stelvio Base', elevationM: 915, description: 'Neutral roll-out through pine orchards' },
      { km: 9.8, name: 'Trafoi Hairpin Entry', elevationM: 1540, description: 'Hairpin #48 begins the steep ramp upwards' },
      { km: 17.5, name: 'Franzenshöhe Refuge', elevationM: 2188, description: 'Viewpoint of the stacked upper switchback wall' },
      { km: 24.3, name: 'Cima Coppi Summit Pass', elevationM: 2758, description: 'Highest paved finish in the Eastern Alps' }
    ]
  },
  {
    id: 'mont-ventoux',
    name: 'Mont Ventoux (Bédoin Classic)',
    location: 'Provence-Alpes-Côte d’Azur',
    country: 'France',
    distanceKm: 21.4,
    elevationGainM: 1589,
    avgGradientPct: 7.5,
    maxGradientPct: 12.0,
    terrain: 'Asphalt',
    difficulty: 'Hors Catégorie (HC)',
    estimatedTimeHours: {
      recreational: '2h 20m',
      trained: '1h 45m',
      pro: '1h 05m'
    },
    description: 'The Giant of Provence. Begins in fragrant olive groves and vineyards, dives into a relentless 9% furnace through the forest of Saint-Estève, and emerges onto the lunar limestone summit blasted by Mistral gale winds.',
    bestSeason: 'May to October',
    image: '/src/assets/images/cycling_group_peloton_1794147664237.jpg',
    gpxFilename: 'veloce_mont_ventoux_bedoin.gpx',
    elevationProfile: [
      { distanceKm: 0, elevationM: 300 },
      { distanceKm: 5.5, elevationM: 540 },
      { distanceKm: 9.5, elevationM: 920 },
      { distanceKm: 13.0, elevationM: 1240 },
      { distanceKm: 15.5, elevationM: 1440 },
      { distanceKm: 18.5, elevationM: 1720 },
      { distanceKm: 21.4, elevationM: 1912 }
    ],
    keyWaypoints: [
      { km: 0.0, name: 'Bédoin Village Center', elevationM: 300, description: 'Traditional start line by the church fountains' },
      { km: 5.8, name: 'Saint-Estève Hairpin', elevationM: 540, description: 'Gradient spikes permanently to 9-10% in dense forest' },
      { km: 15.2, name: 'Chalet Reynard', elevationM: 1440, description: 'Exit the tree line into the stark white scree moonscape' },
      { km: 20.0, name: 'Tom Simpson Memorial', elevationM: 1820, description: 'Historic pilgrimage site for cyclists' },
      { km: 21.4, name: 'Ventoux Observatory Summit', elevationM: 1912, description: 'Red and white radio tower summit landmark' }
    ]
  },
  {
    id: 'cap-formentor',
    name: 'Cap de Formentor Coastal Highway',
    location: 'Mallorca, Balearic Islands',
    country: 'Spain',
    distanceKm: 39.8,
    elevationGainM: 1050,
    avgGradientPct: 5.1,
    maxGradientPct: 10.5,
    terrain: 'Coastal Road',
    difficulty: 'Challenging',
    estimatedTimeHours: {
      recreational: '2h 00m',
      trained: '1h 30m',
      pro: '1h 08m'
    },
    description: 'The crown jewel of Balearic riding. Hugging sheer jagged limestone cliffs plunging hundreds of meters directly into the azure Mediterranean Sea, threading through rock-cut tunnels to the solitary historic lighthouse.',
    bestSeason: 'March to November',
    image: '/src/assets/images/cycling_group_peloton_1794147664237.jpg',
    gpxFilename: 'veloce_cap_de_formentor.gpx',
    elevationProfile: [
      { distanceKm: 0, elevationM: 10 },
      { distanceKm: 6.8, elevationM: 220 },
      { distanceKm: 13.5, elevationM: 80 },
      { distanceKm: 20.2, elevationM: 260 },
      { distanceKm: 27.0, elevationM: 140 },
      { distanceKm: 34.0, elevationM: 310 },
      { distanceKm: 39.8, elevationM: 210 }
    ],
    keyWaypoints: [
      { km: 0.0, name: 'Port de Pollença Waterfront', elevationM: 10, description: 'Flat coastal approach warm-up' },
      { km: 6.8, name: 'Mirador Es Colomer', elevationM: 220, description: 'Panoramic clifftop view over the sapphire sea' },
      { km: 16.0, name: 'Cala Figuera Junction', elevationM: 110, description: 'Pine forest descent towards the narrow isthmus' },
      { km: 28.5, name: 'The Rock Tunnel (Fumat)', elevationM: 245, description: 'Carved natural rock tunnel requiring front lights' },
      { km: 39.8, name: 'Far de Formentor Lighthouse', elevationM: 210, description: 'End of the island overlooking Menorca straits' }
    ]
  },
  {
    id: 'strade-bianche-gravel',
    name: 'Strade Bianche Tuscan Gravel Loop',
    location: 'Siena & Val d’Orcia',
    country: 'Italy',
    distanceKm: 63.5,
    elevationGainM: 1320,
    avgGradientPct: 6.2,
    maxGradientPct: 18.0,
    terrain: 'Gravel & Paved',
    difficulty: 'Challenging',
    estimatedTimeHours: {
      recreational: '3h 30m',
      trained: '2h 40m',
      pro: '2h 00m'
    },
    description: 'Chalk-white limestone gravel ribbons undulating over cypress-lined Tuscan ridges. Featuring the brutal punchy sectors of San Martino in Grania, Monte Sante Marie, and the final 16% wall into Piazza del Campo.',
    bestSeason: 'April to October',
    image: '/src/assets/images/bike_gravel_adventure_1794147663170.jpg',
    gpxFilename: 'veloce_strade_bianche_tuscany.gpx',
    elevationProfile: [
      { distanceKm: 0, elevationM: 320 },
      { distanceKm: 12.0, elevationM: 210 },
      { distanceKm: 25.5, elevationM: 410 },
      { distanceKm: 38.0, elevationM: 260 },
      { distanceKm: 48.5, elevationM: 460 },
      { distanceKm: 58.0, elevationM: 290 },
      { distanceKm: 63.5, elevationM: 340 }
    ],
    keyWaypoints: [
      { km: 0.0, name: 'Siena Fortezza Medicea', elevationM: 320, description: 'Historic Renaissance fortress rollout' },
      { km: 18.2, name: 'Sector 5: San Martino in Grania', elevationM: 350, description: '9.5km continuous rolling gravel sector' },
      { km: 36.4, name: 'Sector 8: Monte Sante Marie', elevationM: 410, description: 'Crucial gravel sector with loose 18% ramps' },
      { km: 62.8, name: 'Via Santa Caterina Wall', elevationM: 310, description: 'Paved 16% stone alley into the historical center' },
      { km: 63.5, name: 'Piazza del Campo Finish', elevationM: 340, description: 'World-famous shell-shaped medieval square' }
    ]
  }
];
