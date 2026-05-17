export interface CoffeePrice {
  size: string;
  price: number;
}

export interface Coffee {
  id: string;
  name: string;
  description: string;
  roast: string;
  type: 'coffee' | 'beans';
  category: string;
  image: any; // supports require() and { uri: '' }
  ingredients: string[];
  ratings: number;
  reviewCount: number;
  prices: CoffeePrice[];
  averagePrice: number;
  origin?: string;
}

export interface CartItem {
  id: string;
  name: string;
  description: string;
  roast: string;
  type: 'coffee' | 'beans';
  category: string;
  image: any;
  ingredients: string[];
  ratings: number;
  reviewCount: number;
  prices: CoffeePrice[];
  averagePrice: number;
  origin?: string;
  selectedSize: string;
  selectedPrice: number;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'delivered' | 'cancelled';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: string;
}