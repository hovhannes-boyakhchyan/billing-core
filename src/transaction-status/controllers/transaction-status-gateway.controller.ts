import { QueryBus } from '@nestjs/cqrs';
import { Controller, UseInterceptors } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TransactionStatusDto } from '@orders.co/billing-sdk';

import { TransactionStatusGetQuery } from '../queries/transaction-status-get/transaction-status-get.query';
import { StatusGetByIdQuery } from '../queries/transaction-status-get-by-id/transaction-status-get-by-id.query';
import { RmqTransformInterceptor } from 'src/common/interceptors/rmq-transform.interceptor';

@UseInterceptors(RmqTransformInterceptor)
@Controller()
export class TransactionStatusGatewayController {
  constructor(private readonly queryBus: QueryBus) {}

  @MessagePattern('pos.transaction-status.findAll')
  findAll() {
    return this.queryBus.execute<TransactionStatusGetQuery, []>(
      new TransactionStatusGetQuery(),
    );
  }

  @MessagePattern('pos.transaction-status.findOne')
  findOne(@Payload('id') statusId: string) {
    return this.queryBus.execute<StatusGetByIdQuery, TransactionStatusDto>(
      new StatusGetByIdQuery(statusId),
    );
  }
}
