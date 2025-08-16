import { CommandHandler, ICommandHandler, QueryBus } from '@nestjs/cqrs';
import { NotFoundException } from '@nestjs/common';
import { CreatePaymentCommand } from './create-payment.command';
import { ForwardApiService } from '../../services';
import {
  PaymentIntentResponseDto,
  PaymentResponseDto,
} from '../../services/forward-api/dto/response';
import { ForwardAccountGetByParamsQuery } from '../../../forward-account/queries';
import { ForwardAccount } from '../../../forward-account/ForwardAccount';
import { CreateForwardPaymentIntentsRequestDto } from '../../services/forward-api/dto/request';
import { PaymentSystemEnum } from '../../../payment-system/enum';
import { ErrorMessages } from '../../../common/constants/error.messages';
import { CaptureModeEnum } from '../../../forward-account/enum';

@CommandHandler(CreatePaymentCommand)
export class CreatePaymentHandler
  implements ICommandHandler<CreatePaymentCommand>
{
  constructor(
    private readonly forwardService: ForwardApiService,
    private readonly queryBus: QueryBus,
  ) {}

  async execute({
    createPaymentRequestDto,
  }: CreatePaymentCommand): Promise<
    PaymentIntentResponseDto | PaymentResponseDto
  > {
    const {
      businessUuid,
      order,
      applicationFee,
      posConfigs,
      invoiceId,
      forwardPaymentMethod,
      forwardPaymentIntentId,
    } = createPaymentRequestDto;

    const forwardAccount = await this.queryBus
      .execute<
        ForwardAccountGetByParamsQuery,
        ForwardAccount | null
      >(new ForwardAccountGetByParamsQuery({ businessUuid }))
      .catch(() => {
        throw new NotFoundException(ErrorMessages.FORWARD_ACCOUNT_NOT_FOUND);
      });

    const forwardAccountId = forwardAccount?.forwardAccountDetails?.accountId;

    // Check if balance due equals application fee amount
    const balanceDueInCents = Math.round(
      Number(order.charges.balanceDue * 100),
    );
    const isApplicationFeeEqualToBalance =
      balanceDueInCents === applicationFee.amount;
    const finalApplicationFeeAmount = isApplicationFeeEqualToBalance
      ? 0
      : applicationFee.amount;

    const createPaymentIntentsData: CreateForwardPaymentIntentsRequestDto = {
      amount: balanceDueInCents,
      applicationFeeAmount: finalApplicationFeeAmount,
      accountId: forwardAccountId,
      currency: 'USD',
      capture: forwardAccount.forwardAccountDetails.captureMode
        ? forwardAccount.forwardAccountDetails.captureMode ===
          CaptureModeEnum.AUTHORIZE_AND_CAPTURE
        : true,
      autoConfirm: true,
      metadata: {
        provider: 'pos',
        alias: posConfigs.posConfigsDetails.posName,
        orderId: order._id,
        invoiceId,
        ...(isApplicationFeeEqualToBalance && {
          applicationFeeAdjusted: 'yes',
          applicationFeeAdjustmentReason:
            'Balance due equals application fee amount',
          applicationFeeDue: applicationFee.amount,
          applicationFeeDetails: JSON.stringify(applicationFee.details),
        }),
      },
      ordersCoAccountId: posConfigs.posConfigsDetails.ordersCoAccountId,
      paymentMethodId: forwardPaymentMethod,
      restaurantMailbox: order.metadata?.business?.restaurantMailbox,
      orderNumber: order.orderNumber,
      orderId: order._id,
    };

    if (forwardPaymentIntentId) {
      const paymentIntent = await this.forwardService.updatePaymentIntent({
        id: forwardPaymentIntentId,
        ...createPaymentIntentsData,
      });

      return {
        ...paymentIntent,
        payment_system: PaymentSystemEnum.forward,
      };
    }

    const createPaymentIntent = await this.forwardService.createPaymentIntent(
      createPaymentIntentsData,
    );

    return {
      ...createPaymentIntent,
      payment_system: PaymentSystemEnum.forward,
    };
  }
}
