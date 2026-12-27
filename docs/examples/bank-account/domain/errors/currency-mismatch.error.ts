import { DomainError } from '@vigilant-parakeet/ts-seedwork';

export class CurrencyMismatchError extends DomainError {
  constructor(a: string, b: string) {
    super(`Currency mismatch: ${a} vs ${b}`, 'CURRENCY_MISMATCH');
  }
}
