export type Category = 'Tops' | 'Bottoms' | 'Outerwear' | 'Shoes' | 'Accessories';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number; // USD base price
  originalPrice?: number;
  image: string; // path to generated image OR 'svg:<variant>' for bespoke vector flat-lay
  svgVariant?: 'butterfly-tee' | 'cargo-pants' | 'fur-jacket' | 'rose-shades' | 'star-sneakers';
  sizes: string[];
  rating: number;
  soldCount: number;
  condition: string;
  eraTag: string;
  description: string;
  isTrending?: boolean;
}

export interface Creator {
  id: string;
  name: string;
  handle: string;
  followers: string;
  avatarVariant: 'pink' | 'lavender' | 'chrome' | 'berry';
  bio: string;
  styleTip: string;
  specialty: string;
}

export interface Y2KEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  spotsLeft: number;
  bannerVariant: 'thrift' | 'styling' | 'charms';
  description: string;
}

export const HERO_BANNER_IMAGE = '/src/assets/images/y2k_hero_banner_1797232430404.jpg';

export const products: Product[] = [
  {
    id: 'y2k-star-lace-top',
    name: 'Y2K Star Lace Top',
    category: 'Tops',
    price: 38,
    originalPrice: 52,
    image: '/src/assets/images/y2k_star_lace_top_1797232430337.jpg',
    sizes: ['S', 'M', 'L'],
    rating: 4.9,
    soldCount: 2300,
    condition: 'Deadstock Vintage',
    eraTag: '2002 Archival',
    description:
      'Ribbed cream camisole trimmed with blush eyelash lace and a hand-pressed rhinestone star emblem. Stretchy cotton-blend knit hugs cleanly without losing shape.',
    isTrending: true,
  },
  {
    id: 'vintage-denim-skirt',
    name: 'Vintage Belted Denim Skirt',
    category: 'Bottoms',
    price: 54,
    originalPrice: 72,
    image: '/src/assets/images/y2k_denim_skirt_1797232429672.jpg',
    sizes: ['S', 'M', 'L'],
    rating: 4.8,
    soldCount: 1640,
    condition: 'Curated Thrift · A+',
    eraTag: '2003 Street',
    description:
      'Low-rise washed indigo mini skirt with subtle whiskering, frayed hem, and a removable distressed leather belt with brushed silver hardware.',
    isTrending: true,
  },
  {
    id: 'bubblegum-velour-hoodie',
    name: 'Bubblegum Velour Star Hoodie',
    category: 'Outerwear',
    price: 68,
    originalPrice: 88,
    image: '/src/assets/images/y2k_velour_hoodie_1797232431637.jpg',
    sizes: ['S', 'M', 'L'],
    rating: 4.9,
    soldCount: 1890,
    condition: 'Mint Vintage',
    eraTag: '2004 Lounge',
    description:
      'Plush bubblegum-pink cotton velour cropped zip hoodie finished with a signature metallic star zipper pull and snug ribbed cuffs.',
    isTrending: true,
  },
  {
    id: 'chrome-crescent-bag',
    name: 'Chrome Crescent Buckle Bag',
    category: 'Accessories',
    price: 45,
    originalPrice: 60,
    image: '/src/assets/images/y2k_chrome_bag_1797232430701.jpg',
    sizes: ['One Size'],
    rating: 4.9,
    soldCount: 3120,
    condition: 'Archival Reissue',
    eraTag: '2001 Cyber',
    description:
      'Liquid-chrome vegan leather shoulder bag featuring twin buckled cargo pockets, grommet-adjustable strap, and satin pink interior lining.',
    isTrending: true,
  },
  {
    id: 'cream-platform-boots',
    name: 'Cream Go-Go Platform Boots',
    category: 'Shoes',
    price: 112,
    originalPrice: 145,
    image: '/src/assets/images/y2k_platform_boots_1797232432765.jpg',
    sizes: ['S', 'M', 'L'],
    rating: 4.7,
    soldCount: 840,
    condition: 'Curated Vintage · A',
    eraTag: '2000 Pop',
    description:
      'Glossy vanilla patent knee-high boots set on a comfortable 7cm lugged block heel with silver ankle and cuff buckle straps.',
    isTrending: true,
  },
  {
    id: 'butterfly-mesh-tee',
    name: 'Butterfly Mesh Baby Tee',
    category: 'Tops',
    price: 32,
    originalPrice: 44,
    image: '',
    svgVariant: 'butterfly-tee',
    sizes: ['S', 'M', 'L'],
    rating: 4.8,
    soldCount: 1410,
    condition: 'Curated Thrift · A+',
    eraTag: '2001 Glitter',
    description:
      'Sheer-lined lavender baby tee with lettuce-edge hem and iridescent silver foil butterfly print across the chest.',
    isTrending: false,
  },
  {
    id: 'cargo-parachute-pants',
    name: 'Low-Rise Cargo Parachute Pants',
    category: 'Bottoms',
    price: 74,
    originalPrice: 95,
    image: '',
    svgVariant: 'cargo-pants',
    sizes: ['S', 'M', 'L'],
    rating: 4.7,
    soldCount: 980,
    condition: 'Deadstock Vintage',
    eraTag: '2003 Skate',
    description:
      'Relaxed pearl-gray nylon parachute cargos with contrast blush drawcords, pleated knee darts, and snap-flap utility pockets.',
    isTrending: false,
  },
  {
    id: 'faux-fur-cropped-jacket',
    name: 'Faux Fur Trim Cropped Jacket',
    category: 'Outerwear',
    price: 118,
    originalPrice: 158,
    image: '',
    svgVariant: 'fur-jacket',
    sizes: ['S', 'M', 'L'],
    rating: 5.0,
    soldCount: 620,
    condition: 'Rare Collector Find',
    eraTag: '2002 Runway',
    description:
      'Soft rose-suede cropped Moto jacket trimmed with plush lilac faux shearling along the collar and cuffs.',
    isTrending: false,
  },
  {
    id: 'rimless-rose-shades',
    name: 'Rimless Rose Tinted Shades',
    category: 'Accessories',
    price: 28,
    originalPrice: 38,
    image: '',
    svgVariant: 'rose-shades',
    sizes: ['One Size'],
    rating: 4.8,
    soldCount: 2750,
    condition: 'Deadstock 2000s',
    eraTag: '2000 Pop',
    description:
      'Frameless gradient rose-tint shield sunglasses with sculpted silver temple arms and UV400 lenses.',
    isTrending: true,
  },
  {
    id: 'chunky-star-sneakers',
    name: 'Chunky Chrome Star Sneakers',
    category: 'Shoes',
    price: 96,
    originalPrice: 120,
    image: '',
    svgVariant: 'star-sneakers',
    sizes: ['S', 'M', 'L'],
    rating: 4.8,
    soldCount: 730,
    condition: 'Curated Thrift · A',
    eraTag: '2004 Skater',
    description:
      'Oversized padded skate silhouette in blush suede and reflective silver mesh overlays with wide marshmallow laces.',
    isTrending: false,
  },
];

