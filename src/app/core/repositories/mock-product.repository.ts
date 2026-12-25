import { inject, InjectionToken, Injectable } from '@angular/core';
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from '../data/mock-products';
import {
  Category,
  PaginatedResult,
  Product,
  ProductQuery,
  ProductSort,
} from '../models/product.model';
import { ProductRepository } from './product.repository';
import { SITE_CONFIG } from '../config/site.config';

export const MOCK_LATENCY_MS = new InjectionToken<number>('MOCK_LATENCY_MS', {
  providedIn: 'root',
  factory: () => 250,
});

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function matchesSearch(product: Product, terms: string[]): boolean {
  const haystack = normalizeText(
    [
      product.name,
      product.description,
      product.category.name,
      ...product.variants.map((variant) => variant.label),
    ].join(' '),
  );
  return terms.every((term) => haystack.includes(term));
}

function compareNames(a: Product, b: Product): number {
  return a.name.localeCompare(b.name, 'es');
}

function sortProducts(products: readonly Product[], sort: ProductSort): Product[] {
  const list = [...products];
  switch (sort) {
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price || compareNames(a, b));
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price || compareNames(a, b));
    case 'name-asc':
      return list.sort(compareNames);
    case 'relevance':
    default:
      return list.sort(
        (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false) || compareNames(a, b),
      );
  }
}

@Injectable()
export class MockProductRepository extends ProductRepository {
  private readonly latencyMs = inject(MOCK_LATENCY_MS);

  async getProducts(query: ProductQuery = {}): Promise<PaginatedResult<Product>> {
    await this.delay();

    const searchTerms = normalizeText(query.search ?? '')
      .split(/\s+/)
      .filter(Boolean);
    const categorySlug = query.categorySlug?.trim() ?? '';

    const filtered = MOCK_PRODUCTS.filter((product) => {
      const matchesCategory = !categorySlug || product.category.slug === categorySlug;
      const matchesTerms = searchTerms.length === 0 || matchesSearch(product, searchTerms);
      return matchesCategory && matchesTerms;
    });

    const sorted = sortProducts(filtered, query.sort ?? 'relevance');
    const pageSize = clamp(query.pageSize ?? SITE_CONFIG.pageSize, 1, 50);
    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const page = total === 0 ? 1 : clamp(query.page ?? 1, 1, totalPages);
    const start = (page - 1) * pageSize;

    return {
      items: sorted.slice(start, start + pageSize),
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    await this.delay();
    return MOCK_PRODUCTS.find((product) => product.slug === slug) ?? null;
  }

  async getRelatedProducts(slug: string, limit = 4): Promise<Product[]> {
    await this.delay();
    const product = MOCK_PRODUCTS.find((item) => item.slug === slug);
    if (!product) {
      return [];
    }

    return sortProducts(
      MOCK_PRODUCTS.filter(
        (item) => item.category.id === product.category.id && item.id !== product.id,
      ),
      'relevance',
    ).slice(0, limit);
  }

  async getCategories(): Promise<Category[]> {
    await this.delay();
    return [...MOCK_CATEGORIES];
  }

  private async delay(): Promise<void> {
    if (this.latencyMs <= 0) {
      return;
    }
    await new Promise<void>((resolve) => {
      setTimeout(resolve, this.latencyMs);
    });
  }
}
