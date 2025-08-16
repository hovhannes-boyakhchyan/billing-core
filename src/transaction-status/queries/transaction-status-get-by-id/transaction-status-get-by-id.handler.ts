import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { TransactionStatusDto } from '@orders.co/billing-sdk';

import { StatusGetByIdQuery } from './transaction-status-get-by-id.query';
import { TransactionStatusDtoRepository } from '../../db/transaction-status-dto.repository';

@QueryHandler(StatusGetByIdQuery)
export class TransactionStatusGetByIdHandler
  implements IQueryHandler<StatusGetByIdQuery>
{
  constructor(
    private readonly statusDtoRepository: TransactionStatusDtoRepository,
  ) {}
  async execute({
    statusId,
  }: StatusGetByIdQuery): Promise<TransactionStatusDto> {
    return this.statusDtoRepository.findById(statusId);
  }
}
