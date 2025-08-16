import {
  Controller,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  CreateInvoiceRequestDto,
  InvoiceDto,
  UpdateInvoiceRequestDto,
} from '@orders.co/billing-sdk';

import { RmqMessageValidationPipe } from '../../common/pipes/rmq-validation.pipie';
import { RPCBadRequestException } from '../../common/exceptions/bad-request.exception';
import { CreateInvoiceCommand } from '../commands/create-invoice/create-invoice.command';
import { RPCInternalServerErrorException } from '../../common/exceptions/internal.exception';
import { RmqTransformInterceptor } from 'src/common/interceptors/rmq-transform.interceptor';
import { UpdateInvoiceCommand } from '../commands/update-invoice/update-invoice.command';

@UseInterceptors(RmqTransformInterceptor)
@Controller()
export class InvoiceGatewayController {
  constructor(private readonly commandBus: CommandBus) {}

  @MessagePattern('pos.invoice.create')
  async createInvoice(
    @Payload('data', new RmqMessageValidationPipe())
    createInvoiceRequestDto: CreateInvoiceRequestDto,
  ) {
    try {
      return this.commandBus.execute<CreateInvoiceCommand, InvoiceDto>(
        new CreateInvoiceCommand(createInvoiceRequestDto),
      );
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw new RPCBadRequestException(error.message);
      } else {
        throw new RPCInternalServerErrorException(error.message);
      }
    }
  }

  @MessagePattern('pos.invoice.update')
  async updateInvoice(
    @Payload('id') id: string,
    @Payload('data', new RmqMessageValidationPipe())
    updateInvoiceRequestDto: UpdateInvoiceRequestDto,
  ) {
    try {
      return this.commandBus.execute<UpdateInvoiceCommand, InvoiceDto>(
        new UpdateInvoiceCommand(id, updateInvoiceRequestDto),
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
