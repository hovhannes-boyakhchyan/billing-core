import { GetOrCreateStripeCustomerDto } from '../../dto';

export class GetOrCreateStripeCustomerCommand {
  constructor(
    public readonly getOrCreateStripeCustomerDto: GetOrCreateStripeCustomerDto,
  ) {}
}
