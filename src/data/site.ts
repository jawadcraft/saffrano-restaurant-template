import type { Coupon } from '../types'

export const brand = {
  name: 'Saffrano',
  tagline: 'An evening, considered.',
  email: 'hello@saffrano.pk',
  phone: '+92 42 3577 1234',
  address: '12-C, MM Alam Road, Gulberg III, Lahore 54660, Pakistan',
  instagram: 'https://instagram.com',
  guide: 'Two-time Fine Dining Award · A Green Kitchen',
  founded: 'Lahore · since 2016',
}

export const primaryNav = [
  { label: 'Our story', to: '/story' },
  { label: 'The menu', to: '/menu' },
  { label: 'Journal', to: '/journal' },
  { label: 'Visit', to: '/locations' },
]

export const menuLinks = [
  { label: 'Home', to: '/', index: '01' },
  { label: 'Our story', to: '/story', index: '02' },
  { label: 'Culinary philosophy', to: '/philosophy', index: '03' },
  { label: 'The menu', to: '/menu', index: '04' },
  { label: 'Seasonal menu', to: '/seasonal', index: '05' },
  { label: 'Chef & team', to: '/team', index: '06' },
  { label: 'Gallery', to: '/gallery', index: '07' },
  { label: 'Journal', to: '/journal', index: '08' },
]

export const experienceLinks = [
  { label: 'Reserve a table', to: '/reservations' },
  { label: 'Private dining', to: '/private-dining' },
  { label: 'Catering', to: '/catering' },
  { label: 'Our locations', to: '/locations' },
  { label: 'Order the pantry', to: '/order' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
]

export const coupons: Coupon[] = [
  {
    code: 'WELCOME10',
    type: 'percent',
    value: 10,
    minSubtotal: 0,
    description: '10% off your first pantry order',
    expires: '2027-12-31',
  },
  {
    code: 'FIRE1000',
    type: 'fixed',
    value: 1000,
    minSubtotal: 5000,
    description: 'Rs 1,000 off orders over Rs 5,000',
    expires: '2027-03-31',
  },
  {
    code: 'WINTER15',
    type: 'percent',
    value: 15,
    minSubtotal: 8000,
    description: '15% off the winter table, orders over Rs 8,000',
    expires: '2027-02-28',
  },
  {
    code: 'FREESHIP',
    type: 'shipping',
    value: 250,
    minSubtotal: 0,
    description: 'Complimentary delivery',
    expires: '2027-06-30',
  },
]

export const privateSpaces = [
  {
    slug: 'grain-room',
    name: 'The Grain Room',
    location: 'Lahore',
    seats: '8 – 18 guests',
    price: 'From Rs 12,500 per guest',
    image: 'long-table',
    description:
      'A panelled room above the dining room, with its own entrance, open fire and a long oak table. The original grain chutes are still in the wall. Menus are written for the room, with a house pairing chosen at the table.',
    features: ['Private entrance', 'Open fire', 'Own beverage host', 'Screen and sound system on request'],
  },
  {
    slug: 'cellar',
    name: 'The Vault',
    location: 'Lahore',
    seats: '6 – 10 guests',
    price: 'From Rs 18,000 per guest',
    image: 'bar-warm',
    description:
      'Dinner among four hundred spice jars. A single table in the stone vault, lit by candles, with the chef cooking over a small charcoal hearth at the end of the room. It is the most intimate room we have, and the hardest to book.',
    features: ['Chef’s counter', 'Spice vault tour', 'Bespoke house pairing', 'Available Tuesday – Sunday'],
  },
  {
    slug: 'river-room',
    name: 'The Sea Room',
    location: 'Karachi',
    seats: '10 – 24 guests',
    price: 'From Rs 9,500 per guest',
    image: 'dining-aarhus',
    description:
      'A light-filled room with windows on two sides and a terrace over the Arabian Sea. Suitable for long lunches, presentations and celebrations. The kitchen can serve a seated dinner or a standing menu of canapés.',
    features: ['Sea terrace', 'Natural light', 'Projector', 'Accessible entrance'],
  },
  {
    slug: 'salon',
    name: 'The Salon',
    location: 'Islamabad',
    seats: '6 – 12 guests',
    price: 'From Rs 14,500 per guest',
    image: 'dining-mirror',
    description:
      'A low-lit salon behind the bar, with a mirrored ceiling and a single round table. The menu leans on the north and the spice vault, and the room comes with a dedicated host for the evening.',
    features: ['Dedicated host', 'Sparkling house list', 'Round table', 'Private bar'],
  },
]

export const cateringPackages = [
  {
    name: 'The Morning Table',
    price: 'From Rs 1,850 per guest',
    minimum: '12 guests',
    description: 'Naan, cultured butter, seasonal preserves, fruit, yogurt and coffee, delivered ready to serve.',
    includes: ['Two breads', 'Cultured butter', 'Seasonal preserves', 'Fruit & yogurt', 'Coffee by the litre'],
  },
  {
    name: 'The Long Lunch',
    price: 'From Rs 3,450 per guest',
    minimum: '10 guests',
    description: 'A three-course lunch, delivered cold with simple finishing instructions, or served by our team.',
    includes: ['Three courses', 'Bread & butter', 'Water & glassware', 'Menu cards', 'Optional service team'],
  },
  {
    name: 'The Evening Table',
    price: 'From Rs 5,950 per guest',
    minimum: '8 guests',
    description: 'Our signature canapés, a sharing main and dessert, delivered in linen-lined boxes with house pairings.',
    includes: ['Six canapés per guest', 'Sharing main', 'Dessert', 'House pairing', 'Linen packaging'],
  },
  {
    name: 'The Celebration',
    price: 'From Rs 9,500 per guest',
    minimum: '20 guests',
    description: 'A full event, cooked on site by our team: canapés, seated dinner, beverage service and a dedicated event host.',
    includes: ['On-site kitchen team', 'Four-course dinner', 'Beverage service', 'Event host', 'Table styling'],
  },
]

export const repository = {
  owner: 'jawadiftikhar-dev',
  name: 'saffrano-restaurant-template',
  url: 'https://github.com/jawadiftikhar-dev/saffrano-restaurant-template',
  download: 'https://github.com/jawadiftikhar-dev/saffrano-restaurant-template/archive/refs/heads/main.zip',
  live: 'https://saffrano.jawadiftikhar.com/',
  author: {
    name: 'Jawad Iftikhar',
    url: 'https://www.jawadiftikhar.com',
  },
} as const

export const occasions = [
  'Just dinner',
  'Birthday',
  'Anniversary',
  'Business',
  'Celebration',
  'Other',
]
