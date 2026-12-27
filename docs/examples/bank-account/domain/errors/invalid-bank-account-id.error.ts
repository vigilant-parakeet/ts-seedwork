import { DomainError } from '@vigilant-parakeet/ts-seedwork';

export class InvalidBankAccountIdError extends DomainError {
  constructor() {
    super('BankAccountId cannot be empty', 'INVALID_BANK_ACCOUNT_ID');
  }
}
