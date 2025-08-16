import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateTransactionCommand } from '../commands/create-transaction/create-transaction.command';
import { TransactionGetByIdQuery } from '../queries/transaction-get-by-id/transaction-get-by-id.query';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';
import {
  CreateTransactionRequestDto,
  TransactionDto,
} from '@orders.co/billing-sdk';

@UseInterceptors(TransformInterceptor)
@Controller('transaction')
export class TransactionController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  create(@Body() createTransactionRequestDto: CreateTransactionRequestDto) {
    return this.commandBus.execute<CreateTransactionCommand, TransactionDto>(
      new CreateTransactionCommand(createTransactionRequestDto),
    );
  }

  @Get(':id')
  findOne(@Param('id') transactionId: string) {
    return this.queryBus.execute<TransactionGetByIdQuery, TransactionDto>(
      new TransactionGetByIdQuery(transactionId),
    );
  }
}
