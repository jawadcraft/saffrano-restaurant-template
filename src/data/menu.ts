import type { CategoryId, Dish } from '../types'

export const menuCategories: { id: CategoryId; label: string; note: string }[] = [
  { id: 'beginning', label: 'To begin', note: 'Small plates, warm from the tandoor' },
  { id: 'sea', label: 'From the sea', note: 'Oysters, shellfish and line-caught fish' },
  { id: 'land', label: 'From the land', note: 'Aged, ember-roasted and glazed' },
  { id: 'garden', label: 'From the garden', note: 'Roots, leaves and the winter store' },
  { id: 'sweet', label: 'To finish', note: 'Apricot, rabri and dark chocolate' },
]

export const dishes: Dish[] = [
  {
    slug: 'gougeres-comte-truffle-honey',
    name: 'Kashmiri Choux, Truffle Honey',
    category: 'beginning',
    price: 1450,
    description: 'Warm choux, aged cheddar, a thread of truffle honey and Kashmiri chilli. Three bites, and the evening begins.',
    longDescription:
      'They come to the table in a small stoneware dish, still breathing heat. The choux is made twice a day with cultured butter from a farm in Sahiwal; the cheddar is aged for eighteen months and folded through the dough in generous shards. A spoon of honey warmed with winter truffle and a pinch of Kashmiri chilli is drawn alongside — never over. Eat them with your fingers. We do.',
    image: 'dish-gougeres',
    imageAlt: 'Warm choux puffs with truffle honey on a stoneware plate',
    ingredients: ['Cultured butter', 'Aged cheddar', 'Heritage wheat', 'Winter truffle', 'Wildflower honey', 'Kashmiri chilli'],
    allergens: ['Gluten', 'Milk', 'Egg'],
    dietary: [],
    pairing: { name: 'Kashmiri chai, saffron & almond', producer: 'Saffrano pantry', notes: 'Cream, saffron, warm spice.', price: 950 },
    chefNote: 'The first plate should feel like an arrival. Warm, generous, and gone too quickly.',
    story:
      'The choux has been on the menu since our first week in 2016. It survived a fire, two refurbishments and a change of flour. We have stopped trying to improve it.',
    season: 'All year',
    available: true,
  },
  {
    slug: 'sourdough-cultured-butter-seaweed-salt',
    name: 'Sourdough Naan, Cultured Butter & Kalonji',
    category: 'beginning',
    price: 950,
    description: 'A two-day naan, hand-churned butter and salt gathered from the shallows of Gwadar.',
    longDescription:
      'Our naan is built on a starter we call Hilda, born in the first kitchen in 2016. The dough is fermented for twenty-eight hours and baked against the wall of the tandoor as service begins. It is served with butter churned in-house each morning and a pinch of seaweed salt, dried and smoked over oak.',
    image: 'bread',
    imageAlt: 'A blistered naan with cultured butter and black seeds',
    ingredients: ['Heritage wheat', 'Kalonji', 'Sea salt', 'Cultured cream', 'Sugar kelp'],
    allergens: ['Gluten', 'Milk'],
    dietary: ['vegetarian'],
    pairing: { name: 'Salted lassi, roasted cumin', producer: 'Saffrano pantry', notes: 'Yogurt, cumin, sea salt.', price: 850 },
    chefNote: 'Hospitality is a warm naan. Everything else is detail.',
    story:
      'Hilda, the starter, is older than some of our cooks. She is fed twice a day, kept at eighteen degrees, and has travelled between three kitchens.',
    season: 'All year',
    available: true,
  },
  {
    slug: 'oyster-sea-buckthorn-oscietra',
    name: 'Balochi Oyster, Sea Buckthorn & Oscietra',
    category: 'sea',
    price: 2850,
    description: 'Oyster from the Balochistan coast, frozen sea buckthorn, Oscietra caviar. Cold, bright, and only slightly wicked.',
    longDescription:
      'The oyster is opened to order and dressed with a granita of sea buckthorn picked in October in Gilgit-Baltistan. Oscietra caviar adds weight and a quiet saltiness; a few drops of cold-pressed rapeseed oil bind it. It is served on crushed ice in a gilt-edged bowl. We recommend eating this with a glass of something austere.',
    image: 'dish-oyster',
    imageAlt: 'A Balochi oyster with caviar served over ice in a cut-glass bowl',
    ingredients: ['Balochi oyster no. 3', 'Sea buckthorn', 'Oscietra caviar', 'Rapeseed oil', 'Lemon', 'Edible flower'],
    allergens: ['Molluscs', 'Fish'],
    dietary: ['gluten-free', 'dairy-free', 'signature'],
    pairing: { name: 'Sea buckthorn & white tea', producer: 'Saffrano pantry', notes: 'Citrus, mineral, clean finish.', price: 1450 },
    chefNote: 'Cold, bright, and a little indulgent. The sea, in one spoonful.',
    story:
      'We take oysters from the Balochistan coast between September and April, when the water is coldest and the flesh is at its sweetest. The sea buckthorn is frozen at the moment of picking so the acidity stays sharp through the winter.',
    season: 'Autumn & winter',
    available: true,
    signature: true,
  },
  {
    slug: 'scallop-lovage-brown-butter',
    name: 'Balochi Scallop, Lovage & Brown Butter',
    category: 'sea',
    price: 2950,
    description: 'Hand-dived scallop, lovage emulsion, nutty brown butter and toasted rye.',
    longDescription:
      'The scallop is seared hard on the plancha and finished with a spoon of brown butter, so the edges caramelise but the centre stays glassy. Lovage from the herb garden is blanched and emulsified with its own stems; toasted rye adds a dry, malty crunch. It is a plate that tastes of the Balochistan coast in February.',
    image: 'dish-scallop',
    imageAlt: 'Seared scallop on lovage emulsion, plated on pale porcelain',
    ingredients: ['Hand-dived scallop', 'Lovage', 'Cultured butter', 'Rye', 'Lemon', 'Fleur de sel'],
    allergens: ['Molluscs', 'Milk', 'Gluten'],
    dietary: ['new'],
    pairing: { name: 'Pomegranate & rose sherbet', producer: 'Saffrano pantry', notes: 'Rose, pomegranate, bright acid.', price: 1550 },
    chefNote: 'We wait for the scallops to arrive alive. If they do not, we do not serve them.',
    story:
      'Our scallops are dived by a father and son on the Balochistan coast. They send us four kilos at a time, three times a week, and we build the menu around what the sea gives us.',
    season: 'Winter',
    available: true,
  },
  {
    slug: 'arctic-char-roe-buttermilk',
    name: 'Hunza Trout, Roe & Buttermilk',
    category: 'sea',
    price: 2650,
    description: 'Lightly smoked trout, buttermilk, dill oil and a spoonful of pearls.',
    longDescription:
      'The trout is cured in sea salt and cold-smoked over applewood for four hours, then brought to room temperature — never cold, never cooked. Buttermilk is set with a little rennet into a soft curd; dill oil and a spoon of trout roe finish the plate. It arrives looking almost like a landscape.',
    image: 'dish-char',
    imageAlt: 'Hunza trout with dill and roe plated at the restaurant table',
    ingredients: ['Hunza trout', 'Buttermilk', 'Dill', 'Trout roe', 'Sea salt', 'Applewood'],
    allergens: ['Fish', 'Milk'],
    dietary: ['gluten-free'],
    pairing: { name: 'Smoked apricot & pine', producer: 'Saffrano pantry', notes: 'Apricot, smoke, resin.', price: 1250 },
    chefNote: 'Smoke should season a dish, never announce it.',
    story:
      'The trout comes from a spring-fed farm in Hunza that recycles its water and feeds the fish on locally grown rapeseed. It is the only farmed fish we serve.',
    season: 'Winter',
    available: true,
  },
  {
    slug: 'turbot-cauliflower-seaweed-butter',
    name: 'Indus Sole, Cauliflower & Seaweed Butter',
    category: 'sea',
    price: 3250,
    description: 'Sole on the bone, roasted cauliflower, seaweed butter and brown crab.',
    longDescription:
      'A portion of sole, cooked on the bone in brown butter, is spooned with a sauce made from roasted cauliflower and a little brown crab. The seaweed butter is whipped with sugar kelp and sea lettuce from the shallows. It is a rich plate, cut through with a squeeze of bitter orange.',
    image: 'dish-turbot',
    imageAlt: 'Indus sole with cauliflower and sauce',
    ingredients: ['Indus sole', 'Cauliflower', 'Brown crab', 'Sugar kelp', 'Sea lettuce', 'Bitter orange'],
    allergens: ['Fish', 'Crustaceans', 'Milk'],
    dietary: ['gluten-free'],
    pairing: { name: 'Green cardamom & lime soda', producer: 'Saffrano pantry', notes: 'Cardamom, lime, long finish.', price: 1150 },
    chefNote: 'Cook it on the bone. Always on the bone.',
    story:
      'Sole is landed at Gwadar and sent north on ice. It arrives with the head on, which means we can use every part: bones for the sauce, cheeks for the staff meal, and the collar for a late-night snack.',
    season: 'Winter',
    available: true,
  },
  {
    slug: 'aged-duck-quince-juniper',
    name: 'Aged Duck, Aloo Bukhara & Juniper',
    category: 'land',
    price: 3950,
    description: 'Twenty-one-day duck, aloo bukhara, juniper and a sauce made from its own bones.',
    longDescription:
      'The duck is aged for twenty-one days in our drying room, then roasted slowly over embers. It rests for as long as it cooked. On the plate: sliced breast, a glazed leg, aloo bukhara cooked in its own juice, and a sauce reduced from bones, juniper and a splash of pomegranate molasses. Nothing on the plate is accidental.',
    image: 'dish-duck',
    imageAlt: 'Sliced aged duck with aloo bukhara and sauce',
    ingredients: ['Aged duck', 'Aloo bukhara', 'Juniper', 'Pomegranate molasses', 'Duck liver', 'Thyme'],
    allergens: ['Sulphites'],
    dietary: ['gluten-free', 'signature'],
    pairing: { name: 'Quince & black tea', producer: 'Saffrano pantry', notes: 'Quince, tannin, spice.', price: 1350 },
    chefNote: 'Age it longer than feels comfortable. Duck reveals itself in the last week.',
    story:
      'We began ageing duck in 2019, in a small humidity-controlled room behind the spice pantry. It was an experiment that went wrong twice before it went right. The third attempt is still on the menu.',
    season: 'Winter',
    available: true,
    signature: true,
  },
  {
    slug: 'dry-aged-ribeye-bone-marrow-onion',
    name: 'Dry-Aged Beef, Bone Marrow & Onion',
    category: 'land',
    price: 4450,
    description: 'Sixty-day ribeye, bone marrow, black onion and a dark, generous sauce.',
    longDescription:
      'Ribeye from a small herd in Punjab, dry-aged for sixty days and grilled over acacia coals. Bone marrow is whipped into the sauce; black onions are roasted whole in the embers until soft, then peeled and glazed. It is the most direct plate on our menu, and the one guests write to us about.',
    image: 'dish-ribeye',
    imageAlt: 'Dry-aged beef with onions and bone marrow sauce',
    ingredients: ['Dry-aged ribeye', 'Bone marrow', 'Onion', 'Acacia charcoal', 'Aged vinegar', 'Mustard seed'],
    allergens: ['Milk'],
    dietary: ['gluten-free'],
    pairing: { name: 'Tamarind & jaggery', producer: 'Saffrano pantry', notes: 'Tamarind, caramel, anise.', price: 1250 },
    chefNote: 'A steak is not a statement. It is a pleasure. We treat it accordingly.',
    story:
      'The beef comes from a farm of fewer than forty cattle. We buy the whole animal and use every cut; what cannot be served is aged for the staff table.',
    season: 'All year',
    available: true,
  },
  {
    slug: 'charred-leek-hazelnut-aged-cheese',
    name: 'Charred Leek, Hazelnut & Aged Cheese',
    category: 'garden',
    price: 2250,
    description: 'Leeks burned in the embers, hazelnut praline, aged cheese and a sweet onion broth.',
    longDescription:
      'Leeks are buried in the embers until their outer layers blacken; inside, they steam in their own sweetness. We serve them with a praline of roasted hazelnuts, shaved aged cheese and a broth made from charred onion skins. It tastes of smoke, soil and late winter.',
    image: 'dish-charred',
    imageAlt: 'Charred leeks with hazelnut and aged cheese',
    ingredients: ['Leeks', 'Hazelnut', 'Aged cheese', 'Onion', 'Rosemary', 'Seaweed salt'],
    allergens: ['Nuts', 'Milk'],
    dietary: ['vegetarian', 'gluten-free'],
    pairing: { name: 'Charred lemon & mint', producer: 'Saffrano pantry', notes: 'Lemon, mint, salt.', price: 950 },
    chefNote: 'Burn it. The whole flavour of the garden is in the black edges.',
    story:
      'Our leeks come from a market garden outside Swat, where they are harvested after the first frost. The ember oven runs at service temperature all evening; anything that fits goes in.',
    season: 'Winter',
    available: true,
  },
  {
    slug: 'celeriac-coffee-truffle',
    name: 'Celeriac, Coffee & Truffle',
    category: 'garden',
    price: 2350,
    description: 'Celeriac baked in salt, coffee caramel, winter truffle and toasted buckwheat.',
    longDescription:
      'A whole celeriac is baked in a salt crust for four hours, then carved at the pass. Coffee caramel brings bitterness; truffle brings perfume; buckwheat brings a dry, nutty crunch. It is a plate for people who think vegetables are the main event — because, sometimes, they are.',
    image: 'plate-flowers',
    imageAlt: 'A garden plate with edible flowers and vegetables',
    ingredients: ['Celeriac', 'Coffee', 'Winter truffle', 'Buckwheat', 'Cream', 'Salt'],
    allergens: ['Milk'],
    dietary: ['vegetarian', 'gluten-free'],
    pairing: { name: 'Coffee & cardamom', producer: 'Saffrano pantry', notes: 'Coffee, cardamom, clean finish.', price: 950 },
    chefNote: 'The best thing you can do to celeriac is leave it alone for four hours.',
    story:
      'This dish began as a staff meal. It was too good to keep downstairs. The salt crust is broken open at the table, which is the only theatrical thing we allow ourselves.',
    season: 'Winter',
    available: true,
  },
  {
    slug: 'sea-buckthorn-tart-brown-butter-marigold',
    name: 'Apricot & Saffron Tart, Rabri',
    category: 'sweet',
    price: 1450,
    description: 'A crisp tart with Hunza apricot, saffron curd, rabri and marigold.',
    longDescription:
      'The tart shell is thin enough to see light through. Inside, a curd of Hunza apricot and saffron is set just until it holds; rabri is spooned on top. Marigold petals are scattered last. It is sharp, buttery and the colour of a winter sunset.',
    image: 'dish-sea-buckthorn',
    imageAlt: 'An apricot and saffron tart with rabri and a crisp tuile',
    ingredients: ['Hunza apricot', 'Saffron', 'Egg', 'Heritage wheat', 'Marigold', 'Rabri'],
    allergens: ['Gluten', 'Milk', 'Egg'],
    dietary: ['vegetarian'],
    pairing: { name: 'Apricot & saffron', producer: 'Saffrano pantry', notes: 'Apricot, honey, acidity.', price: 850 },
    chefNote: 'Winter needs a little acid. This is the plate that ends the evening properly.',
    story:
      'Apricots grow in the high valleys of Hunza. We buy what we can in early autumn and freeze it; the last batch carries us to the end of February.',
    season: 'Autumn & winter',
    available: true,
    signature: true,
  },
  {
    slug: 'buttermilk-pine-honey',
    name: 'Rabri, Apricot & Honey',
    category: 'sweet',
    price: 1350,
    description: 'Rabri ice, apricot caramel, honeycomb and a warm rye crumb.',
    longDescription:
      'Rabri is frozen slowly so it stays soft, then served over apricot caramel and a warm crumb of rye. Honeycomb is made to order and shatters at the table. It is a quiet dessert, with a long, resinous finish.',
    image: 'dish-buttermilk',
    imageAlt: 'Rabri dessert with apricot and cream',
    ingredients: ['Rabri', 'Apricot', 'Honey', 'Rye', 'Cream', 'Egg'],
    allergens: ['Milk', 'Gluten', 'Egg'],
    dietary: ['vegetarian'],
    pairing: { name: 'Pine & honey', producer: 'Saffrano pantry', notes: 'Pine, honey, apricot.', price: 850 },
    chefNote: 'A dessert can be cold and still feel like a welcome.',
    story:
      'Pine shoots are collected in May, when they are still soft, and steeped in sugar for a syrup we keep all year. The honey comes from hives on the roof of our Karachi restaurant.',
    season: 'All year',
    available: true,
  },
  {
    slug: 'dark-chocolate-rye-smoked-cream',
    name: 'Dark Chocolate, Rye & Smoked Cream',
    category: 'sweet',
    price: 1550,
    description: 'Seventy-two percent chocolate, toasted rye, smoked cream and a little sea salt.',
    longDescription:
      'A thin disc of chocolate ganache sits over toasted rye, smoked cream and a pinch of sea salt. The chocolate is from a small maker in Lahore who roasts beans in small batches; the smoke comes from applewood. It is dark, savoury and not quite as sweet as you expect.',
    image: 'dish-chocolate',
    imageAlt: 'Dark chocolate dessert with toasted crumble',
    ingredients: ['Dark chocolate', 'Rye', 'Cream', 'Applewood smoke', 'Sea salt'],
    allergens: ['Milk', 'Gluten'],
    dietary: ['vegetarian'],
    pairing: { name: 'Cocoa & cherry', producer: 'Saffrano pantry', notes: 'Cocoa, cherry, mountain herbs.', price: 750 },
    chefNote: 'The last bite should leave you wanting one more evening.',
    story:
      'This dessert was written the week our pastry chef, Tobias, joined in 2020. It has not changed since. He says changing it would be like rewriting a good ending.',
    season: 'All year',
    available: true,
  },
]

