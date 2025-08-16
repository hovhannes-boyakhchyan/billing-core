import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';

import { InvoiceGetQuery } from '../queries/invoice-get/invoice-get.query';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';
import { CreateInvoiceCommand } from '../commands/create-invoice/create-invoice.command';
import { UpdateInvoiceCommand } from '../commands/update-invoice/update-invoice.command';
import { DeleteInvoiceCommand } from '../commands/delete-invoice/delete-invoice.command';
import { InvoiceGetByIdQuery } from '../queries/invoice-get-by-id/invoice-get-by-id.query';
import { ExtendedCreateInvoiceRequestDto } from '../dto/request/create-invoice-request.dto';
import { InvoiceDto, UpdateInvoiceRequestDto } from '@orders.co/billing-sdk';

@UseInterceptors(TransformInterceptor)
@Controller('invoice')
export class InvoiceController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  create(@Body() createInvoiceRequestDto: ExtendedCreateInvoiceRequestDto) {
    return this.commandBus.execute<CreateInvoiceCommand, InvoiceDto>(
      new CreateInvoiceCommand(createInvoiceRequestDto),
    );
  }

  @Patch(':id')
  update(
    @Param('id') invoiceId: string,
    @Body() updateInvoiceRequestDto: UpdateInvoiceRequestDto,
  ) {
    return this.commandBus.execute<UpdateInvoiceCommand, InvoiceDto>(
      new UpdateInvoiceCommand(invoiceId, updateInvoiceRequestDto),
    );
  }

  @Get()
  findAll() {
    return this.queryBus.execute<InvoiceGetQuery, InvoiceDto[]>(
      new InvoiceGetQuery(),
    );
  }

  @Get(':id')
  findOne(@Param('id') invoiceId: string) {
    return this.queryBus.execute<InvoiceGetByIdQuery, InvoiceDto>(
      new InvoiceGetByIdQuery(invoiceId),
    );
  }

  @Delete(':id')
  remove(@Param('id') invoiceId: string) {
    return this.commandBus.execute<DeleteInvoiceCommand, InvoiceDto>(
      new DeleteInvoiceCommand(invoiceId),
    );
  }
}
