import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { TransactionStateDto } from '@orders.co/billing-sdk';

import { TransactionStateGetQuery } from './transaction-state-get.query';
import { TransactionStateDtoRepository } from '../../db/transaction-state-dto.repository';

@QueryHandler(TransactionStateGetQuery)
export class TransactionStateGetHandler
  implements IQueryHandler<TransactionStateGetQuery>
{
  constructor(
    private readonly stateDtoRepository: TransactionStateDtoRepository,
  ) {}
  async execute(): Promise<TransactionStateDto[]> {
    return this.stateDtoRepository.findAll();
  }
}
