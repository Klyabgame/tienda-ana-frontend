import { SITE_CONFIG } from '../../core/config/site.config';

const currencyFormatter = new Intl.NumberFormat(SITE_CONFIG.locale, {
  style: 'currency',
  currency: SITE_CONFIG.currency,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPen(value: number): string {
  return currencyFormatter.format(value);
}
