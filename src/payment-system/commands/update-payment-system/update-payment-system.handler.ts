import { BadRequestException, Logger } from '@nestjs/common';
import { CommandBus, CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdatePaymentSystemCommand } from './update-payment-system.command';
import { UpdateForwardAccountCommand } from '../../../forward-account/commands/update-forward-account/update-forward-account.command';
import { UpdateStripeAccountCommand } from '../../../stripe-account/commands/update-stripe-account/update-stripe-account.command';
import { PaymentSystemEntityRepository } from '../../db/payment-system';
import { PaymentSystemEnum } from '../../enum';

@CommandHandler(UpdatePaymentSystemCommand)
export class UpdatePaymentSystemHandler
  implements ICommandHandler<UpdatePaymentSystemCommand>
{
  private readonly logger = new Logger(UpdatePaymentSystemHandler.name);
  constructor(
    private readonly paymentSystemEntityRepository: PaymentSystemEntityRepository,
    private readonly commandBus: CommandBus,
  ) {}

  async execute({
    updatePaymentSystemRequestData,
  }: UpdatePaymentSystemCommand): Promise<void> {
    try {
      const { businessId, businessUuid, accountId, paymentSystem } =
        updatePaymentSystemRequestData;

      await this.paymentSystemEntityRepository.updateOneByParams(
        {
          'paymentSystemDetails.businessId': businessId,
        },
        {
          $set: {
            'paymentSystemDetails.businessId': businessId,
            'paymentSystemDetails.businessUuid': businessUuid,
            'paymentSystemDetails.paymentSystem': paymentSystem,
          },
        },
        { upsert: true },
      );

      if (paymentSystem === PaymentSystemEnum.forward) {
        await this.commandBus.execute(
          new UpdateForwardAccountCommand({
            businessId,
            businessUuid,
            accountId,
          }),
        );
      } else if (paymentSystem === PaymentSystemEnum.stripe) {
        await this.commandBus.execute(
          new UpdateStripeAccountCommand({
            businessId,
            businessUuid,
            accountId,
          }),
        );
      }
    } catch (e) {
      this.logger.error(e);
      throw new BadRequestException(e);
    }
  }
}
