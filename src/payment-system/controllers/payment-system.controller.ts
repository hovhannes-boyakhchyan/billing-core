import { Controller, Get, Param, UseInterceptors } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';
import { PaymentSystemGetByParamsQuery } from '../queries';
import { PaymentSystem } from '../PaymentSystem';
import { PaymentSystemEnum } from '../enum';

@UseInterceptors(TransformInterceptor)
@Controller('payment-system')
export class PaymentSystemController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('business/:businessUuid')
  async findByBusinessUuid(
    @Param('businessUuid') businessUuid: string,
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
