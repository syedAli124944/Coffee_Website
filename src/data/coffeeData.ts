import { Product, RoasterItem, EventItem, JournalArticle } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod_ethiopia_yirgacheffe',
    slug: 'ethiopia-yirgacheffe',
    name: 'ETHIOPIA YIRGACHEFFE',
    origin: 'Yirgacheffe, Gedeo Zone',
    region: 'Southern Nations, Ethiopia',
    altitude: '1,950 – 2,200 MASL',
    processMethod: 'Heirloom / Natural',
    roastLevel: 'Light',
    tastingNotes: ['Bergamot', 'Jasmine Blossom', 'Wild Peach', 'Honeyed Meyer Lemon'],
    description: 'Floral clarity meets delicate stone fruit sweetness. Handpicked wild heirloom varieties dried naturally on raised African beds under high-altitude sun.',
    detailedStory: 'High in the mist-crowned valleys of Yirgacheffe, multi-generational smallholder farmers harvest ripe crimson coffee cherries by hand. The natural dry processing imbues this lot with effervescent bergamot aromatics and a silky, lingering honeysuckle finish.',
    basePrice: 22.0,
    currency: 'USD',
    variants: [
      { size: '250g', price: 22.0, weightGrams: 250, inStock: true },
      { size: '500g', price: 38.0, weightGrams: 500, inStock: true },
      { size: '1kg', price: 68.0, weightGrams: 1000, inStock: true },
    ],
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?q=80&w=1200&auto=format&fit=crop'
    ],
    stockQuantity: 48,
    sku: 'BRW-ETH-YRG-01',
    recommendedBrew: 'V60 Pour Over (1:16 ratio, 93°C)',
    flavorProfile: { acidity: 5, sweetness: 4, body: 2, roast: 1 },
    harvestYear: '2025/2026 Micro-Lot',
    farm: 'Konga Station Smallholders',
    isFeatured: true
  },
  {
    id: 'prod_colombia_geisha',
    slug: 'colombia-huila-geisha',
    name: 'COLOMBIA HUILA GEISHA',
    origin: 'San Agustín, Huila',
    region: 'Andes Cordillera, Colombia',
    altitude: '1,850 MASL',
    processMethod: 'Washed Extended Fermentation',
    roastLevel: 'Light-Medium',
    tastingNotes: ['Blood Orange', 'Orange Blossom', 'Panela Sugar', 'Cacao Nib'],
    description: 'An exceptional high-elevation Geisha variety cultivated in volcanic Andean soil with sparkling citrus notes and velvety golden sugar mouthfeel.',
    detailedStory: 'Produced by master farmer Rodrigo Sanchez at Finca Monteblanco. The cherries undergo a 48-hour cold fermentation that preserves delicate floral notes while imparting profound clarity and structured malic acidity.',
    basePrice: 26.0,
    currency: 'USD',
    variants: [
      { size: '250g', price: 26.0, weightGrams: 250, inStock: true },
      { size: '500g', price: 46.0, weightGrams: 500, inStock: true },
      { size: '1kg', price: 82.0, weightGrams: 1000, inStock: true },
    ],
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200&auto=format&fit=crop'
    ],
    stockQuantity: 32,
    sku: 'BRW-COL-HUI-02',
    recommendedBrew: 'Chemex or Kalita Wave (1:15 ratio, 92°C)',
    flavorProfile: { acidity: 4, sweetness: 5, body: 3, roast: 2 },
    harvestYear: '2025 Reserve',
    farm: 'Finca Monteblanco',
    isFeatured: true
  },
  {
    id: 'prod_brazil_cerrado',
    slug: 'brazil-cerrado-mineiro',
    name: 'BRAZIL CERRADO MINEIRO',
    origin: 'Patrocínio, Minas Gerais',
    region: 'Cerrado Mineiro, Brazil',
    altitude: '1,150 MASL',
    processMethod: 'Pulped Natural / Honey',
    roastLevel: 'Medium',
    tastingNotes: ['Toasted Hazelnut', 'Milk Chocolate', 'Creamy Dulce de Leche', 'Dried Fig'],
    description: 'Round, comforting, and intensely chocolate-forward with dense crema. The archetypal specialty Brazilian profile roasted for silky smooth mornings.',
    detailedStory: 'Grown on the sun-soaked plateaus of Minas Gerais under strict environmental preservation protocols. Sun-dried slowly with fruit mucilage intact to build rich caramelized sugars and a velvety heavy body.',
    basePrice: 19.5,
    currency: 'USD',
    variants: [
      { size: '250g', price: 19.5, weightGrams: 250, inStock: true },
      { size: '500g', price: 34.0, weightGrams: 500, inStock: true },
      { size: '1kg', price: 58.0, weightGrams: 1000, inStock: true },
    ],
    images: [
      'https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521302200778-33500795e128?q=80&w=1200&auto=format&fit=crop'
    ],
    stockQuantity: 65,
    sku: 'BRW-BRZ-CER-03',
    recommendedBrew: 'Espresso & Moka Pot (1:2 ratio, 94°C)',
    flavorProfile: { acidity: 2, sweetness: 5, body: 5, roast: 3 },
    harvestYear: '2025 Estate Lot',
    farm: 'Fazenda Daterra',
    isFeatured: true
  },
  {
    id: 'prod_guatemala_antigua',
    slug: 'guatemala-antigua-pastores',
    name: 'GUATEMALA ANTIGUA',
    origin: 'Antigua Valley',
    region: 'Sacatepéquez, Guatemala',
    altitude: '1,600 – 1,800 MASL',
    processMethod: 'Traditional Washed & Patio Sun-Dried',
    roastLevel: 'Medium',
    tastingNotes: ['Dark Chocolate', 'Crisp Red Apple', 'Nutmeg Spice', 'Caramelized Pecan'],
    description: 'Surrounded by three volcanoes, Antigua’s nutrient-dense volcanic pumice yields a crisp, spicy, balanced cup with a chocolate-molasses backbone.',
    detailedStory: 'Nestled between Agua, Fuego, and Acatenango volcanoes, cool nights and mineral volcanic soil slow maturation of Bourbon and Typica varieties, condensing complex malic sweetness and rich baker’s cocoa tones.',
    basePrice: 21.0,
    currency: 'USD',
    variants: [
      { size: '250g', price: 21.0, weightGrams: 250, inStock: true },
      { size: '500g', price: 36.0, weightGrams: 500, inStock: true },
      { size: '1kg', price: 62.0, weightGrams: 1000, inStock: true },
    ],
    images: [
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1200&auto=format&fit=crop'
    ],
    stockQuantity: 40,
    sku: 'BRW-GUA-ANT-04',
    recommendedBrew: 'Aeropress or Flat Bottom Dripper',
    flavorProfile: { acidity: 3, sweetness: 4, body: 4, roast: 3 },
    harvestYear: '2025 Crop',
    farm: 'Los Pastores Mill',
    isFeatured: true
  },
  {
    id: 'prod_house_blend_dawn',
    slug: 'house-blend-ritual',
    name: 'HOUSE BLEND: RITUAL',
    origin: 'Ethiopia (50%) + Colombia (50%)',
    region: 'Dual Origin Specialty Blend',
    altitude: '1,700 – 2,000 MASL',
    processMethod: 'Washed & Natural Harmonized Roast',
    roastLevel: 'Medium-Dark',
    tastingNotes: ['Dark Berry Jam', 'Brown Sugar', 'Warm Toasted Cedar', 'Creamy Milk Chocolate'],
    description: 'Our signature everyday roast designed for tactile morning rituals. Vibrant Ethiopian berry notes anchored by comforting Colombian caramel sweetness.',
    detailedStory: 'Engineered over nine months of cupping to create the quintessential morning cup. Whether brewed black as a pour-over or extracted as rich espresso with silky textured oat milk, Ritual delivers timeless warmth and poise.',
    basePrice: 18.5,
    currency: 'USD',
    variants: [
      { size: '250g', price: 18.5, weightGrams: 250, inStock: true },
      { size: '500g', price: 32.0, weightGrams: 500, inStock: true },
      { size: '1kg', price: 54.0, weightGrams: 1000, inStock: true },
    ],
    images: [
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop'
    ],
    stockQuantity: 120,
    sku: 'BRW-HSE-RIT-05',
    recommendedBrew: 'Universal: Pour Over, Espresso, Batch Brewer, French Press',
    flavorProfile: { acidity: 3, sweetness: 4, body: 4, roast: 3 },
    harvestYear: '2025 Seasonal Rotation',
    farm: 'BREW. Artisan Seasonal Curation',
    isFeatured: true
  }
];

