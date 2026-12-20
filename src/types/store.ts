export interface Product {
  id: string;
  name: string;
  size: string;
  volumeLitres: number;
  price: number;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  featuredTag?: string;
}

export interface ContactLine {
  label: string;
  display: string;
  raw: string;
  whatsappNumber: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: 'sprout' | 'shieldCheck' | 'flame' | 'feather' | 'utensils' | 'award';
}

export interface RecipeItem {
  id: string;
  title: string;
  category: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  summary: string;
  ingredients: string[];
  steps: string[];
}

export type InfoModalTopic =
  | 'story'
  | 'faq'
  | 'shipping'
  | 'returns'
  | 'privacy'
  | 'terms'
  | null;
