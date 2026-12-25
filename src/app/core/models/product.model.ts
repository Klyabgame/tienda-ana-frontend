export type VariantKind = 'size' | 'color' | 'volume';

export interface Variant {
  id: string;
  kind: VariantKind;
  label: string;
  stock: number;
  colorHex?: string;
  priceDelta?: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  images: string[];
  variants: Variant[];
  stock: number;
  featured?: boolean;
  createdAt: string;
}

export type ProductSort = 'relevance' | 'price-asc' | 'price-desc' | 'name-asc';

export interface ProductQuery {
  search?: string;
  categorySlug?: string;
  sort?: ProductSort;
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
