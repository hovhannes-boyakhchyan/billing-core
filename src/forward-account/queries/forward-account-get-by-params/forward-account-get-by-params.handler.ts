import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { FilterQuery } from 'mongoose';
import { ForwardAccountGetByParamsQuery } from './forward-account-get-by-params.query';
import {
  ForwardAccountEntityRepository,
  ForwardAccountSchema,
} from '../../db/forward-account';
import { ForwardAccount } from '../../ForwardAccount';

@QueryHandler(ForwardAccountGetByParamsQuery)
export class ForwardAccountGetByParamsHandler
  implements IQueryHandler<ForwardAccountGetByParamsQuery>
{
  constructor(
    private readonly forwardAccountEntityRepository: ForwardAccountEntityRepository,
  ) {}

  async execute({
    params,
    projection,
  }: ForwardAccountGetByParamsQuery): Promise<ForwardAccount | null> {
    const filterQuery: FilterQuery<ForwardAccountSchema> = {};
    if (params.businessId) {
      filterQuery['forwardAccountDetails.businessId'] = params.businessId;
    }
    if (params.businessUuid) {
      filterQuery['forwardAccountDetails.businessUuid'] = params.businessUuid;
    }
    if (params.accountId) {
      filterQuery['forwardAccountDetails.accountId'] = params.accountId;
    }
    return this.forwardAccountEntityRepository.findOneByParams(
      filterQuery,
      projection,
    );
  }
}
