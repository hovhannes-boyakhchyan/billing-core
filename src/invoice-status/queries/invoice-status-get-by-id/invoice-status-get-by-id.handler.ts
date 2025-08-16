import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InvoiceStatusDto } from '@orders.co/billing-sdk';

import { StatusGetByIdQuery } from './invoice-status-get-by-id.query';
import { InvoiceStatusDtoRepository } from '../../db/invoice-status-dto.repository';

@QueryHandler(StatusGetByIdQuery)
export class InvoiceStatusGetByIdHandler
  implements IQueryHandler<StatusGetByIdQuery>
{
  constructor(
    private readonly statusDtoRepository: InvoiceStatusDtoRepository,
  ) {}
  async execute({ statusId }: StatusGetByIdQuery): Promise<InvoiceStatusDto> {
    return this.statusDtoRepository.findById(statusId);
  }
}
