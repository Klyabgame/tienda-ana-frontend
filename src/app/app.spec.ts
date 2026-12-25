import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import {
  MockProductRepository,
  MOCK_LATENCY_MS,
} from './core/repositories/mock-product.repository';
import { ProductRepository } from './core/repositories/product.repository';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        { provide: ProductRepository, useClass: MockProductRepository },
        { provide: MOCK_LATENCY_MS, useValue: 0 },
      ],
    }).compileComponents();
  });

  it('should create the app and render the header', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('app-site-header')).toBeTruthy();
  });
});
