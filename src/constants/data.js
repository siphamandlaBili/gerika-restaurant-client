import images from './images';

const wines = [
  {
    title: 'Klein Constantia Sauvignon Blanc',
    price: 'R340',
    tags: 'Western Cape | Bottle',
  },
  {
    title: 'Kanonkop Pinotage',
    price: 'R420',
    tags: 'Stellenbosch | Bottle',
  },
  {
    title: 'Boschendal Chardonnay',
    price: 'R280',
    tags: 'Franschhoek | 750 ml',
  },
  {
    title: 'Castle Lite',
    price: 'R35',
    tags: 'SA | 440 ml',
  },
  {
    title: 'Windhoek Lager',
    price: 'R38',
    tags: 'Namibia | 440 ml',
  },
];

const cocktails = [
  {
    title: 'Rooibos Mojito',
    price: 'R85',
    tags: 'White rum | Rooibos tea | Mint | Lime | Soda',
  },
  {
    title: 'Amarula Cream',
    price: 'R65',
    tags: 'Amarula | Vanilla ice cream | Cinnamon',
  },
  {
    title: 'Cape Malay Gimlet',
    price: 'R75',
    tags: 'Gin | Lime juice | Cardamom syrup | Mint',
  },
  {
    title: 'Bokmakirie',
    price: 'R95',
    tags: 'Brandy | Amarula | Honey | Lemon zest',
  },
  {
    title: 'Springbok Spritz',
    price: 'R80',
    tags: 'Gin | Fynbos bitters | Tonic | Cucumber',
  },
];

const awards = [
  {
    imgUrl: images.award02,
    title: 'Eat Out Restaurant Awards',
    subtitle: 'Best Fine Dining Experience in Cape Town',
  },
  {
    imgUrl: images.award01,
    title: 'Kanna Award',
    subtitle: 'Excellence in South African Cuisine',
  },
  {
    imgUrl: images.award05,
    title: 'SA Tourism Welcome',
    subtitle: 'Outstanding Hospitality Standards',
  },
  {
    imgUrl: images.award03,
    title: 'Boschendal Chef Award',
    subtitle: 'Innovation in Local Ingredients',
  },
];

const starters = [
  {
    title: 'Cape Malay Samosas',
    price: 'R85',
    tags: 'Spiced lamb mince | Apricot chutney | Mint yogurt',
  },
  {
    title: 'Snoek Pâté',
    price: 'R75',
    tags: 'Smoked snoek | Cream cheese | Melba toast | Pickled onions',
  },
  {
    title: 'Biltong Carpaccio',
    price: 'R95',
    tags: 'Thinly sliced kudu biltong | Rocket | Parmesan | Lemon oil',
  },
  {
    title: 'Boerewors Sliders',
    price: 'R90',
    tags: 'Mini boerewors patties | Chakalaka relish | Potato buns',
  },
  {
    title: 'Springbok Tartare',
    price: 'R120',
    tags: 'Raw springbok | Quail egg | Capers | Rooibos reduction',
  },
];

const mains = [
  {
    title: 'Karoo Lamb Shank',
    price: 'R285',
    tags: 'Slow braised | Rosemary | Sweet potato mash | Red wine jus',
  },
  {
    title: 'Cape Town Line Fish',
    price: 'R245',
    tags: 'Daily catch | Lemon butter | Seasonal vegetables | Quinoa',
  },
  {
    title: 'Ostrich Fillet',
    price: 'R295',
    tags: 'Grilled ostrich | Wild mushroom sauce | Roasted beetroot',
  },
  {
    title: 'Wagyu Sirloin',
    price: 'R385',
    tags: 'Premium South African beef | Herb crust | Potato gratin',
  },
  {
    title: 'Bobotie Wellington',
    price: 'R235',
    tags: 'Traditional spiced mince | Puff pastry | Yellow rice | Chutney',
  },
];

const steaks = [
  {
    title: 'Ribeye Steak 300g',
    price: 'R320',
    tags: 'Grass-fed beef | Garlic butter | Choice of sides',
  },
  {
    title: 'T-Bone Steak 400g',
    price: 'R365',
    tags: 'Prime cut | Bone marrow butter | Grilled vegetables',
  },
  {
    title: 'Fillet Steak 250g',
    price: 'R295',
    tags: 'Tender beef fillet | Pepper sauce | Roasted potatoes',
  },
  {
    title: 'Tomahawk Steak 800g',
    price: 'R685',
    tags: 'Premium cut for sharing | Sea salt | Traditional sides',
  },
  {
    title: 'Rump Steak 300g',
    price: 'R245',
    tags: 'Aged beef | Herb butter | Sweet potato fries',
  },
];

const desserts = [
  {
    title: 'Malva Pudding',
    price: 'R65',
    tags: 'Traditional sponge | Apricot jam | Custard | Vanilla ice cream',
  },
  {
    title: 'Milk Tart Cheesecake',
    price: 'R75',
    tags: 'Cinnamon crust | Creamy filling | Honeybush tea reduction',
  },
  {
    title: 'Amarula Crème Brûlée',
    price: 'R80',
    tags: 'Rich custard | Caramelized sugar | Shortbread biscuit',
  },
  {
    title: 'Koeksisters Ice Cream',
    price: 'R70',
    tags: 'House-made ice cream | Syrup drizzle | Coconut flakes',
  },
];

export default { wines, cocktails, awards, starters, mains, steaks, desserts };
