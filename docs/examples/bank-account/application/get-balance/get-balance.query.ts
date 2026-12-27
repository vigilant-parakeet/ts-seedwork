import { Query, ValidationErrors } from '@vigilant-parakeet/ts-seedwork';

export class GetBalanceQuery extends Query {
  constructor(public readonly accountId: string) {
    super();
    this.validate();
  }

  protected validate(): void {
    if (!this.accountId) {
      throw new ValidationErrors([{ code: 'INVALID_ACCOUNT_ID', message: 'Account ID is required' }]);
    }
  }
}
