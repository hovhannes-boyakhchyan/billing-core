export class CreateStripeAccountCommand {
  constructor(
    public readonly createStripeAccountData: {
      businessId: string;
      businessUuid: string;
      accountId: string;
    },
  ) {}
}