export const creators: Creator[] = [
  {
    id: 'cr-1',
    name: 'Mina Park',
    handle: '@minay2k',
    followers: '24.8k',
    avatarVariant: 'pink',
    bio: 'Archival 2000s stylist curating affordable baby tees & low-rise denim pairings.',
    styleTip: 'Balance a lacy fitted cami with chunky silver hardware or wide cargos so the look feels effortless, not costume-y.',
    specialty: 'Cyber Pop & Lace',
  },
  {
    id: 'cr-2',
    name: 'Sora Takahashi',
    handle: '@sorachrome',
    followers: '18.2k',
    avatarVariant: 'chrome',
    bio: 'Harajuku-inspired thrift hunter obsessed with metallic bags and platform boots.',
    styleTip: 'Repeat one metallic accent twice—like chrome sunglasses paired with a crescent buckle bag—to tie pastel layers together.',
    specialty: 'Metallic Street',
  },
  {
    id: 'cr-3',
    name: 'Tessa Aurelia',
    handle: '@tessavelour',
    followers: '31.4k',
    avatarVariant: 'lavender',
    bio: 'Vintage velour collector helping shoppers nail true Y2K sizing without guesswork.',
    styleTip: 'Size up on cropped zip hoodies if you want that relaxed 2004 slouch over low-rise skirts.',
    specialty: 'Velour & Cozy Y2K',
  },
  {
    id: 'cr-4',
    name: 'Nadia Cruz',
    handle: '@nadia00s',
    followers: '12.9k',
    avatarVariant: 'berry',
    bio: 'DIY rhinestone customizer & weekend flea-market host.',
    styleTip: 'Swap out standard shoelaces for satin ribbon or add star clips to instantly refresh thrifted denim.',
    specialty: 'DIY & Upcycled',
  },
];

export const events: Y2KEvent[] = [
  {
    id: 'ev-1',
    title: 'Y2KLOSET Pop-Up Thrift Market',
    date: 'Sat, Dec 20',
    time: '11:00 – 19:00',
    location: 'Kemang Loft Studio, Jakarta',
    spotsLeft: 14,
    bannerVariant: 'thrift',
    description: 'Browse 400+ hand-picked archival 2000s tops, denim, and chrome bags under $50 with live try-on racks.',
  },
  {
    id: 'ev-2',
    title: 'DIY Rhinestone & Charm Bar Workshop',
    date: 'Sun, Dec 28',
    time: '14:00 – 17:00',
    location: 'Senopati Creative Hub',
    spotsLeft: 8,
    bannerVariant: 'charms',
    description: 'Bring a vintage baby tee or flip-phone case and customize it with crystals, star patches, and beaded charms.',
  },
  {
    id: 'ev-3',
    title: '2000s Capsule Mix & Match Styling Session',
    date: 'Sat, Jan 3',
    time: '15:00 – 18:00',
    location: 'Online Live Lookbook + Q&A',
    spotsLeft: 32,
    bannerVariant: 'styling',
    description: 'Live fit clinic with Mina & Tessa covering low-rise measurements, layering proportions, and budget thrifting.',
  },
];

export const sizeChartData = [
  { size: 'S', us: '0–2', bust: '80–85 cm', waist: '62–67 cm', hip: '86–91 cm', shoe: 'EU 36–37' },
  { size: 'M', us: '4–6', bust: '86–91 cm', waist: '68–73 cm', hip: '92–97 cm', shoe: 'EU 38–39' },
  { size: 'L', us: '8–10', bust: '92–98 cm', waist: '74–80 cm', hip: '98–104 cm', shoe: 'EU 40–41' },
];
