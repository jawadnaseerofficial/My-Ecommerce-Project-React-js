export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  category: string;
  image: string;
  description: string;
  inStock: boolean;
  badge?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}
