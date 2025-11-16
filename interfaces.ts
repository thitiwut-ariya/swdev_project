export interface Product {
  id: string;
  name: string;
  sku: string;
  description: string;
  category: string;
  price: number;
  stockQuantity: number;
  unit: string;
  picture: string;
  isActive: boolean;
}

export interface ProductJson {
  success: true;
  count: number;
  data: Product[];
}
