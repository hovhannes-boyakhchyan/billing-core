import { CommandHandler, ICommandHandler, QueryBus } from '@nestjs/cqrs';
import { BadRequestException } from '@nestjs/common';
import { CreatePaymentIntentCommand } from './create-payment-intent.command';
import { ForwardApiService } from '../../services';
import {
  PaymentIntentResponseDto,
  PaymentResponseDto,
} from '../../services/forward-api/dto/response';
import { ForwardAccountGetByParamsQuery } from '../../../forward-account/queries';
import { ForwardAccount } from '../../../forward-account/ForwardAccount';
import { CreateForwardPaymentIntentsRequestDto } from '../../services/forward-api/dto/request';
import { PaymentSystemEnum } from '../../../payment-system/enum';
import { OmsService } from '../../../common/services';
import { CaptureModeEnum } from '../../../forward-account/enum';

@CommandHandler(CreatePaymentIntentCommand)
export class CreatePaymentIntentHandler
  implements ICommandHandler<CreatePaymentIntentCommand>
{
  constructor(
    private readonly forwardService: ForwardApiService,
    private readonly queryBus: QueryBus,
    private readonly omsService: OmsService,
  ) {}

  async execute({
    orderId,
  }: CreatePaymentIntentCommand): Promise<
    PaymentIntentResponseDto | PaymentResponseDto
  > {
    const order = await this.omsService.getById(orderId);

    const forwardAccount = await this.queryBus
      .execute<ForwardAccountGetByParamsQuery, ForwardAccount | null>(
        new ForwardAccountGetByParamsQuery({
          businessUuid: order.businessUuid,
        }),
      )
      .catch((error) => {
        throw new BadRequestException(error);
      });

    const forwardAccountId = forwardAccount?.forwardAccountDetails?.accountId;

    const createPaymentIntentsData: CreateForwardPaymentIntentsRequestDto = {
      amount: order.charges.balanceDue * 100,
      accountId: forwardAccountId,
      currency: 'USD',
      capture: forwardAccount.forwardAccountDetails.captureMode
        ? forwardAccount.forwardAccountDetails.captureMode ===
          CaptureModeEnum.AUTHORIZE_AND_CAPTURE
        : true,
      autoConfirm: false,
      restaurantMailbox: order.metadata?.business?.restaurantMailbox,
      orderNumber: order.orderNumber,
      orderId: order._id,
    };

    const createPaymentIntent = await this.forwardService.createPaymentIntent(
      createPaymentIntentsData,
    );

    return {
      ...(createPaymentIntent as PaymentIntentResponseDto),
      payment_system: PaymentSystemEnum.forward,
    };
  }
}
