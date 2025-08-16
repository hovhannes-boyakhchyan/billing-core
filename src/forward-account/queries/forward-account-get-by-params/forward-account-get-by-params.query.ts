export class ForwardAccountGetByParamsQuery {
  constructor(
    public readonly params: {
      businessId?: string;
      businessUuid?: string;
      accountId?: string;
    },
    public readonly projection?: Record<string, number>,
  ) {}
}
