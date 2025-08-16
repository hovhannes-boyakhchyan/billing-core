import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateStripeCustomerCommand } from './create-stripe-customer.command';
import { StripeCustomerFactory } from '../../stripe-customer.factory';
import { StripeCustomer } from '../../StripeCustomer';

@CommandHandler(CreateStripeCustomerCommand)
export class CreateStripeCustomerHandler
  implements ICommandHandler<CreateStripeCustomerCommand>
{
  constructor(private readonly stripeCustomerFactory: StripeCustomerFactory) {}

  async execute({
    createStripeCustomerData,
  }: CreateStripeCustomerCommand): Promise<StripeCustomer> {
    return this.stripeCustomerFactory.create(createStripeCustomerData);
  }
}
