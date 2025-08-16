import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InvoiceGetQuery } from './invoice-get.query';
import { InvoiceDtoRepository } from '../../db/invoice-dto-repository';
import { InvoiceDto } from '@orders.co/billing-sdk';

@QueryHandler(InvoiceGetQuery)
export class InvoiceGetHandler implements IQueryHandler<InvoiceGetQuery> {
  constructor(private readonly invoiceDtoRepository: InvoiceDtoRepository) {}
  async execute(): Promise<InvoiceDto[]> {
    return this.invoiceDtoRepository.findAll();
  }
}
