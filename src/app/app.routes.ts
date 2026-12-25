import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Catálogo | Tienda Ana',
    loadComponent: () => import('./features/catalog/catalog.page'),
  },
  {
    path: 'producto/:slug',
    title: 'Producto | Tienda Ana',
    loadComponent: () => import('./features/product-detail/product-detail.page'),
  },
  {
    path: '**',
    title: 'Página no encontrada | Tienda Ana',
    loadComponent: () => import('./features/not-found/not-found.page'),
  },
];
