import { QueryBus } from '@nestjs/cqrs';
import { MessagePattern } from '@nestjs/microservices';
import { Controller, Param, UseInterceptors } from '@nestjs/common';
import { TransactionStateDto } from '@orders.co/billing-sdk';

import { TransactionStateGetQuery } from '../queries/transaction-state-get/transaction-state-get.query';
import { TransactionStateGetByIdQuery } from '../queries/transaction-state-get-by-id/transaction-state-get-by-id.query';
import { RmqTransformInterceptor } from 'src/common/interceptors/rmq-transform.interceptor';

@UseInterceptors(RmqTransformInterceptor)
@Controller()
export class TransactionStateGatewayController {
  constructor(private readonly queryBus: QueryBus) {}

  @MessagePattern('pos.transaction-state.findAll')
  findAll() {
    return this.queryBus.execute<
      TransactionStateGetQuery,
      TransactionStateDto[]
    >(new TransactionStateGetQuery());
  }

  @MessagePattern('pos.transaction-state.findOne')
  findOne(@Param('id') stateId: string) {
    return this.queryBus.execute<
      TransactionStateGetByIdQuery,
      TransactionStateDto
    >(new TransactionStateGetByIdQuery(stateId));
  }
}
