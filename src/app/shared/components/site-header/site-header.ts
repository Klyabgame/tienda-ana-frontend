import { ChangeDetectionStrategy, Component, inject, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { ProductRepository } from '../../../core/repositories/product.repository';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeader {
  private readonly repository = inject(ProductRepository);

  protected readonly site = SITE_CONFIG;
  protected readonly categoriesResource = resource({
    loader: () => this.repository.getCategories(),
    id: 'site-categories',
  });
}
