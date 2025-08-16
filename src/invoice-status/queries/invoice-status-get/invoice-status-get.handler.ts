import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InvoiceStatusDto } from '@orders.co/billing-sdk';

import { InvoiceStatusGetQuery } from './invoice-status-get.query';
import { InvoiceStatusDtoRepository } from '../../db/invoice-status-dto.repository';

@QueryHandler(InvoiceStatusGetQuery)
export class InvoiceStatusGetHandler
  implements IQueryHandler<InvoiceStatusGetQuery>
{
  constructor(
    private readonly statusDtoRepository: InvoiceStatusDtoRepository,
  ) {}
  async execute(): Promise<InvoiceStatusDto[]> {
    return this.statusDtoRepository.findAll();
  }
}
