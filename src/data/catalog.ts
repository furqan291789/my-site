import recipeRoastedMealImg from '../assets/images/recipe_roasted_meal_1797791434661.jpg';
import type { BenefitItem, ContactLine, Product, RecipeItem } from '../types/store';

export const BRAND_IMAGES = {
  /** User-uploaded DEA Premium Gold Cooking Oil packaging sheets */
  hero: './assets/aistudio/my_wb__1__8e1ffc57.jpg',
  heroSecondary: './assets/aistudio/my_wb_3a55b059.jpg',
  recipeBanner: recipeRoastedMealImg,
};

export const BRAND_CONTACT = {
  name: 'DEA',
  fullName: 'DEA Premium Gold Cooking Oil',
  company: 'DEA Gold Industries',
  descriptor: 'PREMIUM GOLD COOKING OIL',
  email: 'deagoldindustries3@gmail.com',
  phones: [
    {
      label: 'Line 1 (Primary)',
      display: '0333-4767854',
      raw: '03334767854',
      whatsappNumber: '923334767854',
    },
    {
      label: 'Line 2',
      display: '0331-4361782',
      raw: '03314361782',
      whatsappNumber: '923314361782',
    },
    {
      label: 'Line 3',
      display: '0337-7235835',
      raw: '03377235835',
      whatsappNumber: '923377235835',
    },
  ] satisfies ContactLine[],
  hours: 'Available Daily for Calls & WhatsApp Orders',
  currencyCode: 'PKR',
};

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export const PRODUCTS: Product[] = [
  {
    id: 'dea-1l',
    name: 'DEA Cooking Oil',
    size: '1 Litre',
    volumeLitres: 1,
    price: 550,
    shortDescription:
      'Cold pressed, extra refined sunflower & canola oil in a compact 1-litre bottle for daily cooking.',
    fullDescription:
      'Handy 1-litre transparent bottle displaying DEA Premium Gold Cooking Oil — crafted for everyday stovetop dishes, light frying, and simple home-cooked meals.',
    image: './assets/aistudio/my_wb_3a55b059.jpg',
    imageAlt: 'DEA Premium Gold Cooking Oil 1 Litre bottle packaging sheet showing front, side, and back views',
  },
  {
    id: 'dea-2l',
    name: 'DEA Cooking Oil',
    size: '2 Litres',
    volumeLitres: 2,
    price: 1000,
    shortDescription:
      'Ideal family-sized 2-litre bottle for weekday dinners, curries, sautéing, and everyday meal prep.',
    fullDescription:
      'Our popular 2-litre bottle balances convenient kitchen handling with lasting everyday supply for regular family cooking and baking.',
    image: './assets/aistudio/my_wb__2__4eaf07f1.jpg',
    imageAlt: 'DEA Premium Gold Cooking Oil 2 Litres bottle packaging sheet showing front, side, and back views',
    featuredTag: 'Popular Choice',
  },
  {
    id: 'dea-3l',
    name: 'DEA Cooking Oil',
    size: '3 Litres',
    volumeLitres: 3,
    price: 1500,
    shortDescription:
      'Generous 3-litre pantry pack built for households that cook fresh meals throughout the week.',
    fullDescription:
      'Reliable 3-litre pack of cold pressed sunflower & canola cooking oil designed for active kitchens, hosting, and batch preparation.',
    image: './assets/aistudio/my_wb__3__e908a1b2.jpg',
    imageAlt: 'DEA Premium Gold Cooking Oil 3 Litres bottle packaging sheet showing front, side, and back views',
  },
  {
    id: 'dea-5l',
    name: 'DEA Cooking Oil',
    size: '5 Litres',
    volumeLitres: 5,
    price: 2500,
    shortDescription:
      'Sturdy 5-litre carry-handle jug designed for busy homes, family gatherings, and value refills.',
    fullDescription:
      'Our largest everyday household jug with a ribbed clear grip body and golden carry handle — convenient for family kitchens, events, and bulk orders.',
    image: './assets/aistudio/my_wb__1__8e1ffc57.jpg',
    imageAlt: 'DEA Premium Gold Cooking Oil 5 Litres bottle packaging sheet showing front, side, and back views',
    featuredTag: 'Best Value',
  },
];

export const HERO_HIGHLIGHTS = [
  'Sunflower & Canola Blend',
  'Cold Pressed & Extra Refined',
  'Versatile Everyday Cooking',
  '1L, 2L, 3L & 5L Available',
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'ingredients',
    title: 'Sunflower & Canola Blend',
    description:
      'Crafted from selected sunflower and canola oil for golden clarity and smooth cooking.',
    iconName: 'sprout',
  },
  {
    id: 'production',
    title: 'Quality-Focused Production',
    description:
      'Cold pressed and extra refined by DEA Gold Industries with sealed golden caps.',
    iconName: 'shieldCheck',
  },
  {
    id: 'versatile',
    title: 'Versatile Everyday Cooking',
    description:
      'Well suited for traditional karahi, curries, frying, sautéing, and oven roasting.',
    iconName: 'flame',
  },
  {
    id: 'light',
    title: 'Light Cooking Experience',
    description:
      'Balanced texture that lets your spices, vegetables, and fresh ingredients shine.',
    iconName: 'feather',
  },
  {
    id: 'recipes',
    title: 'Suitable for Different Recipes',
    description:
      'A reliable pantry staple for weekday family dinners, parathas, rice dishes, and baking.',
    iconName: 'utensils',
  },
  {
    id: 'standards',
    title: 'Trusted Pack Sizing',
    description:
      'Available across four convenient sizes from 1 Litre up to the 5 Litre household jug.',
    iconName: 'award',
  },
];