export interface TastingMenu {
  slug: string
  name: string
  courses: number
  price: number
  pairing: number
  description: string
  includes: string[]
  note: string
}

export const tastingMenus: TastingMenu[] = [
  {
    slug: 'ember',
    name: 'Ember',
    courses: 7,
    price: 12500,
    pairing: 4500,
    description: 'The essential Saffrano. Seven courses drawn from the fire, the sea and the winter garden.',
    includes: ['Kashmiri choux', 'Balochi oyster & caviar', 'Hunza trout', 'Celeriac', 'Aged duck', 'Apricot tart', 'Petits fours'],
    note: 'Served Tuesday to Sunday, 18:30–22:00.',
  },
  {
    slug: 'solstice',
    name: 'Solstice',
    courses: 11,
    price: 18500,
    pairing: 6500,
    description: 'The long evening. Eleven courses, including the dishes that rarely leave the kitchen.',
    includes: ['The full winter menu', 'Extra pantry course', 'Dry-aged beef & bone marrow', 'Cheese trolley', 'Two desserts', 'Petits fours'],
    note: 'Allow three and a half hours. Served in the main room.',
  },
  {
    slug: 'terroir',
    name: 'Terroir',
    courses: 9,
    price: 9500,
    pairing: 3500,
    description: 'A vegetable-led menu built from the market garden, with two optional dairy courses.',
    includes: ['Charred leek', 'Celeriac & truffle', 'Winter squash', 'Aged cheese', 'Rabri & apricot', 'Petits fours'],
    note: 'Vegan version available with 48 hours notice.',
  },
]

