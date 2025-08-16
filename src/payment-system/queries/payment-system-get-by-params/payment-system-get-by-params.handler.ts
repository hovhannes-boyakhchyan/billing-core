import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { PaymentSystemGetByParamsQuery } from './payment-system-get-by-params.query';
import {
  PaymentSystemEntityRepository,
  PaymentSystemSchema,
} from '../../db/payment-system';
import { PaymentSystem } from '../../PaymentSystem';
import { FilterQuery } from 'mongoose';

@QueryHandler(PaymentSystemGetByParamsQuery)
export class PaymentSystemGetByParamsHandler
  implements IQueryHandler<PaymentSystemGetByParamsQuery>
{
  constructor(
    private readonly paymentSystemEntityRepository: PaymentSystemEntityRepository,
  ) {}

  async execute({
    params,
    projection,
  }: PaymentSystemGetByParamsQuery): Promise<PaymentSystem | null> {
    const filterQuery: FilterQuery<PaymentSystemSchema> = {};
    if (params.businessId) {
      filterQuery['paymentSystemDetails.businessId'] = params.businessId;
    }
    if (params.businessUuid) {
      filterQuery['paymentSystemDetails.businessUuid'] = params.businessUuid;
    }

    return this.paymentSystemEntityRepository.findOneByParams(
      filterQuery,
      projection,
    );
  }
}
