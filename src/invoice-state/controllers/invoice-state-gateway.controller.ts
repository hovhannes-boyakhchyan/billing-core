import { QueryBus } from '@nestjs/cqrs';
import { MessagePattern } from '@nestjs/microservices';
import { Controller, Param, UseInterceptors } from '@nestjs/common';
import { InvoiceStateDto } from '@orders.co/billing-sdk';

import { InvoiceStateGetQuery } from '../queries/invoice-state-get/invoice-state-get.query';
import { InvoiceStateGetByIdQuery } from '../queries/invoice-state-get-by-id/invoice-state-get-by-id.query';
import { RmqTransformInterceptor } from 'src/common/interceptors/rmq-transform.interceptor';

@UseInterceptors(RmqTransformInterceptor)
@Controller()
export class InvoiceStateGatewayController {
  constructor(private readonly queryBus: QueryBus) {}

  @MessagePattern('pos.invoice-state.findAll')
  findAll() {
    return this.queryBus.execute<InvoiceStateGetQuery, InvoiceStateDto[]>(
      new InvoiceStateGetQuery(),
    );
  }

  @MessagePattern('pos.invoice-state.findOne')
  findOne(@Param('id') stateId: string) {
    return this.queryBus.execute<InvoiceStateGetByIdQuery, InvoiceStateDto>(
      new InvoiceStateGetByIdQuery(stateId),
    );
  }
}
