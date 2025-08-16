import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateStripeAccountCommand } from './create-stripe-account.command';
import { StripeAccountFactory } from '../../stripe-account.factory';
import { StripeAccount } from '../../StripeAccount';

@CommandHandler(CreateStripeAccountCommand)
export class CreateStripeAccountHandler
  implements ICommandHandler<CreateStripeAccountCommand>
{
  constructor(private readonly stripeAccountFactory: StripeAccountFactory) {}

  async execute({
    createStripeAccountData,
  }: CreateStripeAccountCommand): Promise<StripeAccount> {
    return this.stripeAccountFactory.create(createStripeAccountData);
  }
}
