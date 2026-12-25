import {
  ChangeDetectionStrategy,
  Component,
  computed,
  debounced,
  effect,
  inject,
  input,
  linkedSignal,
  resource,
} from '@angular/core';
import { Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { ProductSort } from '../../core/models/product.model';
import { ProductRepository } from '../../core/repositories/product.repository';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { ErrorState } from '../../shared/components/error-state/error-state';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { ProductCardSkeleton } from '../../shared/components/product-card-skeleton/product-card-skeleton';
import { CategoryFilter } from './components/category-filter/category-filter';
import { SORT_OPTIONS, SortSelect } from './components/sort-select/sort-select';

const SEARCH_DEBOUNCE_MS = 300;

@Component({
  selector: 'app-catalog-page',
  imports: [
    MatIcon,
    ProductCard,
    ProductCardSkeleton,
    EmptyState,
    ErrorState,
    CategoryFilter,
    SortSelect,
  ],
  templateUrl: './catalog.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class CatalogPage {
  private readonly repository = inject(ProductRepository);
  private readonly router = inject(Router);

  // Estado en la URL (enlazado por withComponentInputBinding).
  readonly categoria = input<string>();
  readonly q = input<string>();
  readonly orden = input<string>();
  readonly pagina = input<string>();

  protected readonly searchText = linkedSignal(() => this.q() ?? '');
  private readonly debouncedSearch = debounced(this.searchText, SEARCH_DEBOUNCE_MS);

  protected readonly sort = computed<ProductSort>(() => {
    const match = SORT_OPTIONS.find((option) => option.value === this.orden());
    return match?.value ?? 'relevance';
  });
  protected readonly page = computed(() => Math.max(1, Number(this.pagina()) || 1));

  protected readonly categories = resource({
    loader: () => this.repository.getCategories(),
  });

  protected readonly products = resource({
    params: () => ({
      search: this.q() ?? '',
      categorySlug: this.categoria() ?? '',
      sort: this.sort(),
      page: this.page(),
    }),
    loader: ({ params }) => this.repository.getProducts(params),
  });

  protected readonly skeletons = [1, 2, 3, 4, 5, 6];
  protected readonly hasFilters = computed(() => !!(this.q() || this.categoria()));

  constructor() {
    effect(() => {
      const value = this.debouncedSearch.value().trim();
      if (value !== (this.q() ?? '')) {
        this.updateQuery({ q: value || null, pagina: null });
      }
    });
  }

  protected onSearchInput(event: Event): void {
    this.searchText.set((event.target as HTMLInputElement).value);
  }

  protected selectCategory(slug: string | null): void {
    this.updateQuery({ categoria: slug, pagina: null });
  }

  protected changeSort(sort: ProductSort): void {
    this.updateQuery({ orden: sort === 'relevance' ? null : sort, pagina: null });
  }

  protected goToPage(page: number): void {
    this.updateQuery({ pagina: page > 1 ? page : null });
  }

  protected clearFilters(): void {
    this.searchText.set('');
    this.updateQuery({ q: null, categoria: null, orden: null, pagina: null });
  }

  protected pagesOf(totalPages: number): number[] {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  protected range(page: number, pageSize: number, total: number): string {
    const from = (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, total);
    return `${from}–${to}`;
  }

  private updateQuery(params: Record<string, string | number | null>): void {
    void this.router.navigate([], {
      queryParams: params,
      queryParamsHandling: 'merge',
    });
  }
}
