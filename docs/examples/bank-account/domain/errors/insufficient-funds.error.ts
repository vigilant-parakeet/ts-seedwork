import { DomainError } from '@vigilant-parakeet/ts-seedwork';

export class InsufficientFundsError extends DomainError {
  constructor() {
    super('Insufficient funds', 'INSUFFICIENT_FUNDS');
  }
}
