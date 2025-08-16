import { Controller, Get, Param, UseInterceptors } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';
import { StripeAccountGetByParamsQuery } from '../queries';
import { StripeAccount } from '../StripeAccount';

@UseInterceptors(TransformInterceptor)
@Controller('stripe-account')
export class StripeAccountController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('business/:businessUuid')
  async findByBusinessUuid(
    @Param('businessUuid') businessUuid: string,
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
