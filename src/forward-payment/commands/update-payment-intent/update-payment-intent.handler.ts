import { CommandHandler, ICommandHandler, QueryBus } from '@nestjs/cqrs';
import { UpdatePaymentIntentCommand } from './update-payment-intent.command';
import { ForwardApiService } from '../../services';
import {
  PaymentIntentResponseDto,
  PaymentResponseDto,
} from '../../services/forward-api/dto/response';
import { ForwardAccountGetByParamsQuery } from '../../../forward-account/queries';
import { ForwardAccount } from '../../../forward-account/ForwardAccount';
import { UpdatePaymentIntentRequestDto } from '../../services/forward-api/dto/request';
import { PaymentSystemEnum } from '../../../payment-system/enum';
import { OmsService } from '../../../common/services';

@CommandHandler(UpdatePaymentIntentCommand)
export class UpdatePaymentIntentHandler
  implements ICommandHandler<UpdatePaymentIntentCommand>
{
  constructor(
    private readonly forwardService: ForwardApiService,
    private readonly queryBus: QueryBus,
    private readonly omsService: OmsService,
  ) {}

  async execute({
    updatePaymentIntentRequestDto,
  }: UpdatePaymentIntentCommand): Promise<
    PaymentIntentResponseDto | PaymentResponseDto | { amount: number }
  > {
    const order = await this.omsService.getById(
      updatePaymentIntentRequestDto.orderId,
    );

    if (order.charges.balanceDue === 0) {
      return {
        amount: 0,
        payment_system: PaymentSystemEnum.forward,
      };
    }

    const forwardAccount = await this.queryBus.execute<
      ForwardAccountGetByParamsQuery,
      ForwardAccount | null
    >(
      new ForwardAccountGetByParamsQuery({
        businessUuid: order.businessUuid,
      }),
    );

    const forwardAccountId = forwardAccount?.forwardAccountDetails?.accountId;

    const updatePaymentIntentsData: UpdatePaymentIntentRequestDto = {
      id: updatePaymentIntentRequestDto.id,
      amount: order.charges.balanceDue * 100,
      accountId: forwardAccountId,
      restaurantMailbox: order.metadata?.business?.restaurantMailbox,
      orderNumber: order.orderNumber,
      orderId: order._id,
    };

    const updatePaymentIntent = await this.forwardService.updatePaymentIntent(
      updatePaymentIntentsData,
    );

    return {
      ...(updatePaymentIntent as PaymentIntentResponseDto),
      payment_system: PaymentSystemEnum.forward,
    };
  }
}
