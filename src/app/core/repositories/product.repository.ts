import { Injectable } from '@angular/core';
import { Category, PaginatedResult, Product, ProductQuery } from '../models/product.model';

@Injectable()
export abstract class ProductRepository {
  abstract getProducts(query?: ProductQuery): Promise<PaginatedResult<Product>>;
  abstract getProductBySlug(slug: string): Promise<Product | null>;
  abstract getRelatedProducts(slug: string, limit?: number): Promise<Product[]>;
  abstract getCategories(): Promise<Category[]>;
}