export const seasonal = {
  name: 'Sardiyan',
  season: 'Winter 2026 / 27',
  availableFrom: '2026-12-01',
  availableTo: '2027-02-28',
  intro:
    'The winter table is built around embers, roots and the cold pantry. It is the season we cook most quietly: fewer ingredients, longer methods, deeper flavour.',
  courses: [
    { no: 'I', title: 'Kashmiri choux & truffle honey', dish: 'gougeres-comte-truffle-honey' },
    { no: 'II', title: 'Balochi oyster, sea buckthorn & Oscietra', dish: 'oyster-sea-buckthorn-oscietra' },
    { no: 'III', title: 'Sourdough naan, cultured butter & kalonji', dish: 'sourdough-cultured-butter-seaweed-salt' },
    { no: 'IV', title: 'Balochi scallop, lovage & brown butter', dish: 'scallop-lovage-brown-butter' },
    { no: 'V', title: 'Charred leek, hazelnut & aged cheese', dish: 'charred-leek-hazelnut-aged-cheese' },
    { no: 'VI', title: 'Indus sole, cauliflower & seaweed butter', dish: 'turbot-cauliflower-seaweed-butter' },
    { no: 'VII', title: 'Aged duck, aloo bukhara & juniper', dish: 'aged-duck-quince-juniper' },
    { no: 'VIII', title: 'Celeriac, coffee & truffle', dish: 'celeriac-coffee-truffle' },
    { no: 'IX', title: 'Apricot & saffron tart, rabri', dish: 'sea-buckthorn-tart-brown-butter-marigold' },
    { no: 'X', title: 'Dark chocolate, rye & smoked cream', dish: 'dark-chocolate-rye-smoked-cream' },
    { no: 'XI', title: 'Petits fours & the last cup', dish: '' },
  ],
}
