import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InvoiceStateDto } from '@orders.co/billing-sdk';
import { InvoiceStateGetByIdQuery } from './invoice-state-get-by-id.query';
import { InvoiceStateDtoRepository } from '../../db/invoice-state-dto.repository';

@QueryHandler(InvoiceStateGetByIdQuery)
export class InvoiceStateGetByIdHandler
  implements IQueryHandler<InvoiceStateGetByIdQuery>
{
  constructor(private readonly stateDtoRepository: InvoiceStateDtoRepository) {}
  async execute({
    invoiceStateId,
  }: InvoiceStateGetByIdQuery): Promise<InvoiceStateDto> {
    return this.stateDtoRepository.findById(invoiceStateId);
  }
}
