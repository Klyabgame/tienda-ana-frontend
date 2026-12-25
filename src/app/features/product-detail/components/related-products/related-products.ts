import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Product } from '../../../../core/models/product.model';
import { ProductCard } from '../../../../shared/components/product-card/product-card';

@Component({
  selector: 'app-related-products',
  imports: [ProductCard],
  template: `
    @if (products().length > 0) {
      <section class="mt-16">
        <h2 class="mb-6 font-display text-2xl text-on-surface">También te puede gustar</h2>
        <div class="grid grid-cols-2 gap-5 lg:grid-cols-4">
          @for (product of products(); track product.id) {
            <app-product-card [product]="product" />
          }
        </div>
      </section>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RelatedProducts {
  readonly products = input.required<Product[]>();
}
