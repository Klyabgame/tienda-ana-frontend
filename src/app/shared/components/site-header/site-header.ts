import { ChangeDetectionStrategy, Component, inject, resource } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { ProductRepository } from '../../../core/repositories/product.repository';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, MatMenuModule, MatIconModule],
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
