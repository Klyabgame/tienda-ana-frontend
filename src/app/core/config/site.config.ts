export interface SiteConfig {
  readonly name: string;
  readonly tagline: string;
  readonly whatsappNumber: string;
  readonly siteUrl: string;
  readonly currency: string;
  readonly locale: string;
  readonly pageSize: number;
}

export const SITE_CONFIG: SiteConfig = {
  name: 'Tienda Ana',
  tagline: 'Colonias, cremas y ropa',
  // Reemplaza este número por el real (formato internacional sin "+").
  whatsappNumber: '51XXXXXXXXX',
  // Opcional: se usa solo cuando no hay origen disponible (por ejemplo, en prerender).
  siteUrl: '',
  currency: 'PEN',
  locale: 'es-PE',
  pageSize: 6,
};
