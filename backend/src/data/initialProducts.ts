import { Product } from '../models/types';

export const ROMEO_CATEGORIES = [
  'All',
  'Fashion & Clothing',
  'Watches',
  'Accessories',
  'Grooming & Personal Care',
  'Wallets & Belts',
  'Shoes',
  'Gadgets & Lifestyle',
  'Gifts & Special Collections',
] as const;

export const JULIET_CATEGORIES = [
  'All',
  'Dresses & Fashion',
  'Jewelry',
  'Handbags',
  'Beauty & Skincare',
  'Accessories',
  'Watches',
  'Shoes',
  'Gifts & Special Collections',
] as const;

export const PRODUCTS: Product[] = [
  // =========================================================================
  // ROMEO COLLECTION (2 items per category)
  // =========================================================================

  // --- Category 1: Fashion & Clothing ---
  {
    id: 'ROM-FASH-001',
    slug: 'atelier-heavyweight-oversized-black-tee',
    name: 'Atelier Heavyweight Oversized Black T-Shirt',
    subtitle: '280 GSM luxury combed cotton with dropped shoulders',
    description: 'The definitive luxury staple for his casual wardrobe. Crafted from custom-milled 280 GSM organic combed cotton with pre-shrunk dropped shoulders and reinforced twin-needle stitching.',
    price: 8900,
    originalPrice: 11500,
    collection: 'romeo',
    category: 'Fashion & Clothing',
    image: '/images/products/atelier-heavyweight-oversized-black-tee.jpg',
    galleryImages: [
      '/images/products/atelier-heavyweight-oversized-black-tee.jpg',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'size', name: 'Size', options: ['S', 'M', 'L', 'XL'] },
      { id: 'color', name: 'Color', options: ['Obsidian Black', 'Washed Charcoal'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 38,
    featured: true,
    isBestSeller: true,
    tags: ['Fashion', 'Casual', 'Luxury Cotton', 'Everyday'],
    specifications: { Material: '280 GSM Pure Combed Cotton', Cut: 'Dropped Shoulder Relaxed Fit', Care: 'Machine wash cold' },
    romanticNote: 'The ultra-soft tee you will secretly love borrowing from him on cozy weekends.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-01T10:00:00Z',
  },
  {
    id: 'ROM-FASH-002',
    slug: 'milano-tailored-charcoal-casual-shirt',
    name: 'Milano Tailored Charcoal Casual Button-Down Shirt',
    subtitle: 'Fine-twill garment-washed cotton with mother-of-pearl buttons',
    description: 'Designed for memorable date nights and relaxed evenings. Woven from breathable double-twist Egyptian cotton twill in deep charcoal with natural mother-of-pearl buttons.',
    price: 13500,
    originalPrice: 16500,
    collection: 'romeo',
    category: 'Fashion & Clothing',
    image: '/images/products/milano-tailored-charcoal-casual-shirt.jpg',
    galleryImages: [
      '/images/products/milano-tailored-charcoal-casual-shirt.jpg',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'size', name: 'Size', options: ['M (39-40)', 'L (41-42)', 'XL (43-44)'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 24,
    featured: false,
    isNewArrival: true,
    tags: ['Shirt', 'Evening Wear', 'Smart Casual'],
    specifications: { Fabric: '100% Egyptian Cotton Twill', Buttons: 'Mother-of-Pearl', Collar: 'Soft Spread Collar' },
    romanticNote: 'Sharp enough to take your breath away the moment he walks through the door.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-02T10:00:00Z',
  },

  // --- Category 2: Watches ---
  {
    id: 'ROM-WATCH-001',
    slug: 'astral-chronograph-onyx-watch',
    name: 'Astral Chronograph Onyx Dial Watch',
    subtitle: 'Dual-timezone horology with sapphire crystal and leather strap',
    description: 'A handsome blend of athletic precision and black-tie elegance. Features an ultra-accurate Japanese chronograph movement, scratchproof sapphire crystal, and genuine embossed leather.',
    price: 38500,
    originalPrice: 45000,
    collection: 'romeo',
    category: 'Watches',
    image: '/images/products/astral-chronograph-onyx-watch.jpg',
    galleryImages: [
      '/images/products/astral-chronograph-onyx-watch.jpg',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'strap', name: 'Strap', options: ['Midnight Black Leather', 'Cognac Brown Alligator'] }
    ],
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 42,
    featured: true,
    isBestSeller: true,
    tags: ['Watch', 'Horology', 'Chronograph', 'Luxury'],
    specifications: { Movement: 'Precision Japanese Quartz Chronograph', Glass: 'Double-Domed Sapphire', Case: '316L Stainless Steel 41mm', WaterResistance: '50 Meters' },
    romanticNote: 'Every passing second is a reminder of the precious moments you share together.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-03T10:00:00Z',
  },
  {
    id: 'ROM-WATCH-002',
    slug: 'vanguard-skeleton-automatic-watch',
    name: 'Vanguard Skeleton Automatic Watch',
    subtitle: 'Exhibition caseback, 42-hour power reserve, brushed stainless steel',
    description: 'Witness the heartbeat of fine mechanics through the dual-sided openwork dial. Powered automatically by the natural movement of his wrist, requiring no battery changes ever.',
    price: 52000,
    originalPrice: 59000,
    collection: 'romeo',
    category: 'Watches',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'case-color', name: 'Finish', options: ['Gunmetal Steel', 'Classic Silver'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 19,
    featured: false,
    isNewArrival: true,
    tags: ['Automatic', 'Skeleton Watch', 'Collector Piece'],
    specifications: { Movement: 'Self-Winding Mechanical', PowerReserve: '42 Hours', Diameter: '42mm' },
    romanticNote: 'Timeless craftsmanship for a love that never stops ticking.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-04T10:00:00Z',
  },

  // --- Category 3: Accessories ---
  {
    id: 'ROM-ACC-001',
    slug: 'sterling-silver-minimalist-cuff',
    name: 'Sterling Silver Minimalist Cuff Bracelet',
    subtitle: 'Hand-finished 925 solid sterling silver with discreet inner engraving',
    description: 'Understated masculinity in brushed 925 solid sterling silver. Shaped to contour comfortably around the wrist with a comfortable flex-fit architecture.',
    price: 14500,
    originalPrice: 18000,
    collection: 'romeo',
    category: 'Accessories',
    image: '/images/products/sterling-silver-minimalist-cuff.jpg',
    galleryImages: [
      '/images/products/sterling-silver-minimalist-cuff.jpg',
      'https://images.unsplash.com/photo-1611591475836-8a7065e1d441?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'size', name: 'Wrist Size', options: ['Medium (17-19cm)', 'Large (19-21cm)'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 31,
    featured: false,
    tags: ['Silver', 'Bracelet', 'Handmade'],
    specifications: { Metal: 'Solid 925 Sterling Silver', Finish: 'Hand-Brushed Matte', Weight: '28 Grams' },
    romanticNote: 'A constant gentle touch of silver around his wrist carrying your warmth.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-05T10:00:00Z',
  },
  {
    id: 'ROM-ACC-002',
    slug: 'nocturne-matte-black-aviator-sunglasses',
    name: 'Nocturne Matte Black Aviator Sunglasses',
    subtitle: 'Polarized CR-39 scratch-resistant lenses with titanium alloy frame',
    description: 'A modern aerodynamic reinterpretation of the iconic aviator silhouette. Constructed from aerospace-grade lightweight titanium alloy with glare-eliminating polarized optics.',
    price: 16800,
    originalPrice: 21000,
    collection: 'romeo',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'lens', name: 'Lens Shade', options: ['Midnight Gradient', 'Silver Mirror Polarized'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 27,
    featured: true,
    tags: ['Eyewear', 'Sunglasses', 'Titanium'],
    specifications: { Frame: 'Aerospace Titanium', Lenses: 'Polarized Category 3 UV400', Weight: '19 Grams' },
    romanticNote: 'Effortlessly cool on sunny afternoon coastal road trips together.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-06T10:00:00Z',
  },

  // --- Category 4: Grooming & Personal Care ---
  {
    id: 'ROM-GROOM-001',
    slug: 'gentlemans-reserve-amber-cedarwood-cologne',
    name: "Gentleman's Reserve Amber & Cedarwood Cologne",
    subtitle: 'Artisanal Eau de Parfum with smoky bourbon, sandalwood, and amber notes',
    description: 'An intoxicating masculine fragrance crafted in Grasse, France. Opening with crisp bergamot and bourbon pepper, settling into deep Virginia cedarwood and rich ambergris.',
    price: 19500,
    originalPrice: 24000,
    collection: 'romeo',
    category: 'Grooming & Personal Care',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'volume', name: 'Size', options: ['50ml Extrait', '100ml Eau de Parfum'] }
    ],
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 49,
    featured: true,
    isBestSeller: true,
    tags: ['Fragrance', 'Cologne', 'Grooming', 'Artisanal'],
    specifications: { Concentration: '22% Eau de Parfum', Notes: 'Bourbon, Bergamot, Smoked Cedar, Amber', Origin: 'Grasse, France' },
    romanticNote: 'The irresistible scent on his collar that stays with you long after saying goodbye.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-07T10:00:00Z',
  },
  {
    id: 'ROM-GROOM-002',
    slug: 'executive-sandalwood-shaving-suite',
    name: 'Executive Sandalwood Shaving & Beard Care Suite',
    subtitle: 'Double-edge safety razor, silvertip brush, and organic cedar oil',
    description: 'Elevate his morning ritual to a barbershop luxury experience. Includes a weighted chrome safety razor, genuine synthetic silvertip badger brush, and organic cold-pressed beard conditioning oil.',
    price: 15900,
    originalPrice: 19000,
    collection: 'romeo',
    category: 'Grooming & Personal Care',
    image: '/images/products/executive-sandalwood-shaving-suite.jpg',
    galleryImages: [
      '/images/products/executive-sandalwood-shaving-suite.jpg',
      'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=1000&q=80'
    ],
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 22,
    featured: false,
    tags: ['Shaving', 'Beard Care', 'Gift Set'],
    specifications: { Razor: 'Weighted Solid Brass Chrome', Brush: 'Cruelty-Free Silvertip Fiber', Oil: '100% Organic Argan & Sandalwood' },
    romanticNote: 'For smooth mornings and soft kisses that make waking up together sweeter.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-08T10:00:00Z',
  },

  // --- Category 5: Wallets & Belts ---
  {
    id: 'ROM-WB-001',
    slug: 'sovereign-full-grain-bifold-leather-wallet',
    name: 'Sovereign Full-Grain Bifold Leather Wallet',
    subtitle: 'Hand-stitched Tuscan vegetable-tanned leather with RFID shielding',
    description: 'Masterfully crafted from vegetable-tanned Italian leather that develops an exquisite golden patina with every passing year. Includes 8 card slots, dual cash sleeve, and discrete RFID defense.',
    price: 12500,
    originalPrice: 15000,
    collection: 'romeo',
    category: 'Wallets & Belts',
    image: '/images/products/sovereign-full-grain-bifold-leather-wallet.jpg',
    galleryImages: [
      '/images/products/sovereign-full-grain-bifold-leather-wallet.jpg',
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'leather-color', name: 'Leather Shade', options: ['Midnight Onyx', 'Caramel Cognac', 'Dark Mahogany'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 35,
    featured: true,
    tags: ['Wallet', 'Italian Leather', 'RFID'],
    specifications: { Leather: 'Tuscan Full-Grain Vegetable Tanned', Capacity: '8 Cards + 2 Currency Slots', Protection: 'Military-Grade RFID Blocking' },
    romanticNote: 'Slip a tiny handwritten love note into the hidden inner pocket for him to discover.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-09T10:00:00Z',
  },
  {
    id: 'ROM-WB-002',
    slug: 'monaco-reversible-italian-leather-belt',
    name: 'Monaco Reversible Italian Leather Belt',
    subtitle: 'Dual-sided black/cognac bridle leather with brushed palladium buckle',
    description: 'Versatility meets European elegance. Seamlessly flips between smooth midnight black and warm cognac brown bridle leather with a quick twist of the palladium-finished buckle.',
    price: 11000,
    originalPrice: 13500,
    collection: 'romeo',
    category: 'Wallets & Belts',
    image: '/images/products/monaco-reversible-italian-leather-belt.jpg',
    galleryImages: [
      '/images/products/monaco-reversible-italian-leather-belt.jpg',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'waist-size', name: 'Waist Size', options: ['32-34 Inch', '34-36 Inch', '36-38 Inch'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 20,
    featured: false,
    tags: ['Belt', 'Leather', 'Reversible'],
    specifications: { Leather: 'Italian Bridle Full-Grain', Buckle: 'Rotatable Brushed Palladium', Width: '34mm' },
    romanticNote: 'A timeless accessory that finishes every dashing look he wears for you.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-10T10:00:00Z',
  },

  // --- Category 6: Shoes ---
  {
    id: 'ROM-SHOE-001',
    slug: 'florence-double-monk-strap-shoes',
    name: 'Florence Double Monk Strap Leather Shoes',
    subtitle: 'Hand-burnished calfskin with Goodyear welted leather sole',
    description: 'The pinnacle of sartorial footwear. Individually hand-patinated by master artisans in Florence with mirror-polished cap toes and twin polished silver buckle fasteners.',
    price: 36000,
    originalPrice: 42000,
    collection: 'romeo',
    category: 'Shoes',
    image: '/images/products/florence-double-monk-strap-shoes.jpg',
    galleryImages: [
      '/images/products/florence-double-monk-strap-shoes.jpg',
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'shoe-size', name: 'Size (EU)', options: ['EU 41', 'EU 42', 'EU 43', 'EU 44'] }
    ],
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 16,
    featured: true,
    tags: ['Shoes', 'Monk Strap', 'Calfskin', 'Goodyear Welt'],
    specifications: { Upper: 'Hand-Burnished French Calfskin', Construction: 'Goodyear Welted Re-soleable', Sole: 'Stacked Vegetable Leather Sole' },
    romanticNote: 'For confident strides when walking hand-in-hand beneath evening city lights.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-11T10:00:00Z',
  },
  {
    id: 'ROM-SHOE-002',
    slug: 'mayfair-minimalist-white-leather-sneakers',
    name: 'Mayfair Minimalist White Leather Sneakers',
    subtitle: 'Italian Nappa leather low-tops with cushioned Margom rubber sole',
    description: 'Clean, understated, and impeccably constructed. Crafted from butter-soft white Italian nappa leather with calfskin inner lining and iconic durable Italian rubber cup soles.',
    price: 24500,
    originalPrice: 29000,
    collection: 'romeo',
    category: 'Shoes',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'sneaker-size', name: 'Size (EU)', options: ['EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 30,
    featured: false,
    tags: ['Sneakers', 'White Leather', 'Minimalist'],
    specifications: { Upper: 'Full-Grain Italian Nappa', Lining: 'Ultra-Soft Calfskin', Sole: 'Margom Italian Cupsole' },
    romanticNote: 'The freshest kicks for relaxed Sunday brunch dates and seaside walks.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-12T10:00:00Z',
  },

  // --- Category 7: Gadgets & Lifestyle ---
  {
    id: 'ROM-GADGET-001',
    slug: 'acoustic-horizon-leather-wireless-headphones',
    name: 'Acoustic Horizon Leather Wireless Headphones',
    subtitle: 'Custom 40mm beryllium drivers, ANC, and lambskin ear cushions',
    description: 'Audiophile-grade acoustic fidelity paired with uncompromising luxury materials. Featuring bespoke acoustic chamber tuning, adaptive active noise cancellation, and forged aluminum earcups.',
    price: 44000,
    originalPrice: 49500,
    collection: 'romeo',
    category: 'Gadgets & Lifestyle',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'headphone-color', name: 'Finish', options: ['Saddle Brown & Silver', 'All Matte Black'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 28,
    featured: true,
    tags: ['Gadgets', 'Audio', 'Headphones', 'ANC'],
    specifications: { Drivers: '40mm Custom Beryllium', BatteryLife: '38 Hours Playback', Connection: 'Bluetooth 5.3 + AptX HD' },
    romanticNote: 'So he can listen to the shared playlist of all the songs that remind him of you.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-13T10:00:00Z',
  },
  {
    id: 'ROM-GADGET-002',
    slug: 'valet-pro-wireless-charging-tray',
    name: 'Valet Pro Wireless Charging Valet Tray',
    subtitle: 'Dual fast Qi wireless charging pads encased in saddle leather',
    description: 'Streamline his nightstand or executive desk. Rapidly powers his smartphone and wireless earbuds simultaneously while keeping keys, rings, and timepiece neatly cradled in plush microfiber.',
    price: 18500,
    originalPrice: 22000,
    collection: 'romeo',
    category: 'Gadgets & Lifestyle',
    image: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'leather-trim', name: 'Trim', options: ['Espresso Brown', 'Charcoal Slate'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 19,
    featured: false,
    tags: ['Charging Tray', 'Wireless Charger', 'Desk Accessory'],
    specifications: { Output: 'Dual 15W Qi Fast Charging', Surface: 'Scratch-Resistant Pebble Leather', Cable: 'Braided USB-C Cable Included' },
    romanticNote: 'Keeps his daily treasures organized, so he never forgets to wear his favorite gift.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-14T10:00:00Z',
  },

  // --- Category 8: Gifts & Special Collections ---
  {
    id: 'ROM-GIFT-001',
    slug: 'romeo-whiskey-cigar-decanter-box',
    name: 'Romeo Connoisseur Whiskey & Decanter Box',
    subtitle: 'Lead-free crystal decanter, tumbler glasses, chilling stones, walnut case',
    description: 'The ultimate celebratory centerpiece for special milestones. Includes a heavy 750ml geometric crystal decanter, two hand-blown rocks glasses, granite whiskey cubes, and brass tongs in a velvet-lined walnut chest.',
    price: 28900,
    originalPrice: 34000,
    collection: 'romeo',
    category: 'Gifts & Special Collections',
    image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1000&q=80'
    ],
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 54,
    featured: true,
    isBestSeller: true,
    tags: ['Gift Set', 'Whiskey', 'Decanter', 'Anniversary'],
    specifications: { Decanter: '750ml Lead-Free Heavy Crystal', Glasses: '2x 300ml Old Fashioned Tumblers', Box: 'Handcrafted Solid Walnut with Brass Latches' },
    romanticNote: 'Raise a glass and toast to all the unforgettable memories still waiting to unfold.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-15T10:00:00Z',
  },
  {
    id: 'ROM-GIFT-002',
    slug: 'eternal-promise-leather-journal-fountain-pen',
    name: 'Eternal Promise Leather Keepsake Journal & Pen',
    subtitle: 'Refillable calfskin journal with 24k gold-nib fountain pen and brass bookmark',
    description: 'An intimate heirloom set designed to capture love letters, life ambitions, and cherished reflections. Includes 200 pages of thick archival deckled cotton paper bound in rich distressed leather.',
    price: 16500,
    originalPrice: 19500,
    collection: 'romeo',
    category: 'Gifts & Special Collections',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'pen-finish', name: 'Pen Finish', options: ['Brushed Gold & Ebony', 'Polished Chrome'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 26,
    featured: false,
    tags: ['Journal', 'Fountain Pen', 'Romantic Gift', 'Keepsake'],
    specifications: { Paper: '200 Pages 120gsm Handmade Cotton Rag', Binding: 'Hand-Stitched Full Grain Calfskin', Pen: '24K Gold-Plated German Iridium Nib' },
    romanticNote: 'Write your first promise on page one before you wrap it for him.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-16T10:00:00Z',
  },

  // =========================================================================
  // JULIET COLLECTION (2 items per category)
  // =========================================================================

  // --- Category 1: Dresses & Fashion ---
  {
    id: 'JUL-DRESS-001',
    slug: 'midnight-silk-wrap-evening-gown',
    name: 'Midnight Silk Wrap Evening Gown',
    subtitle: '100% pure mulberry silk with cascading draped silhouette',
    description: 'An exquisite expression of graceful romance. Crafted from 22-momme pure mulberry silk that drapes naturally over curves with an adjustable self-tie sash and fluid side slit.',
    price: 29500,
    originalPrice: 35000,
    collection: 'juliet',
    category: 'Dresses & Fashion',
    image: '/images/products/midnight-silk-wrap-evening-gown.jpg',
    galleryImages: [
      '/images/products/midnight-silk-wrap-evening-gown.jpg',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'dress-size', name: 'Size', options: ['XS (UK 6)', 'S (UK 8)', 'M (UK 10)', 'L (UK 12)'] },
      { id: 'silk-shade', name: 'Color', options: ['Midnight Noir', 'Champagne Glow'] }
    ],
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 46,
    featured: true,
    isBestSeller: true,
    tags: ['Dress', 'Silk Gown', 'Evening Wear', 'Luxury'],
    specifications: { Material: '100% Grade 6A Mulberry Silk (22 Momme)', Lining: 'Pure Silk Crepe', Care: 'Dry Clean or Gentle Silk Wash' },
    romanticNote: 'The moment she wears this, every room will feel like it was made just for her.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-01T10:00:00Z',
  },
  {
    id: 'JUL-DRESS-002',
    slug: 'rose-velvet-backless-cocktail-dress',
    name: 'Rose Velvet Backless Cocktail Dress',
    subtitle: 'Lustrous blush rose stretch-velvet with delicate criss-cross strap detailing',
    description: 'Sublime glamour designed for candlelight dinners. Featuring plush luminous rose-pink stretch-velvet, an alluring scoop neckline, and an open back with slender silk cord accents.',
    price: 22000,
    originalPrice: 26500,
    collection: 'juliet',
    category: 'Dresses & Fashion',
    image: '/images/products/rose-velvet-backless-cocktail-dress.jpg',
    galleryImages: [
      '/images/products/rose-velvet-backless-cocktail-dress.jpg',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'velvet-size', name: 'Size', options: ['S (UK 8)', 'M (UK 10)', 'L (UK 12)'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 29,
    featured: false,
    isNewArrival: true,
    tags: ['Velvet', 'Cocktail Dress', 'Date Night'],
    specifications: { Fabric: 'Plush Spun Stretch Velvet', Back: 'Open Back with Adjustable Straps', Length: 'Midi Length' },
    romanticNote: 'A dress made for candlelit dinners and stolen whispers across the table.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-02T10:00:00Z',
  },

  // --- Category 2: Jewelry ---
  {
    id: 'JUL-JEWEL-001',
    slug: 'astoria-18k-rose-gold-diamond-pendant',
    name: 'Astoria 18K Rose Gold Diamond Pendant',
    subtitle: 'Solitaire brilliant-cut diamond on delicate 18k rose gold chain',
    description: 'Timeless sparkle close to her heart. Features a certified 0.50-carat brilliant round diamond set in an intricate 4-prong petal setting suspended from an adjustable Italian diamond-cut rope chain.',
    price: 48000,
    originalPrice: 56000,
    collection: 'juliet',
    category: 'Jewelry',
    image: '/images/products/astoria-18k-rose-gold-diamond-pendant.jpg',
    galleryImages: [
      '/images/products/astoria-18k-rose-gold-diamond-pendant.jpg',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'gold-tone', name: 'Gold Tone', options: ['18K Rose Gold', '18K Warm Yellow Gold', '18K White Gold'] }
    ],
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 61,
    featured: true,
    isBestSeller: true,
    tags: ['Jewelry', 'Diamond', '18K Gold', 'Necklace'],
    specifications: { Stone: '0.50ct Lab-Grown Diamond (VVS1 Clarity, Color D)', Metal: 'Solid 18K Hallmarked Gold', ChainLength: '40cm + 5cm Extender' },
    romanticNote: 'She will reach for this necklace every single morning and think of your love.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-03T10:00:00Z',
  },
  {
    id: 'JUL-JEWEL-002',
    slug: 'seraphina-freshwater-pearl-drop-earrings',
    name: 'Seraphina Freshwater Pearl Drop Earrings',
    subtitle: 'Baroque freshwater pearls suspended from 14k gold pavé huggies',
    description: 'Natural organic elegance. Each pair features hand-selected baroque freshwater pearls with luminous iridescent luster, gently swinging from micro-pavé cubic zirconia 14k gold hoop huggies.',
    price: 18500,
    originalPrice: 22000,
    collection: 'juliet',
    category: 'Jewelry',
    image: '/images/products/seraphina-freshwater-pearl-drop-earrings.jpg',
    galleryImages: [
      '/images/products/seraphina-freshwater-pearl-drop-earrings.jpg',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80'
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 33,
    featured: false,
    tags: ['Earrings', 'Pearls', '14K Gold', 'Romantic'],
    specifications: { Pearls: '100% Genuine Baroque Freshwater Pearls', Metal: '14K Gold Plated 925 Sterling Silver', Closure: 'Secure Click Huggie Clasp' },
    romanticNote: 'Soft, radiant pearls that illuminate her smile every time she turns to look at you.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-04T10:00:00Z',
  },

  // --- Category 3: Handbags ---
  {
    id: 'JUL-BAG-001',
    slug: 'palermo-quilted-lambskin-chain-bag',
    name: 'Palermo Quilted Lambskin Chain Shoulder Bag',
    subtitle: 'Ultra-supple quilted nappa leather with polished gold turn-lock closure',
    description: 'An iconic silhouette tailored for daytime chic and evening soirées. Quilted in signature diamond stitching with a versatile sliding woven chain strap that wears as shoulder bag or crossbody.',
    price: 38000,
    originalPrice: 44000,
    collection: 'juliet',
    category: 'Handbags',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'bag-color', name: 'Color', options: ['Blush Peony', 'Noir Onyx', 'Ivory Pearl'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 39,
    featured: true,
    isBestSeller: true,
    tags: ['Handbag', 'Lambskin', 'Quilted Bag', 'Crossbody'],
    specifications: { Leather: 'Supple Italian Lambskin Nappa', Hardware: '24K Gold PVD Polished Metal', Dimensions: '22cm x 14cm x 7cm' },
    romanticNote: 'The dream luxury handbag she has been subtly bookmarking for months.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-05T10:00:00Z',
  },
  {
    id: 'JUL-BAG-002',
    slug: 'verona-structured-top-handle-mini-bag',
    name: 'Verona Structured Top-Handle Mini Bag',
    subtitle: 'Smooth calfskin leather with detachable strap and blush satin lining',
    description: 'Architectural refinement in a darling petite proportion. Features rigid structured calfskin leather, a hand-formed top handle, magnetic flap closure, and a detachable shoulder strap.',
    price: 26500,
    originalPrice: 31000,
    collection: 'juliet',
    category: 'Handbags',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'bag-tone', name: 'Color', options: ['Dusty Rose', 'Cream Latte', 'Burgundy Wine'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 21,
    featured: false,
    tags: ['Mini Bag', 'Calfskin', 'Top Handle'],
    specifications: { Material: 'Fine-Grain Smooth Calfskin', Lining: 'Blush Pink Satin Jacquard', Strap: 'Detachable 110cm Crossbody Strap' },
    romanticNote: 'Petite, charming, and utterly delightful — just like her favorite moments.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-06T10:00:00Z',
  },

  // --- Category 4: Beauty & Skincare ---
  {
    id: 'JUL-BEAUTY-001',
    slug: 'rose-de-mai-radiance-elixir-oil',
    name: 'Rose De Mai Radiance Elixir Face Oil',
    subtitle: 'Precious botanical nectar infused with real damask rose petals and squalane',
    description: 'Liquid silk for glowing, velvety skin. Handcrafted with cold-pressed rosehip seed oil, Moroccan argan, olive squalane, and distilled French Rose de Mai essential oil.',
    price: 14500,
    originalPrice: 17500,
    collection: 'juliet',
    category: 'Beauty & Skincare',
    image: 'https://images.unsplash.com/photo-1608248597359-49725832a818?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1608248597359-49725832a818?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'bottle-size', name: 'Volume', options: ['30ml Deluxe Dropper', '50ml Signature Flacon'] }
    ],
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 52,
    featured: true,
    tags: ['Skincare', 'Face Oil', 'Rose', 'Glow'],
    specifications: { KeyIngredients: 'French Rose de Mai, Squalane, Rosehip, Vitamin E', Formula: '100% Organic, Vegan & Cruelty-Free', Scent: 'Subtle Fresh Morning Rose Petals' },
    romanticNote: 'Give her the luxury of a soothing evening beauty ritual wrapped in roses.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-07T10:00:00Z',
  },
  {
    id: 'JUL-BEAUTY-002',
    slug: 'lumiere-velvet-matte-lip-cheek-set',
    name: 'Lumière Velvet Matte Lip & Cheek Harmony Set',
    subtitle: 'Three iconic romantic shades in gold-engraved fluted bullet tubes',
    description: 'Hydrating cashmere-matte formulas that glide on weightlessly. Curated in three timeless romantic tones: French Rose, Spiced Nude, and Crimson Romance, enriched with nourishing camellia oil.',
    price: 12900,
    originalPrice: 15500,
    collection: 'juliet',
    category: 'Beauty & Skincare',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1000&q=80'
    ],
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 28,
    featured: false,
    tags: ['Lipstick', 'Makeup', 'Gift Set', 'Velvet Matte'],
    specifications: { SetIncludes: '3x Full-Size 3.8g Lipsticks', Finish: 'Weightless Velvet Matte', Formula: 'Infused with Camellia & Vitamin E' },
    romanticNote: 'Three stunning shades to complement every sweet kiss you share.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-08T10:00:00Z',
  },

  // --- Category 5: Accessories ---
  {
    id: 'JUL-ACC-001',
    slug: 'venetian-floral-mulberry-silk-scarf',
    name: 'Venetian Floral Mulberry Silk Scarf',
    subtitle: 'Hand-rolled edges with romantic floral illustrations on 100% twill silk',
    description: 'An artisanal canvas of elegance. Hand-screened with blooming peonies and watercolor botanical accents onto heavyweight 16-momme pure silk twill with delicate hand-rolled hems.',
    price: 13500,
    originalPrice: 16000,
    collection: 'juliet',
    category: 'Accessories',
    image: '/images/products/venetian-floral-mulberry-silk-scarf.jpg',
    galleryImages: [
      '/images/products/venetian-floral-mulberry-silk-scarf.jpg',
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'palette', name: 'Color Palette', options: ['Blush & Sage Floral', 'Midnight Navy & Gold'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 24,
    featured: false,
    tags: ['Silk Scarf', 'Mulberry Silk', 'Venetian', 'Accessory'],
    specifications: { Silk: '100% Grade 6A Silk Twill (16 Momme)', Dimensions: '90cm x 90cm Square', Finish: 'Hand-Rolled French Edge' },
    romanticNote: 'Can be draped around her neck, woven into her hair, or tied to her favorite purse.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-09T10:00:00Z',
  },
  {
    id: 'JUL-ACC-002',
    slug: 'mon-amour-tortoiseshell-cat-eye-sunglasses',
    name: 'Mon Amour Tortoiseshell Cat-Eye Sunglasses',
    subtitle: 'Classic oversized silhouette with UV400 gradient rose lenses',
    description: 'Playful Parisian chic for sun-drenched resort afternoons. Sculpted from premium Italian hand-polished acetate in warm amber tortoiseshell with UV400 rose-tinted protective lenses.',
    price: 15500,
    originalPrice: 18500,
    collection: 'juliet',
    category: 'Accessories',
    image: '/images/products/mon-amour-tortoiseshell-cat-eye-sunglasses.jpg',
    galleryImages: [
      '/images/products/mon-amour-tortoiseshell-cat-eye-sunglasses.jpg',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'frame-shade', name: 'Acetate Shade', options: ['Amber Tortoise', 'Glossy Piano Black'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 31,
    featured: true,
    tags: ['Sunglasses', 'Cat-Eye', 'Acetate', 'Parisian'],
    specifications: { Material: 'Mazzucchelli Italian Acetate', Lenses: 'CR-39 Gradient Rose Tint UV400', Hinges: '5-Barrel 24K Gold Coated' },
    romanticNote: 'For her glamorous glances on tropical island getaways together.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-10T10:00:00Z',
  },

  // --- Category 6: Watches ---
  {
    id: 'JUL-WATCH-001',
    slug: 'aria-petite-mother-of-pearl-rose-gold-watch',
    name: 'Aria Petite Mother-of-Pearl Rose Gold Watch',
    subtitle: 'Shimmering natural mother-of-pearl dial with crystal markers & mesh bracelet',
    description: 'Jewelry and watchmaking harmonized into one delicate timepiece. Features a genuine iridescent ocean mother-of-pearl dial, rose gold ion-plated case, and a Milanese mesh bracelet.',
    price: 28500,
    originalPrice: 34000,
    collection: 'juliet',
    category: 'Watches',
    image: '/images/products/aria-petite-mother-of-pearl-rose-gold-watch.jpg',
    galleryImages: [
      '/images/products/aria-petite-mother-of-pearl-rose-gold-watch.jpg',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'bracelet-type', name: 'Strap', options: ['Rose Gold Mesh', 'Nude Blush Leather'] }
    ],
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 47,
    featured: true,
    isBestSeller: true,
    tags: ['Watch', 'Rose Gold', 'Mother of Pearl', 'Petite'],
    specifications: { Dial: 'Natural Tahitian Mother-of-Pearl', Movement: 'Swiss Quartz Movement', Diameter: '28mm Petite Case', Plating: '18K Rose Gold Ion-Plating' },
    romanticNote: 'Every hour reminds her of how deeply and tenderly she is cherished.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-11T10:00:00Z',
  },
  {
    id: 'JUL-WATCH-002',
    slug: 'celeste-diamond-bezel-white-ceramic-watch',
    name: 'Celeste Diamond-Bezel White Ceramic Watch',
    subtitle: 'High-tech scratchproof white ceramic with sparkling pavé crystal halo',
    description: 'Radiant modern luxury. Crafted from lightweight, skin-friendly high-gloss white ceramic that never scratches or loses its gleaming finish, accented by 48 hand-set pavé crystals on the bezel.',
    price: 36000,
    originalPrice: 42000,
    collection: 'juliet',
    category: 'Watches',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1000&q=80'
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 22,
    featured: false,
    tags: ['Ceramic Watch', 'White Watch', 'Diamond Bezel'],
    specifications: { Case: 'High-Tech Sintered Zirconia Ceramic', Bezel: 'Pavé Swarovski Crystal Halo', WaterResistance: '30 Meters' },
    romanticNote: 'Pure, luminous, and shining brightly — just like the light she brings to your world.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-12T10:00:00Z',
  },

  // --- Category 7: Shoes ---
  {
    id: 'JUL-SHOE-001',
    slug: 'cinderella-crystal-bow-satin-stilettos',
    name: 'Cinderella Crystal Bow Satin Stilettos',
    subtitle: "D'Orsay pointed-toe pumps with handcrafted Swarovski crystal bow brooch",
    description: 'A fairy-tale entrance come to life. Sculpted from luminous bridal ivory silk-satin with a flattering 85mm stiletto heel, padded leather insole, and a dazzling crystal-encrusted bow brooch.',
    price: 32000,
    originalPrice: 38000,
    collection: 'juliet',
    category: 'Shoes',
    image: '/images/products/cinderella-crystal-bow-satin-stilettos.jpg',
    galleryImages: [
      '/images/products/cinderella-crystal-bow-satin-stilettos.jpg',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'heel-size', name: 'Size (EU)', options: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40'] },
      { id: 'satin-tone', name: 'Color', options: ['Bridal Silk Ivory', 'Blush Champagne', 'Midnight Black'] }
    ],
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 43,
    featured: true,
    isBestSeller: true,
    tags: ['Heels', 'Crystal Bow', 'Satin Pumps', 'Bridal'],
    specifications: { Upper: 'Lustrous Silk Satin', Brooch: 'Hand-Set Austrian Crystals', HeelHeight: '85mm (3.3 Inches)', Insole: 'Multi-Layer Memory Foam Padding' },
    romanticNote: 'Her very own glass slipper moment to dance through your happiest celebrations.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-13T10:00:00Z',
  },
  {
    id: 'JUL-SHOE-002',
    slug: 'amalfi-strappy-metallic-rose-gold-block-heels',
    name: 'Amalfi Strappy Metallic Rose Gold Block Heels',
    subtitle: 'Delicate ankle tie straps with cushioned memory foam insole for evening comfort',
    description: 'All-night dancing comfort meets Mediterranean romance. Designed with delicate tubular metallic rose gold straps that gracefully criss-cross around the ankle, anchored by a stable 60mm block heel.',
    price: 21500,
    originalPrice: 25000,
    collection: 'juliet',
    category: 'Shoes',
    image: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'heel-size', name: 'Size (EU)', options: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40'] }
    ],
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 25,
    featured: false,
    tags: ['Block Heels', 'Rose Gold', 'Strappy Sandals'],
    specifications: { Upper: 'Supple Metallic Mirror Calfskin', Heel: '60mm Sculpted Block Heel', Sole: 'Anti-Slip Flexible Rubber Grip' },
    romanticNote: 'Stunning heels that will never hurt her feet as you slow-dance into midnight.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-14T10:00:00Z',
  },

  // --- Category 8: Gifts & Special Collections ---
  {
    id: 'JUL-GIFT-001',
    slug: 'lamour-preserved-everlasting-rose-dome',
    name: "L'Amour Preserved Everlasting Rose in Glass Dome",
    subtitle: 'Real Ecuadorian ruby red rose preserved for 3-5 years with warm LED fairy lights',
    description: "Inspired by timeless romance tales. A magnificent 100% natural Ecuadorian rose preserved at peak bloom, housed under a crystal-clear glass cloche upon a solid mahogany base with warm ambient micro-LED lights.",
    price: 19500,
    originalPrice: 24000,
    collection: 'juliet',
    category: 'Gifts & Special Collections',
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=80'
    ],
    variants: [
      { id: 'rose-color', name: 'Rose Shade', options: ['Passion Velvet Crimson', 'Blush Romance Pink', 'Pure Ivory Rose'] }
    ],
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 68,
    featured: true,
    isBestSeller: true,
    tags: ['Preserved Rose', 'Glass Dome', 'Romantic Gift', 'Anniversary'],
    specifications: { Rose: '100% Real Preserved Ecuadorian Rose (Lifespan 3-5 Years)', Base: 'Polished Solid Hardwood Base', Lighting: 'Built-in Warm Micro-LED Wire (Batteries Included)' },
    romanticNote: 'A flower that never withers, mirroring the promises and memories you share.',
    deliveryEstimate: 'Next Day Express Colombo',
    createdAt: '2026-02-15T10:00:00Z',
  },
  {
    id: 'JUL-GIFT-002',
    slug: 'juliet-secret-love-letter-musical-jewelry-box',
    name: 'Juliet Secret Love Letter Musical Jewelry Box',
    subtitle: 'Handcrafted velvet-lined lacquered wood box with Swiss musical movement and key',
    description: 'An enchanting treasure chest for all her precious keepsakes. Features high-gloss blush piano lacquer, plush ivory velvet compartments for rings and necklaces, and a vintage winding musical chime with a hidden bottom letter compartment.',
    price: 24500,
    originalPrice: 29000,
    collection: 'juliet',
    category: 'Gifts & Special Collections',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80'
    ],
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 37,
    featured: false,
    isNewArrival: true,
    tags: ['Jewelry Box', 'Musical Box', 'Keepsake', 'Love Letter'],
    specifications: { Material: 'Piano Lacquer Finish over Solid Wood', Movement: '18-Note Mechanical Chime', Interior: 'Anti-Tarnish Velvet Lining with Secret Drawer' },
    romanticNote: 'Tuck your love letter inside the secret drawer before giving it to her.',
    deliveryEstimate: '1-2 Days Islandwide',
    createdAt: '2026-02-16T10:00:00Z',
  },
];
