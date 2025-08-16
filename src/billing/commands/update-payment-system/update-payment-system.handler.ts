import { BadRequestException, Logger } from '@nestjs/common';
import { CommandBus, CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdatePaymentSystemCommand } from './update-payment-system.command';
import { UpdatePaymentSystemCommand as PaymentSystemUpdateCommand } from '../../../payment-system/commands';
import { UpdatePaymentSystemRequestDto as PaymentSystemUpdateDto } from '../../../payment-system/dto/request';
import { PaymentSystem } from '../../../payment-system/PaymentSystem';

@CommandHandler(UpdatePaymentSystemCommand)
export class UpdatePaymentSystemHandler
  implements ICommandHandler<UpdatePaymentSystemCommand>
{
  private readonly logger = new Logger(UpdatePaymentSystemHandler.name);

  constructor(private readonly commandBus: CommandBus) {}

  async execute({
    updatePaymentSystemRequestDto,
  }: UpdatePaymentSystemCommand): Promise<PaymentSystem> {
    try {
      const paymentSystemUpdateDto: PaymentSystemUpdateDto = {
        accountId: updatePaymentSystemRequestDto.accountId,
        paymentSystem: updatePaymentSystemRequestDto.paymentSystem,
        businessId: updatePaymentSystemRequestDto.businessId,
        businessUuid: updatePaymentSystemRequestDto.businessUuid,
      };

      return this.commandBus.execute<PaymentSystemUpdateCommand, PaymentSystem>(
        new PaymentSystemUpdateCommand(paymentSystemUpdateDto),
      );
    } catch (e) {
      this.logger.error(e);
      throw new BadRequestException('Failed to update payment system');
    }
  }
}
