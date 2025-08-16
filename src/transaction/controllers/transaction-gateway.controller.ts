import {
  Controller,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  CreateTransactionRequestDto,
  TransactionDto,
} from '@orders.co/billing-sdk';

import { RmqMessageValidationPipe } from '../../common/pipes/rmq-validation.pipie';
import { RPCBadRequestException } from '../../common/exceptions/bad-request.exception';
import { RPCInternalServerErrorException } from '../../common/exceptions/internal.exception';
import { CreateTransactionCommand } from '../commands/create-transaction/create-transaction.command';
import { RmqTransformInterceptor } from 'src/common/interceptors/rmq-transform.interceptor';

@UseInterceptors(RmqTransformInterceptor)
@Controller()
export class TransactionGatewayController {
  constructor(private readonly commandBus: CommandBus) {}

  @MessagePattern('pos.transaction.create')
  async createTransaction(
    @Payload('data', new RmqMessageValidationPipe())
    createTransactionRequestDto: CreateTransactionRequestDto,
  ) {
    try {
      return this.commandBus.execute<CreateTransactionCommand, TransactionDto>(
        new CreateTransactionCommand(createTransactionRequestDto),
      );
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw new RPCBadRequestException(error.message);
      } else {
        throw new RPCInternalServerErrorException(error.message);
      }
    }
  }
}
