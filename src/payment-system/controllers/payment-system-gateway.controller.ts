import { Controller, UseFilters, UseInterceptors } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { QueryBus } from '@nestjs/cqrs';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';
import { PaymentSystemGetByParamsQuery } from '../queries';
import { PaymentSystem } from '../PaymentSystem';
import { TransformRpcExceptionFilter } from '../../common/filters';
import { PaymentSystemEnum } from '../enum';

@UseInterceptors(TransformInterceptor)
@UseFilters(TransformRpcExceptionFilter)
@Controller()
export class PaymentSystemGatewayController {
  constructor(private readonly queryBus: QueryBus) {}

  @MessagePattern('get-payment-system')
  async findByBusinessUuid(
    @Payload('businessUuid') businessUuid: string,
  ): Promise<{ paymentSystem: PaymentSystemEnum }> {
    const paymentSystemData = await this.queryBus.execute<
      PaymentSystemGetByParamsQuery,
      PaymentSystem | null
    >(new PaymentSystemGetByParamsQuery({ businessUuid }));

    return {
      paymentSystem: paymentSystemData.paymentSystemDetails.paymentSystem,
    };
  }
}
