import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { PenCurrencyPipe } from '../../pipes/pen-currency.pipe';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, PenCurrencyPipe],
  templateUrl: './product-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  readonly product = input.required<Product>();
}
