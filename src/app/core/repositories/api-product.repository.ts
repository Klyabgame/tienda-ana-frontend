import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, InjectionToken, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Category, PaginatedResult, Product, ProductQuery } from '../models/product.model';
import { ProductRepository } from './product.repository';

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  providedIn: 'root',
  factory: () => environment.apiUrl,
});

@Injectable()
export class ApiProductRepository extends ProductRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  getProducts(query: ProductQuery = {}): Promise<PaginatedResult<Product>> {
    let params = new HttpParams();
    if (query.search?.trim()) params = params.set('search', query.search.trim());
    if (query.categorySlug) params = params.set('categoria', query.categorySlug);
    if (query.sort) params = params.set('orden', query.sort);
    if (query.page) params = params.set('pagina', query.page);
    if (query.pageSize) params = params.set('tamanio', query.pageSize);
    return firstValueFrom(
      this.http.get<PaginatedResult<Product>>(`${this.baseUrl}/products`, { params }),
    );
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    try {
      return await firstValueFrom(
        this.http.get<Product>(`${this.baseUrl}/products/${encodeURIComponent(slug)}`),
      );
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 404) return null;
      throw error;
    }
  }

  getRelatedProducts(slug: string, limit = 4): Promise<Product[]> {
    const params = new HttpParams().set('limit', limit);
    return firstValueFrom(
      this.http.get<Product[]>(`${this.baseUrl}/products/${encodeURIComponent(slug)}/related`, {
        params,
      }),
    );
  }

  getCategories(): Promise<Category[]> {
    return firstValueFrom(this.http.get<Category[]>(`${this.baseUrl}/categories`));
  }
}
