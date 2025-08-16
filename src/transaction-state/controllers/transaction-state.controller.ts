import { QueryBus } from '@nestjs/cqrs';
import { Get, Param, Controller, UseInterceptors } from '@nestjs/common';
import { TransactionStateDto } from '@orders.co/billing-sdk';

import { TransactionStateGetQuery } from '../queries/transaction-state-get/transaction-state-get.query';
import { TransactionStateGetByIdQuery } from '../queries/transaction-state-get-by-id/transaction-state-get-by-id.query';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';

@UseInterceptors(TransformInterceptor)
@Controller('transaction-state')
export class TransactionStateController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get()
  findAll() {
    return this.queryBus.execute<
      TransactionStateGetQuery,
      TransactionStateDto[]
    >(new TransactionStateGetQuery());
  }

  @Get(':id')
  findOne(@Param('id') stateId: string) {
    return this.queryBus.execute<
      TransactionStateGetByIdQuery,
      TransactionStateDto
    >(new TransactionStateGetByIdQuery(stateId));
  }
}