export const ROASTER_ROSTER: RoasterItem[] = [
  {
    id: 'rst_maya',
    name: 'MAYA COFFEE CO.',
    type: 'ROASTER',
    origin: 'Antigua, Guatemala',
    partnerCity: 'Melbourne / Antigua',
    count: 12,
    description: 'Direct-trade volcanic soil lots with strict shade-grown organic canopy cultivation.'
  },
  {
    id: 'rst_hillside',
    name: 'HILLSIDE ROASTERS',
    type: 'ORIGIN',
    origin: 'Huila, Colombia',
    partnerCity: 'Bogotá / Sydney',
    count: 18,
    description: 'Micro-lot experimental anaerobic and honey fermentations with Andean mountain spring washing.'
  },
  {
    id: 'rst_oak_berry',
    name: 'OAK & BERRY',
    type: 'BLEND',
    origin: 'Yirgacheffe, Ethiopia',
    partnerCity: 'Addis Ababa / Tokyo',
    count: 14,
    description: 'Wild heirloom Arabica harvested from pristine high-altitude native forest canopies.'
  },
  {
    id: 'rst_good_morning',
    name: 'GOOD MORNING CLUB',
    type: 'ESTATE',
    origin: 'Minas Gerais, Brazil',
    partnerCity: 'São Paulo / London',
    count: 24,
    description: 'Regenerative agroforestry estate producing dense, sweet, low-acidity chocolate-rich coffees.'
  }
];

