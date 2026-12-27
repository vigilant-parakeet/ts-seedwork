import { DomainError } from '@vigilant-parakeet/ts-seedwork';

export class InvalidCurrencyError extends DomainError {
  constructor() {
    super('Money currency cannot be empty', 'INVALID_CURRENCY');
  }
}
