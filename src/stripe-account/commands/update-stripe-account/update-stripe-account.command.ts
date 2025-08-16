export class UpdateStripeAccountCommand {
  constructor(
    public readonly updateStripeAccountRequestData: {
      businessId: string;
      businessUuid: string;
      accountId: string;
    },
  ) {}
}
