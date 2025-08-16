import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { FilterQuery } from 'mongoose';
import { StripeAccountGetByParamsQuery } from './stripe-account-get-by-params.query';
import {
  StripeAccountEntityRepository,
  StripeAccountSchema,
} from '../../db/stripe-account';
import { StripeAccount } from '../../StripeAccount';

@QueryHandler(StripeAccountGetByParamsQuery)
export class StripeAccountGetByParamsHandler
  implements IQueryHandler<StripeAccountGetByParamsQuery>
{
  constructor(
    private readonly stripeAccountEntityRepository: StripeAccountEntityRepository,
  ) {}

  async execute({
    params,
    projection,
  }: StripeAccountGetByParamsQuery): Promise<StripeAccount | null> {
    const filterQuery: FilterQuery<StripeAccountSchema> = {};
    if (params.businessId) {
      filterQuery['stripeAccountDetails.businessId'] = params.businessId;
    }
    if (params.businessUuid) {
      filterQuery['stripeAccountDetails.businessUuid'] = params.businessUuid;
    }
    if (params.accountId) {
      filterQuery['stripeAccountDetails.accountId'] = params.accountId;
    }
    return this.stripeAccountEntityRepository.findOneByParams(
      filterQuery,
      projection,
    );
  }
}
