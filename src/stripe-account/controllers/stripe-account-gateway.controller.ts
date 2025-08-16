import { Controller, UseFilters, UseInterceptors } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';
import { StripeAccountGetByParamsQuery } from '../queries';
import { StripeAccount } from '../StripeAccount';
import { TransformRpcExceptionFilter } from '../../common/filters';

@UseInterceptors(TransformInterceptor)
@UseFilters(TransformRpcExceptionFilter)
@Controller()
export class StripeAccountGatewayController {
  constructor(private readonly queryBus: QueryBus) {}

  @MessagePattern('get-stripe-account')
  async findByBusinessUuid(
    @Payload('businessUuid') businessUuid: string,
  ): Promise<{ accountId: string }> {
    const stripeAccountData = await this.queryBus.execute<
      StripeAccountGetByParamsQuery,
      StripeAccount | null
    >(new StripeAccountGetByParamsQuery({ businessUuid }));

    return {
      accountId: stripeAccountData.stripeAccountDetails.accountId,
    };
  }
}
