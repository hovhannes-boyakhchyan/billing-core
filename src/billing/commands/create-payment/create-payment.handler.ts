import { BadRequestException, Logger } from '@nestjs/common';
import {
  CommandBus,
  CommandHandler,
  ICommandHandler,
  QueryBus,
} from '@nestjs/cqrs';
import { InvoiceDto } from '@orders.co/billing-sdk';
import { CreatePaymentCommand } from './create-payment.command';
import { CreatePaymentCommand as ForwardCreatePaymentCommand } from '../../../forward-payment/commands';
import { CreatePaymentCommand as StripeCreatePaymentCommand } from '../../../stripe-payment/commands';
import {
  PaymentIntentResponseDto,
  PaymentResponseDto,
} from '../../../forward-payment/services/forward-api/dto/response';
import { PaymentHelperService } from '../../services';
import { OmsCoreService, OmsService } from '../../../common/services';
import { PaymentSystemEnum } from '../../../payment-system/enum';
import { ErrorMessages } from '../../../common/constants/error.messages';
import { CreateInvoiceWithOrderCommand } from '../../../invoice/commands/create-invoice-with-order/create-invoice-with-order.command';
import { PosConfigsGetQuery } from '../../../pos-configs/queries';
import { PosConfigs } from '../../../pos-configs/PosConfigs';
import { PaymentSystem } from '../../../payment-system/PaymentSystem';
import { PaymentSystemGetByParamsQuery } from '../../../payment-system/queries';

@CommandHandler(CreatePaymentCommand)
export class CreatePaymentHandler
  implements ICommandHandler<CreatePaymentCommand>
{
  private readonly logger = new Logger(CreatePaymentHandler.name);
  constructor(
    private readonly omsService: OmsService,
    private readonly omsCoreService: OmsCoreService,
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
    private readonly paymentHelperService: PaymentHelperService,
  ) {}

  async execute({
    createPaymentRequestDto,
  }: CreatePaymentCommand): Promise<
    PaymentIntentResponseDto | PaymentResponseDto | { amount: number }
  > {
    try {
      let order = await this.omsCoreService.findOne(
        createPaymentRequestDto.orderId,
      );
      const posConfigs = await this.queryBus.execute<
        PosConfigsGetQuery,
        PosConfigs
      >(new PosConfigsGetQuery());

      const businessUuid = order.businessUuid;

      const paymentSystemData = await this.queryBus
        .execute<
          PaymentSystemGetByParamsQuery,
          PaymentSystem | null
        >(new PaymentSystemGetByParamsQuery({ businessUuid }))
        .catch(() => null);

      const paymentSystem =
        paymentSystemData?.paymentSystemDetails?.paymentSystem ||
        PaymentSystemEnum.forward;

      if (
        paymentSystem === PaymentSystemEnum.forward &&
        !createPaymentRequestDto.forwardPaymentMethod
      ) {
        throw new BadRequestException(
          ErrorMessages.FORWARD_PAYMENT_METHOD_IS_REQUIRED,
        );
      }

      if (createPaymentRequestDto.tipInfo) {
        order = await this.omsService.applyTip(
          order._id,
          createPaymentRequestDto.tipInfo,
        );
      }

      const applicationFee =
        this.paymentHelperService.applicationFeeCalculator(order);

      const invoice = await this.commandBus.execute<
        CreateInvoiceWithOrderCommand,
        InvoiceDto
      >(new CreateInvoiceWithOrderCommand(order));

      if (order.charges.balanceDue === 0) {
        await this.paymentHelperService.updateOrderAfterPayment(
          { amount: 0 },
          order,
          invoice._id,
        );

        return {
          amount: 0,
          payment_system: paymentSystem,
        };
      }

      if (paymentSystem === PaymentSystemEnum.forward) {
        return this.commandBus.execute<
          ForwardCreatePaymentCommand,
          PaymentIntentResponseDto | PaymentResponseDto
        >(
          new ForwardCreatePaymentCommand({
            businessUuid,
            invoiceId: invoice._id,
            forwardPaymentMethod: createPaymentRequestDto.forwardPaymentMethod,
            forwardPaymentIntentId:
              createPaymentRequestDto.forwardPaymentIntentId,
            order,
            applicationFee,
            posConfigs,
            customerInfo: createPaymentRequestDto.customerInfo,
          }),
        );
      } else if (paymentSystem === PaymentSystemEnum.stripe) {
        return this.commandBus.execute<
          StripeCreatePaymentCommand,
          PaymentIntentResponseDto | PaymentResponseDto
        >(
          new StripeCreatePaymentCommand({
            businessUuid,
            invoiceId: invoice._id,
            order,
            applicationFee,
            posConfigs,
            customerInfo: createPaymentRequestDto.customerInfo,
          }),
        );
      }
    } catch (e) {
      this.logger.error(e);
      throw new BadRequestException(ErrorMessages.PAYMENT_FAILED);
    }
  }
}
