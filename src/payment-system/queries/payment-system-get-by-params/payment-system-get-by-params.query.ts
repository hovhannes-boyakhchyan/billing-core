export class PaymentSystemGetByParamsQuery {
  constructor(
    public readonly params: {
      businessId?: string;
      businessUuid?: string;
    },
    public readonly projection?: Record<string, number>,
  ) {}
}
