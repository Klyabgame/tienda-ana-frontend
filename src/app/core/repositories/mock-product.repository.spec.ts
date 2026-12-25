import { TestBed } from '@angular/core/testing';
import { MockProductRepository, MOCK_LATENCY_MS } from './mock-product.repository';

describe('MockProductRepository', () => {
  let repository: MockProductRepository;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MockProductRepository, { provide: MOCK_LATENCY_MS, useValue: 0 }],
    });
    repository = TestBed.inject(MockProductRepository);
  });

  it('paginates results', async () => {
    const page1 = await repository.getProducts({ page: 1, pageSize: 5 });
    expect(page1.items.length).toBe(5);
    expect(page1.total).toBe(12);
    expect(page1.totalPages).toBe(3);
  });

  it('filters by category', async () => {
    const result = await repository.getProducts({ categorySlug: 'cremas', pageSize: 50 });
    expect(result.items.every((p) => p.category.slug === 'cremas')).toBe(true);
    expect(result.total).toBe(4);
  });

  it('searches ignoring case and accents', async () => {
    const result = await repository.getProducts({ search: 'AMBAR de otono' });
    expect(result.items.map((p) => p.slug)).toContain('ambar-de-otono');
  });

  it('sorts by price ascending', async () => {
    const { items } = await repository.getProducts({ sort: 'price-asc', pageSize: 50 });
    const prices = items.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it('returns empty result for unmatched search', async () => {
    const result = await repository.getProducts({ search: 'zzzz' });
    expect(result.total).toBe(0);
    expect(result.items).toEqual([]);
  });

  it('returns null for unknown slug and related of same category', async () => {
    expect(await repository.getProductBySlug('nope')).toBeNull();
    const related = await repository.getRelatedProducts('rosa-nocturna', 4);
    expect(related.length).toBe(3);
    expect(related.every((p) => p.category.slug === 'colonias')).toBe(true);
  });
});
