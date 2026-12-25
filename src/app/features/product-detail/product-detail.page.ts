import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  resource,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { Variant } from '../../core/models/product.model';
import { ProductRepository } from '../../core/repositories/product.repository';
import { WhatsAppService } from '../../core/services/whatsapp.service';
import { ErrorState } from '../../shared/components/error-state/error-state';
import { PenCurrencyPipe } from '../../shared/pipes/pen-currency.pipe';
import NotFoundPage from '../not-found/not-found.page';
import { ProductGallery } from './components/product-gallery/product-gallery';
import { RelatedProducts } from './components/related-products/related-products';
import { VariantSelector } from './components/variant-selector/variant-selector';

@Component({
  selector: 'app-product-detail-page',
  imports: [
    RouterLink,
    MatIcon,
    PenCurrencyPipe,
    ErrorState,
    NotFoundPage,
    ProductGallery,
    VariantSelector,
    RelatedProducts,
  ],
  templateUrl: './product-detail.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProductDetailPage {
  private readonly repository = inject(ProductRepository);
  private readonly whatsapp = inject(WhatsAppService);

  readonly slug = input.required<string>();

  protected readonly product = resource({
    params: () => this.slug(),
    loader: ({ params }) => this.repository.getProductBySlug(params),
  });

  protected readonly related = resource({
    params: () => this.slug(),
    loader: ({ params }) => this.repository.getRelatedProducts(params, 4),
  });

  protected readonly selectedVariant = linkedSignal<Variant | null>(() => {
    const variants = this.product.value()?.variants ?? [];
    return variants.find((variant) => variant.stock > 0) ?? variants[0] ?? null;
  });

  protected readonly price = computed(() => {
    const product = this.product.value();
    return product ? product.price + (this.selectedVariant()?.priceDelta ?? 0) : 0;
  });

  protected readonly availableStock = computed(() => {
    const product = this.product.value();
    const variant = this.selectedVariant();
    return variant ? variant.stock : (product?.stock ?? 0);
  });

  protected readonly whatsappLink = computed(() => {
    const product = this.product.value();
    return product ? this.whatsapp.buildProductLink(product, this.selectedVariant()) : '';
  });
}
