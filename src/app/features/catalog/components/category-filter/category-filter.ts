import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Category } from '../../../../core/models/product.model';

@Component({
  selector: 'app-category-filter',
  template: `
    <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
      <button type="button" [class]="chipClass(!selected())" (click)="categorySelect.emit(null)">
        Todas
      </button>
      @for (category of categories(); track category.id) {
        <button
          type="button"
          [class]="chipClass(selected() === category.slug)"
          (click)="categorySelect.emit(category.slug)"
        >
          {{ category.name }}
        </button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryFilter {
  readonly categories = input.required<Category[]>();
  readonly selected = input<string | null>(null);
  readonly categorySelect = output<string | null>();

  protected chipClass(active: boolean): string {
    const base = 'rounded-full border px-4 py-1.5 text-sm font-medium transition';
    return active
      ? `${base} border-primary bg-primary text-on-primary`
      : `${base} border-outline-variant bg-surface-lowest text-on-surface-variant hover:border-primary hover:text-primary`;
  }
}
