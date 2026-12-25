import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ProductSort } from '../../../../core/models/product.model';

export const SORT_OPTIONS: readonly { value: ProductSort; label: string }[] = [
  { value: 'relevance', label: 'Destacados' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'name-asc', label: 'Nombre: A–Z' },
];

@Component({
  selector: 'app-sort-select',
  template: `
    <label class="flex items-center gap-2 text-sm text-on-surface-variant">
      Ordenar por
      <select
        class="rounded-full border border-outline-variant bg-surface-lowest px-3 py-1.5 text-on-surface focus:border-primary focus:outline-none"
        (change)="onChange($event)"
      >
        @for (option of options; track option.value) {
          <option [value]="option.value" [selected]="option.value === value()">
            {{ option.label }}
          </option>
        }
      </select>
    </label>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SortSelect {
  readonly value = input<ProductSort>('relevance');
  readonly sortChange = output<ProductSort>();
  protected readonly options = SORT_OPTIONS;

  protected onChange(event: Event): void {
    this.sortChange.emit((event.target as HTMLSelectElement).value as ProductSort);
  }
}
