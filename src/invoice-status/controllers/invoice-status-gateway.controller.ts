import { QueryBus } from '@nestjs/cqrs';
import { InvoiceStatusDto } from '@orders.co/billing-sdk';
import { Controller, UseInterceptors } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { InvoiceStatusGetQuery } from '../queries/invoice-status-get/invoice-status-get.query';
import { StatusGetByIdQuery } from '../queries/invoice-status-get-by-id/invoice-status-get-by-id.query';
import { RmqTransformInterceptor } from 'src/common/interceptors/rmq-transform.interceptor';

@UseInterceptors(RmqTransformInterceptor)
@Controller()
export class InvoiceStatusGatewayController {
  constructor(private readonly queryBus: QueryBus) {}

  @MessagePattern('pos.invoice-status.findAll')
  findAll() {
    return this.queryBus.execute<InvoiceStatusGetQuery, InvoiceStatusDto[]>(
      new InvoiceStatusGetQuery(),
    );
  }

  @MessagePattern('pos.invoice-status.findOne')
  findOne(@Payload('id') statusId: string) {
    return this.queryBus.execute<StatusGetByIdQuery, InvoiceStatusDto>(
      new StatusGetByIdQuery(statusId),
    );
  }
}