export const RECIPES: RecipeItem[] = [
  {
    id: 'roasted-heirloom-vegetables',
    title: 'Golden Roasted Vegetables & Herb Potatoes',
    category: 'Oven Roasting',
    prepTime: '15 min',
    cookTime: '35 min',
    servings: '4 servings',
    summary:
      'Crisp baby potatoes, heirloom carrots, zucchini rounds, and blistered cherry tomatoes finished with fresh thyme and toasted seeds.',
    ingredients: [
      '3 tbsp DEA Premium Gold Cooking Oil',
      '400 g baby potatoes, halved',
      '1 bunch heirloom carrots, scrubbed',
      '1 medium zucchini, sliced into thick rounds',
      '1 cup cherry tomatoes',
      '4 garlic cloves, unpeeled',
      '2 tbsp toasted sunflower or pumpkin seeds',
      'Fresh thyme, basil leaves, sea salt, and cracked pepper',
    ],
    steps: [
      'Preheat the oven to 200°C (400°F) and line a wide roasting tray.',
      'Toss the halved potatoes and heirloom carrots in 2 tablespoons of DEA cooking oil, salt, and black pepper. Roast for 20 minutes.',
      'Add zucchini rounds, cherry tomatoes, and whole garlic cloves. Drizzle with the remaining tablespoon of oil and roast 15 minutes more until golden at the edges.',
      'Transfer to a warm ceramic platter, scatter with fresh thyme, basil, and toasted seeds, and serve immediately.',
    ],
  },
  {
    id: 'skillet-lemon-chickpeas',
    title: 'Warm Garlic & Spiced Chickpea Skillet',
    category: 'Quick Stovetop',
    prepTime: '10 min',
    cookTime: '12 min',
    servings: '3–4 servings',
    summary:
      'A bright, comforting weekday skillet with lightly crisped chickpeas, fragrant garlic, lemon zest, and chopped garden parsley.',
    ingredients: [
      '2 tbsp DEA Premium Gold Cooking Oil',
      '2 cans (400 g each) chickpeas, rinsed and patted dry',
      '3 cloves garlic, thinly sliced',
      '1 tsp smoked paprika or mild chili powder',
      'Zest of 1 fresh lemon',
      'Handful of flat-leaf parsley or coriander, finely chopped',
      'Salt and freshly ground black pepper',
    ],
    steps: [
      'Warm DEA cooking oil in a wide skillet over medium heat.',
      'Add the dried chickpeas in an even layer and cook undisturbed for 4–5 minutes until lightly golden.',
      'Lower the heat slightly, stir in sliced garlic and spice, and cook 2 minutes until fragrant.',
      'Finish with lemon zest, chopped herbs, and seasoning to taste. Serve warm with flatbread or steamed rice.',
    ],
  },
  {
    id: 'flatbread-skillet-bake',
    title: 'Soft Homemade Skillet Flatbreads',
    category: 'Family Baking',
    prepTime: '20 min',
    cookTime: '15 min',
    servings: '6 flatbreads',
    summary:
      'Tender, golden-spotted flatbreads brushed gently with cooking oil — ideal for everyday family meals and dipping.',
    ingredients: [
      '2 tbsp DEA Premium Gold Cooking Oil, plus extra for brushing',
      '2 cups all-purpose flour',
      '¾ cup warm water',
      '1 tsp fine salt',
      '½ tsp baking powder',
      'Freshly chopped herbs (optional)',
    ],
    steps: [
      'Whisk flour, salt, and baking powder in a mixing bowl. Add warm water and 2 tablespoons of DEA cooking oil, stirring into a soft dough.',
      'Knead gently for 3 minutes until smooth, cover, and rest for 15 minutes.',
      'Divide into 6 pieces and roll each into a thin round on a lightly floured surface.',
      'Cook in a lightly brushed dry skillet over medium-high heat for 60–90 seconds per side until puffed and lightly golden. Brush with a touch of oil while warm.',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What are the prices for DEA Cooking Oil bottle sizes?',
    answer:
      'Our current prices are: 1 Litre for PKR 550, 2 Litres for PKR 1,000, 3 Litres for PKR 1,500, and 5 Litres for PKR 2,500.',
  },
  {
    question: 'How can I place an order directly?',
    answer:
      'Add your preferred bottle sizes to the shopping cart and click "Order via WhatsApp" to send your itemized order straight to DEA Gold Industries on 0333-4767854, 0331-4361782, or 0337-7235835. You can also email deagoldindustries3@gmail.com.',
  },
  {
    question: 'How should I store DEA Premium Gold Cooking Oil?',
    answer:
      'Keep the bottle tightly closed with its golden cap in a cool, dry place away from direct sunlight and heat sources.',
  },
  {
    question: 'Do you support wholesale or bulk family orders?',
    answer:
      'Yes — please contact any of our three official phone/WhatsApp lines or email deagoldindustries3@gmail.com for carton pricing and delivery details.',
  },
];
