export type PageRoute =
  | 'home'
  | 'products'
  | 'builder'
  | 'cart'
  | 'checkout'
  | 'contact'
  | 'product-info';

export type ProductCategory =
  | 'Processor'
  | 'Graphics Card'
  | 'Motherboard'
  | 'Memory'
  | 'Storage'
  | 'Cooling'
  | 'Power Supply'
  | 'Chassis';

export type VisualKind = 'photo' | 'svg-ram' | 'svg-ssd' | 'svg-psu';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductDimensions {
  width: string;
  height: string;
  depth: string;
  weight: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  savingsAmount?: number;
  stockStatus: 'In Stock' | 'Limited Run';
  featured: boolean;
  shortSpec: string;
  description: string;
  image?: string;
  visualKind: VisualKind;
  wattage: number;
  socket?: 'AM5' | 'LGA1851';
  formFactor?: 'ATX' | 'Mid-Tower';
  specs: ProductSpec[];
  dimensions: ProductDimensions;
  highlights: string[];
  inTheBox: string[];
}

export interface BundleDeal {
  id: string;
  title: string;
  subtitle: string;
  productIds: string[];
  bundlePrice: number;
  savingsAmount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BuilderSelection {
  Processor: string;
  Motherboard: string;
  'Graphics Card': string;
  Memory: string;
  Storage: string;
  Cooling: string;
  'Power Supply': string;
  Chassis: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city: string;
  postalCode: string;
  deliveryMethod: 'standard' | 'express';
  paymentMethod: 'card' | 'cod';
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}
