import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-error-state',
  imports: [MatIcon],
  template: `
    <div
      class="flex flex-col items-center justify-center gap-3 rounded-2xl border border-error/30 bg-error-container/40 px-6 py-14 text-center"
      role="alert"
    >
      <mat-icon fontIcon="error" class="text-4xl text-error" />
      <h2 class="font-display text-xl text-on-surface">{{ title() }}</h2>
      <p class="max-w-md text-sm text-on-surface-variant">{{ message() }}</p>
      <button
        type="button"
        (click)="retry.emit()"
        class="mt-2 rounded-full bg-primary px-5 py-2 text-sm font-medium text-on-primary transition hover:opacity-90"
      >
        Reintentar
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorState {
  readonly title = input('Algo salió mal');
  readonly message = input('No pudimos cargar la información. Inténtalo de nuevo.');
  readonly retry = output<void>();
}
