import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-product-card-skeleton',
  template: `
    <div
      class="overflow-hidden rounded-2xl border border-outline-variant bg-surface-lowest"
      aria-hidden="true"
    >
      <div class="aspect-[4/5] animate-pulse bg-surface-container"></div>
      <div class="space-y-2 p-4">
        <div class="h-3 w-1/3 animate-pulse rounded bg-surface-container"></div>
        <div class="h-5 w-2/3 animate-pulse rounded bg-surface-container"></div>
        <div class="h-4 w-1/4 animate-pulse rounded bg-surface-container"></div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardSkeleton {}
