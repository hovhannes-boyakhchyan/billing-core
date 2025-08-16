import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InvoiceStateDto } from '@orders.co/billing-sdk';
import { InvoiceStateGetQuery } from './invoice-state-get.query';
import { InvoiceStateDtoRepository } from '../../db/invoice-state-dto.repository';

@QueryHandler(InvoiceStateGetQuery)
export class InvoiceStateGetHandler
  implements IQueryHandler<InvoiceStateGetQuery>
{
  constructor(
    private readonly invoiceStateDtoRepository: InvoiceStateDtoRepository,
  ) {}
  async execute(): Promise<InvoiceStateDto[]> {
    return this.invoiceStateDtoRepository.findAll();
  }
}
