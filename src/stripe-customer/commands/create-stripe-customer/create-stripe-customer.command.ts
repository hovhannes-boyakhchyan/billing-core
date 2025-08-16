import { CreateStripeCustomerData } from '../../stripe-customer.factory';

export class CreateStripeCustomerCommand {
  constructor(
    public readonly createStripeCustomerData: CreateStripeCustomerData,
  ) {}
}
