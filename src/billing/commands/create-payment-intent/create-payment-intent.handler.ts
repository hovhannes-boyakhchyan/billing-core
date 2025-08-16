import { BadRequestException, Logger } from '@nestjs/common';
import {
  CommandBus,
  CommandHandler,
  ICommandHandler,
  QueryBus,
} from '@nestjs/cqrs';
import { CreatePaymentIntentCommand } from './create-payment-intent.command';
import { CreatePaymentIntentCommand as ForwardCreatePaymentIntentCommand } from '../../../forward-payment/commands';
import { PaymentSystemGetByParamsQuery } from '../../../payment-system/queries';
import { PaymentSystem } from '../../../payment-system/PaymentSystem';
import { PaymentSystemEnum } from '../../../payment-system/enum';
import { OmsCoreService } from '../../../common/services';
import {
  PaymentIntentResponseDto,
  PaymentResponseDto,
} from '../../../forward-payment/services/forward-api/dto/response';

@CommandHandler(CreatePaymentIntentCommand)
export class CreatePaymentIntentHandler
  implements ICommandHandler<CreatePaymentIntentCommand>
{
  private readonly logger = new Logger(CreatePaymentIntentHandler.name);

  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
    private readonly omsCoreService: OmsCoreService,
  ) {}

  async execute({
    createPaymentIntentRequestDto,
  }: CreatePaymentIntentCommand): Promise<
    PaymentIntentResponseDto | PaymentResponseDto
  > {
    try {
      const order = await this.omsCoreService.findOne(
        createPaymentIntentRequestDto.orderId,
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
          ForwardCreatePaymentIntentCommand,
          PaymentIntentResponseDto | PaymentResponseDto
        >(
          new ForwardCreatePaymentIntentCommand(
            createPaymentIntentRequestDto.orderId,
          ),
        );
      }

      throw new BadRequestException(
        `Unsupported to create payment system: ${paymentSystem}`,
      );
    } catch (e) {
      this.logger.error(e);
      throw e;
    }
  }
}
