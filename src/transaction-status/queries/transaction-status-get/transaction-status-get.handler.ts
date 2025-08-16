import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { TransactionStatusDto } from '@orders.co/billing-sdk';

import { TransactionStatusGetQuery } from './transaction-status-get.query';
import { TransactionStatusDtoRepository } from '../../db/transaction-status-dto.repository';

@QueryHandler(TransactionStatusGetQuery)
export class TransactionStatusGetHandler
  implements IQueryHandler<TransactionStatusGetQuery>
{
  constructor(
    private readonly statusDtoRepository: TransactionStatusDtoRepository,
  ) {}
  async execute(): Promise<TransactionStatusDto[]> {
    return this.statusDtoRepository.findAll();
  }
}
