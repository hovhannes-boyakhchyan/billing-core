import { QueryBus } from '@nestjs/cqrs';
import { Get, Param, Controller, UseInterceptors } from '@nestjs/common';

import { TransactionStatusGetQuery } from '../queries/transaction-status-get/transaction-status-get.query';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';
import { StatusGetByIdQuery } from '../queries/transaction-status-get-by-id/transaction-status-get-by-id.query';
import { TransactionStatusDto } from '@orders.co/billing-sdk';

@UseInterceptors(TransformInterceptor)
@Controller('transaction-status')
export class TransactionStatusController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get()
  findAll() {
    return this.queryBus.execute<
      TransactionStatusGetQuery,
      TransactionStatusDto[]
    >(new TransactionStatusGetQuery());
  }

  @Get(':id')
  findOne(@Param('id') statusId: string) {
    return this.queryBus.execute<StatusGetByIdQuery, TransactionStatusDto>(
      new StatusGetByIdQuery(statusId),
    );
  }
}
