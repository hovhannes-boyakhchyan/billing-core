import { BadRequestException, Logger } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateStripeAccountCommand } from './update-stripe-account.command';
import { StripeAccountEntityRepository } from '../../db/stripe-account';

@CommandHandler(UpdateStripeAccountCommand)
export class UpdateStripeAccountHandler
  implements ICommandHandler<UpdateStripeAccountCommand>
{
  private readonly logger = new Logger(UpdateStripeAccountHandler.name);
  constructor(
    private readonly stripeAccountEntityRepository: StripeAccountEntityRepository,
  ) {}

  async execute({
    updateStripeAccountRequestData,
  }: UpdateStripeAccountCommand): Promise<void> {
    try {
      const { businessId, businessUuid, accountId } =
        updateStripeAccountRequestData;

      await this.stripeAccountEntityRepository.updateOneByParams(
        {
          'stripeAccountDetails.businessId': businessId,
        },
        {
          $set: {
            'stripeAccountDetails.accountId': accountId,
            'stripeAccountDetails.businessUuid': businessUuid,
            'stripeAccountDetails.businessId': businessId,
          },
        },
        { upsert: true },
      );
    } catch (e) {
      this.logger.error(e);
      throw new BadRequestException(e);
    }
  }
}
