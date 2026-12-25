import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Variant } from '../../../../core/models/product.model';

const KIND_LABELS: Record<Variant['kind'], string> = {
  size: 'Talla',
  color: 'Color',
  volume: 'Tamaño',
};

@Component({
  selector: 'app-variant-selector',
  template: `
    @if (variants().length > 0) {
      <fieldset>
        <legend class="mb-2 text-sm font-medium text-on-surface">{{ legend() }}</legend>
        <div class="flex flex-wrap gap-2">
          @for (variant of variants(); track variant.id) {
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition"
              [class]="buttonClass(variant)"
              [attr.aria-pressed]="variant.id === selectedId()"
              (click)="selectVariant.emit(variant)"
            >
              @if (variant.colorHex) {
                <span
                  class="h-4 w-4 rounded-full border border-outline-variant"
                  [style.background-color]="variant.colorHex"
                ></span>
              }
              {{ variant.label }}
              @if (variant.stock === 0) {
                <span class="text-xs">(agotado)</span>
              }
            </button>
          }
        </div>
      </fieldset>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VariantSelector {
  readonly variants = input.required<Variant[]>();
  readonly selectedId = input<string | null>(null);
  readonly selectVariant = output<Variant>();

  protected readonly legend = computed(() => {
    const kind = this.variants()[0]?.kind;
    return kind ? KIND_LABELS[kind] : '';
  });

  protected buttonClass(variant: Variant): string {
    if (variant.id === this.selectedId()) {
      return 'border-primary bg-primary text-on-primary';
    }
    return variant.stock === 0
      ? 'border-outline-variant text-on-surface-variant/60 line-through'
      : 'border-outline-variant text-on-surface hover:border-primary';
  }
}
