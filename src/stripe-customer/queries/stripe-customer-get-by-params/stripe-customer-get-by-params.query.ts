export class StripeCustomerGetByParamsQuery {
  constructor(
    public readonly params: Record<string, any>,
    public readonly projection?: Record<string, any>,
  ) {}
}
