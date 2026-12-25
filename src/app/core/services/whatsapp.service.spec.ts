import { TestBed } from '@angular/core/testing';
import { MOCK_PRODUCTS } from '../data/mock-products';
import { WhatsAppService } from './whatsapp.service';

describe('WhatsAppService', () => {
  const service = () => TestBed.inject(WhatsAppService);

  it('builds a wa.me link with product, variant and url', () => {
    const product = MOCK_PRODUCTS[0];
    const link = service().buildProductLink(product, product.variants[0]);
    expect(link.startsWith('https://wa.me/')).toBe(true);
    const text = decodeURIComponent(link.split('?text=')[1]);
    expect(text).toContain(product.name);
    expect(text).toContain(`Variante: ${product.variants[0].label}`);
    expect(text).toContain(`/producto/${product.slug}`);
  });

  it('builds a plain chat link without text', () => {
    expect(service().buildChatLink()).not.toContain('?text=');
  });
});
