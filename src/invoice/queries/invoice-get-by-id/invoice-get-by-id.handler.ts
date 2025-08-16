import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InvoiceGetByIdQuery } from './invoice-get-by-id.query';
import { InvoiceDtoRepository } from '../../db/invoice-dto-repository';
import { InvoiceDto } from '@orders.co/billing-sdk';

@QueryHandler(InvoiceGetByIdQuery)
export class InvoiceGetByIdHandler
  implements IQueryHandler<InvoiceGetByIdQuery>
{
  constructor(private readonly invoiceDtoRepository: InvoiceDtoRepository) {}
  async execute({ invoiceId }: InvoiceGetByIdQuery): Promise<InvoiceDto> {
    console.log('InvoiceGetByIdQuery', invoiceId);
    return this.invoiceDtoRepository.findById(invoiceId);
  }
}
