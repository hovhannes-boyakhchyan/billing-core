import { QueryBus } from '@nestjs/cqrs';
import { InvoiceStateDto } from '@orders.co/billing-sdk';
import { Get, Param, Controller, UseInterceptors } from '@nestjs/common';

import { InvoiceStateGetQuery } from '../queries/invoice-state-get/invoice-state-get.query';
import { InvoiceStateGetByIdQuery } from '../queries/invoice-state-get-by-id/invoice-state-get-by-id.query';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';

@UseInterceptors(TransformInterceptor)
@Controller('invoice-state')
export class InvoiceStateController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get()
  findAll() {
    return this.queryBus.execute<InvoiceStateGetQuery, InvoiceStateDto[]>(
      new InvoiceStateGetQuery(),
    );
  }

  @Get(':id')
  findOne(@Param('id') stateId: string) {
    return this.queryBus.execute<InvoiceStateGetByIdQuery, InvoiceStateDto>(
      new InvoiceStateGetByIdQuery(stateId),
    );
  }
}
