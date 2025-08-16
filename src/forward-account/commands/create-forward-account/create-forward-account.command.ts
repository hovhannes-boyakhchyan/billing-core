export class CreateForwardAccountCommand {
  constructor(
    public readonly createForwardAccountData: {
      businessId: string;
      businessUuid: string;
      accountId: string;
    },
  ) {}
} 