import { BadRequestException, Logger } from '@nestjs/common';
import {
  CommandBus,
  CommandHandler,
  ICommandHandler,
  QueryBus,
} from '@nestjs/cqrs';
import { UpdatePaymentIntentCommand } from './update-payment-intent.command';
import { UpdatePaymentIntentCommand as ForwardUpdatePaymentIntentCommand } from '../../../forward-payment/commands';
import { PaymentSystemGetByParamsQuery } from '../../../payment-system/queries';
import { PaymentSystem } from '../../../payment-system/PaymentSystem';
import { PaymentSystemEnum } from '../../../payment-system/enum';
import { OmsCoreService } from '../../../common/services';
import {
  PaymentIntentResponseDto,
  PaymentResponseDto,
} from '../../../forward-payment/services/forward-api/dto/response';

@CommandHandler(UpdatePaymentIntentCommand)
export class UpdatePaymentIntentHandler
  implements ICommandHandler<UpdatePaymentIntentCommand>
{
  private readonly logger = new Logger(UpdatePaymentIntentHandler.name);

  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
    private readonly omsCoreService: OmsCoreService,
  ) {}

  async execute({
    updatePaymentIntentRequestDto,
  }: UpdatePaymentIntentCommand): Promise<
    PaymentIntentResponseDto | PaymentResponseDto | { amount: number }
  > {
    try {
      const order = await this.omsCoreService.findOne(
        updatePaymentIntentRequestDto.orderId,
      );

      const businessUuid = order.businessUuid;

      const paymentSystemData = await this.queryBus.execute<
        PaymentSystemGetByParamsQuery,
        PaymentSystem | null
      >(new PaymentSystemGetByParamsQuery({ businessUuid }));

      const paymentSystem =
        paymentSystemData?.paymentSystemDetails?.paymentSystem ||
        PaymentSystemEnum.forward;

      if (paymentSystem === PaymentSystemEnum.forward) {
        return this.commandBus.execute<
          ForwardUpdatePaymentIntentCommand,
          PaymentIntentResponseDto | PaymentResponseDto | { amount: number }
        >(
          new ForwardUpdatePaymentIntentCommand({
            id: updatePaymentIntentRequestDto.paymentIntentId,
            orderId: updatePaymentIntentRequestDto.orderId,
          }),
        );
      }

      throw new BadRequestException(
        `Unsupported payment system: ${paymentSystem}`,
      );
    } catch (e) {
      this.logger.error(e);
      throw new BadRequestException('Failed to update payment intent');
    }
  }
}
