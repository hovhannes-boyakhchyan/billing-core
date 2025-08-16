export class UpdateForwardAccountCommand {
  constructor(
    public readonly updateForwardAccountRequestData: {
      businessId: string;
      businessUuid: string;
      accountId: string;
    },
  ) {}
}
