import { Injectable, inject, PLATFORM_ID, REQUEST } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Product, Variant } from '../models/product.model';
import { SITE_CONFIG } from '../config/site.config';
import { formatPen } from '../../shared/utils/currency';

@Injectable({ providedIn: 'root' })
export class WhatsAppService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly request = inject(REQUEST, { optional: true });

  buildProductLink(product: Product, variant: Variant | null = null): string {
    return this.buildContactLink(this.buildProductMessage(product, variant));
  }

  buildProductMessage(product: Product, variant: Variant | null = null): string {
    const price = product.price + (variant?.priceDelta ?? 0);
    const productUrl = `${this.origin}/producto/${product.slug}`;

    const lines = [
      'Hola 👋, me interesa este producto:',
      `*${product.name}*`,
      ...(variant ? [`Variante: ${variant.label}`] : []),
      `Precio: ${formatPen(price)}`,
      ...(variant && variant.stock === 0 ? ['Disponibilidad: agotada (quiero consultar)'] : []),
      `Enlace: ${productUrl}`,
    ];

    return lines.join('\n');
  }

  buildContactLink(message: string): string {
    const number = SITE_CONFIG.whatsappNumber.replace(/[\s+-]/g, '');
    const baseUrl = `https://wa.me/${number}`;
    return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
  }

  buildChatLink(): string {
    return this.buildContactLink('');
  }

  private get origin(): string {
    if (isPlatformBrowser(this.platformId) && typeof location !== 'undefined') {
      return location.origin;
    }

    const requestUrl = this.request?.url;
    if (requestUrl) {
      try {
        return new URL(requestUrl).origin;
      } catch {
        return SITE_CONFIG.siteUrl;
      }
    }

    return SITE_CONFIG.siteUrl;
  }
}
