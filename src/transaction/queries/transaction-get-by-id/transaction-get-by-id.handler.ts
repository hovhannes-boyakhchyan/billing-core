import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { TransactionGetByIdQuery } from './transaction-get-by-id.query';
import { TransactionDto } from '@orders.co/billing-sdk';
import { TransactionDtoRepository } from '../../db/transaction-dto-repository';

@QueryHandler(TransactionGetByIdQuery)
export class TransactionGetByIdHandler
  implements IQueryHandler<TransactionGetByIdQuery>
{
  constructor(
    private readonly transactionDtoRepository: TransactionDtoRepository,
  ) {}
  async execute({
    transactionId,
  }: TransactionGetByIdQuery): Promise<TransactionDto> {
    return this.transactionDtoRepository.findById(transactionId);
  }
}
