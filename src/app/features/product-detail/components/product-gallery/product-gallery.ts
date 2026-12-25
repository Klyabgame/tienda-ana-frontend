import { ChangeDetectionStrategy, Component, input, linkedSignal } from '@angular/core';

@Component({
  selector: 'app-product-gallery',
  template: `
    <div class="flex flex-col gap-3">
      <div class="aspect-[4/5] overflow-hidden rounded-2xl bg-surface-container">
        <img [src]="current()" [alt]="alt()" class="h-full w-full object-cover" />
      </div>
      @if (images().length > 1) {
        <div class="flex gap-3">
          @for (image of images(); track image) {
            <button
              type="button"
              class="h-20 w-16 overflow-hidden rounded-lg border-2 transition"
              [class]="image === current() ? 'border-primary' : 'border-transparent opacity-70'"
              [attr.aria-label]="'Ver foto de ' + alt()"
              (click)="current.set(image)"
            >
              <img [src]="image" alt="" class="h-full w-full object-cover" />
            </button>
          }
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductGallery {
  readonly images = input.required<string[]>();
  readonly alt = input('');
  protected readonly current = linkedSignal(() => this.images()[0] ?? '');
}
