import type { Product } from '../types'

export const products: Product[] = [
  {
    slug: 'sourdough-cultured-butter',
    name: 'Sourdough Naan & Cultured Butter',
    price: 950,
    category: 'pantry',
    image: 'bread',
    description: 'A whole two-day loaf, baked in the wood oven, with butter churned each morning.',
    longDescription:
      'Our bread is made with heritage wheat, a little rye and a twenty-eight-hour ferment. It is baked in the wood oven at the start of service and packed warm. The cultured butter is churned in-house from cream sourced in Sahiwal, then finished with seaweed salt.',
    details: ['Whole loaf, approx. 750g', 'Butter 150g', 'Baked the morning of collection', 'Best eaten within two days'],
    optionGroups: [
      {
        id: 'size',
        label: 'Size',
        type: 'single',
        required: true,
        choices: [
          { id: 'whole', label: 'Whole loaf', delta: 0 },
          { id: 'half', label: 'Half loaf', delta: -450 },
        ],
      },
    ],
    addons: [
      { id: 'butter', label: 'Extra cultured butter', price: 350 },
      { id: 'salt', label: 'Smoked seaweed salt', price: 450 },
    ],
    badge: 'Baked daily',
  },
  {
    slug: 'cold-pressed-rapeseed-oil',
    name: 'Cold-Pressed Rapeseed Oil',
    price: 1250,
    category: 'pantry',
    image: 'oil',
    description: 'Peppery, golden and pressed in small batches on the plains of Punjab.',
    longDescription:
      'Our house oil is cold-pressed from winter rapeseed grown on the plains of Punjab. It is filtered once and bottled without heat, so the pepper and green notes stay intact. We use it for finishing, never frying — a thread over oysters, a spoon in the butter.',
    details: ['250ml bottle', 'Cold-pressed, unfiltered', 'Harvested July 2026', 'Store away from light'],
    optionGroups: [
      {
        id: 'size',
        label: 'Bottle',
        type: 'single',
        required: true,
        choices: [
          { id: '250', label: '250 ml', delta: 0 },
          { id: '500', label: '500 ml', delta: 850 },
        ],
      },
    ],
    addons: [],
  },
  {
    slug: 'winter-preserves',
    name: 'Winter Preserves',
    price: 850,
    category: 'pantry',
    image: 'harvest',
    description: 'Pear, thyme and sea buckthorn — the taste of the winter table, in a jar.',
    longDescription:
      'A small-batch preserve made from pears grown in our courtyard garden, cooked slowly with sea buckthorn, thyme and a little raw sugar. It is the same preserve we serve with the cheese course, only jarrred in larger quantities.',
    details: ['220g jar', 'No pectin or additives', 'Made in the Saffrano kitchen', 'Refrigerate after opening'],
    optionGroups: [],
    addons: [
      { id: 'set', label: 'Set of three jars', price: 1650 },
    ],
  },
  {
    slug: 'hand-thrown-stoneware-cup',
    name: 'Hand-Thrown Stoneware Cup',
    price: 2200,
    category: 'tableware',
    image: 'ceramics',
    description: 'The cup we use for broth, made by a ceramicist in Karachi — in a warm, oatmeal glaze.',
    longDescription:
      'Each cup is thrown by hand at a small studio in Karachi, using local clay and an oatmeal glaze developed with our kitchen. Sizes vary slightly; no two are identical. The form is designed to hold heat and fit the palm.',
    details: ['Approx. 250ml', 'Hand-thrown stoneware', 'Dishwasher safe', 'Made in Pakistan'],
    optionGroups: [
      {
        id: 'set',
        label: 'Quantity',
        type: 'single',
        required: true,
        choices: [
          { id: 'one', label: 'Single cup', delta: 0 },
          { id: 'two', label: 'Pair', delta: 2200 },
          { id: 'four', label: 'Set of four', delta: 5500 },
        ],
      },
    ],
    addons: [],
    badge: 'Small batch',
  },
  {
    slug: 'cellar-selection',
    name: 'Pomegranate & Rose Sherbet',
    price: 3950,
    category: 'cellar',
    image: 'wine-pour',
    description: 'A bottle of our house sherbet, wrapped in paper, with a handwritten note on what to serve it with.',
    longDescription:
      'A rotating selection from our pantry, chosen each week by our beverage host. You will receive one bottle of house sherbet — pomegranate, rose or sea buckthorn — with a note on the fruit, the spice and the plate it was made for. If you have a preference, leave it in the notes at checkout and we will do our best.',
    details: ['One 750ml bottle', 'Beverage host selection', 'Handwritten tasting note', 'Collect from Lahore or delivered'],
    optionGroups: [
      {
        id: 'style',
        label: 'Flavour',
        type: 'single',
        required: true,
        choices: [
          { id: 'surprise', label: 'Surprise me', delta: 0 },
          { id: 'pomegranate', label: 'Pomegranate', delta: 0 },
          { id: 'rose', label: 'Rose', delta: 0 },
          { id: 'sea-buckthorn', label: 'Sea buckthorn', delta: 0 },
        ],
      },
    ],
    addons: [],
    badge: 'House pour',
  },
  {
    slug: 'saffrano-table-gift',
    name: 'The Saffrano Table',
    price: 8950,
    category: 'gifts',
    image: 'service-canapes',
    description: 'A linen-wrapped gift box: oil, salt, preserve, bread and a bottle of house sherbet.',
    longDescription:
      'Our largest gift box, assembled in the kitchen and wrapped by hand in unbleached linen. It contains a bottle of cold-pressed rapeseed oil, smoked seaweed salt, a jar of winter preserve, a half loaf of sourdough and a bottle of house sherbet. A handwritten card is included.',
    details: ['Linen gift box', 'Five house provisions', 'Handwritten card', 'Available for collection or delivery'],
    optionGroups: [
      {
        id: 'message',
        label: 'Gift note',
        type: 'single',
        required: true,
        choices: [
          { id: 'none', label: 'No note', delta: 0 },
          { id: 'handwritten', label: 'Handwritten note', delta: 450 },
        ],
      },
    ],
    addons: [
      { id: 'wine', label: 'Add a second bottle of sherbet', price: 2950 },
      { id: 'cups', label: 'Add a pair of stoneware cups', price: 2200 },
    ],
    badge: 'Gift',
  },
  {
    slug: 'smoked-seaweed-salt',
    name: 'Smoked Seaweed Salt',
    price: 650,
    category: 'pantry',
    image: 'oyster-table',
    description: 'Sea salt, sugar kelp and a little oak smoke. The finishing touch from our pass.',
    longDescription:
      'We dry sugar kelp from Gwadar, smoke it lightly over oak and fold it through flaky sea salt. It is the salt you will find on the table at Saffrano — bright, savoury and just smoky enough. Use it on eggs, oysters, tomatoes, or the rim of a lemonade.',
    details: ['120g jar', 'Flaky sea salt', 'Smoked over oak', 'Made in Lahore'],
    optionGroups: [],
    addons: [],
  },
]

export const productCategories: { id: string; label: string }[] = [
  { id: 'pantry', label: 'Pantry' },
  { id: 'tableware', label: 'Tableware' },
  { id: 'cellar', label: 'House drinks' },
  { id: 'gifts', label: 'Gifts' },
]
