import { Pipe, PipeTransform } from '@angular/core';
import { formatPen } from '../utils/currency';

@Pipe({
  name: 'penCurrency',
})
export class PenCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return value == null ? '' : formatPen(value);
  }
}
