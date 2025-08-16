import { QueryBus } from '@nestjs/cqrs';
import { Get, Param, Controller, UseInterceptors } from '@nestjs/common';

import { InvoiceStatusGetQuery } from '../queries/invoice-status-get/invoice-status-get.query';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';
import { StatusGetByIdQuery } from '../queries/invoice-status-get-by-id/invoice-status-get-by-id.query';
import { InvoiceStatusDto } from '@orders.co/billing-sdk';

@UseInterceptors(TransformInterceptor)
@Controller('invoice-status')
export class InvoiceStatusController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get()
  findAll() {
    return this.queryBus.execute<InvoiceStatusGetQuery, InvoiceStatusDto[]>(
      new InvoiceStatusGetQuery(),
    );
  }

  @Get(':id')
  findOne(@Param('id') statusId: string) {
    return this.queryBus.execute<StatusGetByIdQuery, InvoiceStatusDto>(
      new StatusGetByIdQuery(statusId),
    );
  }
}
