export type Category = 'all' | 'cpu' | 'gpu' | 'ram' | 'storage' | 'mobo' | 'psu' | 'cooling' | 'peripherals';

export type Language = 'en' | 'ar';
export type Theme = 'dark' | 'light';

export interface Product {
  id: number;
  name: string;
  brand: string;
  cat: Exclude<Category, 'all'>;
  price: number;
  rating: number;
  reviewsCount: number;
  icon: string;
  imageUrl?: string;
  wattage: number; // in Watts
  socket?: string; // e.g., 'AM5', 'LGA1700'
  formFactor?: string; // e.g., 'ATX', 'M.2 2280'
  ramType?: string; // e.g., 'DDR5', 'DDR4'
  specEn: string;
  specAr: string;
  detailsEn: {
    overview: string;
    highlights: string[];
    warranty: string;
    inStock: boolean;
  };
  detailsAr: {
    overview: string;
    highlights: string[];
    warranty: string;
    inStock: boolean;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PCBuild {
  cpu?: Product;
  gpu?: Product;
  ram?: Product;
  storage?: Product;
  mobo?: Product;
  psu?: Product;
  cooling?: Product;
}

export interface FilterState {
  search: string;
  category: Category;
  minPrice: number;
  maxPrice: number;
  socket: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'wattage';
}
