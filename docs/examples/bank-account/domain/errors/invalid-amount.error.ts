import { DomainError } from '@vigilant-parakeet/ts-seedwork';

export class InvalidAmountError extends DomainError {
  constructor(amount: number) {
    super(`Money amount cannot be negative: ${amount}`, 'INVALID_AMOUNT');
  }
}
