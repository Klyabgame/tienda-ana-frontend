import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <section class="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <p class="font-display text-7xl text-primary">404</p>
      <h1 class="mt-4 font-display text-3xl text-on-surface">Página no encontrada</h1>
      <p class="mt-2 text-on-surface-variant">Lo que buscas no existe o ya no está disponible.</p>
      <a
        routerLink="/"
        class="mt-8 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-on-primary transition hover:opacity-90"
      >
        Volver al catálogo
      </a>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NotFoundPage {}
