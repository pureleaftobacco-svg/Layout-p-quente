
export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  isNew?: boolean;
  discount?: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
}
