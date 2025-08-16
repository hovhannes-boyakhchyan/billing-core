import {
  CommandHandler,
  ICommandHandler,
  QueryBus,
  CommandBus,
} from '@nestjs/cqrs';
import { NotFoundException } from '@nestjs/common';
import { CreatePaymentCommand } from './create-payment.command';
import { StripeApiService } from '../../services';
import { StripeAccountGetByParamsQuery } from '../../../stripe-account/queries';
import { StripeAccount } from '../../../stripe-account/StripeAccount';
import { CreatePaymentRequestDto } from '../../services/stripe-api/dto/request';
import { PaymentSystemEnum } from '../../../payment-system/enum';
import { ErrorMessages } from '../../../common/constants/error.messages';
import { GetOrCreateStripeCustomerCommand } from '../../../stripe-customer/commands';
import { StripeCustomer } from '../../../stripe-customer/StripeCustomer';

@CommandHandler(CreatePaymentCommand)
export class CreatePaymentHandler
  implements ICommandHandler<CreatePaymentCommand>
{
  constructor(
    private readonly stripeService: StripeApiService,
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}

  async execute({ createPaymentRequestDto }: CreatePaymentCommand) {
    const {
      businessUuid,
      order,
      applicationFee,
      posConfigs,
      invoiceId,
      customerInfo,
    } = createPaymentRequestDto;

    const stripeAccountData = await this.queryBus
      .execute<
        StripeAccountGetByParamsQuery,
        StripeAccount | null
      >(new StripeAccountGetByParamsQuery({ businessUuid }))
      .catch(() => {
        throw new NotFoundException(ErrorMessages.STRIPE_ACCOUNT_NOT_FOUND);
      });

    // Check if balance due equals application fee amount
    const balanceDueInCents = Math.round(
      Number(order.charges.balanceDue * 100),
    );
    const isApplicationFeeEqualToBalance =
      balanceDueInCents === applicationFee.amount;
    const finalApplicationFeeAmount = isApplicationFeeEqualToBalance
      ? 0
      : applicationFee.amount;

    const createPaymentData: CreatePaymentRequestDto = {
      amount: balanceDueInCents,
      currency: 'usd',
      application_fee_amount: finalApplicationFeeAmount,
      // confirm: true => to confirm this PaymentIntent immediately
      confirm: false,
      description: `${customerInfo.firstName || order.customerInfo?.firstName || 'guest'} - ${order.orderNumber}`,
      statement_descriptor: order.metadata?.business?.companyShortName,
      stripeAccount: stripeAccountData.stripeAccountDetails.accountId,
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
    };

    const stripeCustomer = await this.commandBus.execute<
      GetOrCreateStripeCustomerCommand,
      StripeCustomer
    >(
      new GetOrCreateStripeCustomerCommand({
        businessUuid,
        customerUuid: order.customerInfo?.uuid,
        stripeAccount: stripeAccountData.stripeAccountDetails.accountId,
        customerInfo: customerInfo || order.customerInfo,
      }),
    );

    if (stripeCustomer) {
      createPaymentData.customer =
        stripeCustomer.stripeCustomerDetails.stripeCustomerId;
    }

    const createPaymentIntent =
      await this.stripeService.createPayment(createPaymentData);

    return {
      ...createPaymentIntent,
      payment_system: PaymentSystemEnum.stripe,
    };
  }
}