export const EVENTS_DATA: EventItem[] = [
  {
    id: 'evt_melb_jun14',
    date: '2026-06-14',
    formattedDate: 'JUN 14',
    title: 'BREW WORKSHOP & SENSORY CUPPING',
    type: 'MASTERCLASS',
    location: 'MELBOURNE ROASTERY',
    spotsLeft: 4,
    price: 45,
    time: '10:00 AM – 1:00 PM',
    description: 'Explore the nuances of extraction ratios, grind distribution, water minerals, and hand pour techniques with our Head of Coffee.'
  },
  {
    id: 'evt_syd_jun28',
    date: '2026-06-28',
    formattedDate: 'JUN 28',
    title: 'LATTE ART & MICRO-FOAM DYNAMICS',
    type: 'HANDS-ON LAB',
    location: 'SYDNEY STUDIO',
    spotsLeft: 2,
    price: 55,
    time: '2:00 PM – 5:00 PM',
    description: 'Master steam wand physics, dairy & plant milk stretching, pitcher control, and pristine tulip and rosetta free-pours.'
  },
  {
    id: 'evt_bne_jul12',
    date: '2026-07-12',
    formattedDate: 'JUL 12',
    title: 'ORIGIN EXPLORATION & DIRECT TRADE',
    type: 'TASTING PANEL',
    location: 'BRISBANE LAB',
    spotsLeft: 8,
    price: 35,
    time: '6:30 PM – 8:30 PM',
    description: 'Taste 8 single-origin micro-lots side by side paired with artisanal single-origin chocolate and farm-direct stories.'
  },
  {
    id: 'evt_melb_jul26',
    date: '2026-07-26',
    formattedDate: 'JUL 26',
    title: 'ROASTING 101: DRUM PROFILES & MAILLARD',
    type: 'TECHNICAL WORKSHOP',
    location: 'MELBOURNE ROASTERY',
    spotsLeft: 3,
    price: 85,
    time: '9:00 AM – 1:30 PM',
    description: 'Hands-on roasting on our Giesen W6A drum roaster. Track rate of rise (RoR), turning points, yellowing, first crack, and development time ratio.'
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art_ritual_pour_over',
    slug: 'the-art-of-the-slow-morning-pour-over',
    title: 'The Art of the Slow Morning Pour Over',
    category: 'BREW GUIDE',
    readTime: '4 MIN READ',
    date: 'AUG 24, 2026',
    excerpt: 'How dialing in temperature, turbulence, and pouring rhythm turns morning caffeine into a meditative anchor.',
    content: [
      'There is a distinct, unhurried cadence that accompanies the morning pour over. The soft hiss of the kettle reaching 93°C, the bloom expanding like a living organism as hot water meets freshly ground coffee, releasing trapped carbon dioxide in delicate ripples.',
      'We advocate for a simple 1:16 ratio — 15 grams of freshly ground specialty coffee to 240 grams of filtered soft water. Pour 45 grams gently in spiraling concentric circles, allow 40 seconds for complete blooming, then pour two gentle pulses of 100 grams each.',
      'The result is not just superior extraction; it is ten minutes claimed for quiet reflection before the velocity of the day begins.'
    ],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop',
    author: 'Elena Vance, Head of Quality'
  },
  {
    id: 'art_direct_trade',
    slug: 'direct-trade-beyond-the-buzzword',
    title: 'Direct Trade: Respecting Origin & Soil',
    category: 'SOURCING',
    readTime: '6 MIN READ',
    date: 'AUG 12, 2026',
    excerpt: 'Why paying 200% above Fair Trade minimums ensures multi-generational agroforestry longevity.',
    content: [
      'True specialty coffee cannot exist without ecological reverence and equitable farmgate compensation. When we partner with producers in Yirgacheffe and Huila, our contracts are negotiated directly with the growers before harvest.',
      'By guaranteeing purchase prices independent of volatile commodity market fluctuations, farms can invest in soil microbiology, shade tree canopy restoration, and water recycling mills that preserve regional river ecosystems.',
      'Every bag of BREW coffee carries the exact farm name, altitude, and harvest coordinates because transparency is the foundation of genuine craftsmanship.'
    ],
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200&auto=format&fit=crop',
    author: 'Marcus Chen, Sourcing Director'
  },
  {
    id: 'art_water_chemistry',
    slug: 'water-chemistry-the-hidden-ingredient',
    title: 'Water Chemistry: The Invisible 98%',
    category: 'SCIENCE',
    readTime: '5 MIN READ',
    date: 'JUL 29, 2026',
    excerpt: 'How magnesium, calcium, and bicarbonate buffer determine which flavor compounds reach your cup.',
    content: [
      'A cup of black specialty coffee is 98.6% water. If your water is heavily mineralized or treated with chlorine, even the most exquisite ninety-point Geisha will taste dull, chalky, or astringently bitter.',
      'Magnesium ions excel at binding to oxygen-rich flavor compounds like bright fruit acids and floral aromatics, while calcium binds to heavier chocolate and creamy lipids. Maintaining 50–70 ppm total hardness with low buffer alkalinity is the secret to vibrant cup clarity.'
    ],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
    author: 'Dr. Soraya Morales, Laboratory Lead'
  }
];
