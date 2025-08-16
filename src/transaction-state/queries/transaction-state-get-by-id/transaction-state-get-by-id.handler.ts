import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { TransactionStateDto } from '@orders.co/billing-sdk';

import { TransactionStateGetByIdQuery } from './transaction-state-get-by-id.query';
import { TransactionStateDtoRepository } from '../../db/transaction-state-dto.repository';

@QueryHandler(TransactionStateGetByIdQuery)
export class TransactionStateGetByIdHandler
  implements IQueryHandler<TransactionStateGetByIdQuery>
{
  constructor(
    private readonly stateDtoRepository: TransactionStateDtoRepository,
  ) {}
  async execute({
    invoiceStateId,
  }: TransactionStateGetByIdQuery): Promise<TransactionStateDto> {
    return this.stateDtoRepository.findById(invoiceStateId);
  }
}
