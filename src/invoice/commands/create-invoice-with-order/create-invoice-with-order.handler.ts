import {
  CommandHandler,
  ICommandHandler,
  QueryBus,
  CommandBus,
} from '@nestjs/cqrs';
import {
  InvoiceDto,
  InvoiceService,
  InvoiceStateDto,
  InvoiceStatusDto,
} from '@orders.co/billing-sdk';
import { Logger } from '@nestjs/common';
import { CreateInvoiceWithOrderCommand } from './create-invoice-with-order.command';
import { InvoiceStateGetQuery } from '../../../invoice-state/queries/invoice-state-get/invoice-state-get.query';
import { InvoiceStatusGetQuery } from '../../../invoice-status/queries/invoice-status-get/invoice-status-get.query';
import { CreateInvoiceCommand } from '../create-invoice/create-invoice.command';

@CommandHandler(CreateInvoiceWithOrderCommand)
export class CreateInvoiceWithOrderHandler
  implements ICommandHandler<CreateInvoiceWithOrderCommand>
{
  private readonly logger = new Logger(CreateInvoiceWithOrderHandler.name);

  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}
  async execute({ order }: CreateInvoiceWithOrderCommand): Promise<InvoiceDto> {
    try {
      const invoiceStates = await this.queryBus.execute<
        InvoiceStateGetQuery,
        InvoiceStateDto[]
      >(new InvoiceStateGetQuery());

      const invoiceStatuses = await this.queryBus.execute<
        InvoiceStatusGetQuery,
        InvoiceStatusDto[]
      >(new InvoiceStatusGetQuery());

      const invoiceService = new InvoiceService();
      const orderItems =
        order['categories']?.flatMap((category) => category.items) || [];

      const createInvoiceData = invoiceService.createInvoice(
        { ...order, items: orderItems },
        invoiceStatuses,
        invoiceStates,
      );

      return this.commandBus.execute<CreateInvoiceCommand, InvoiceDto>(
        new CreateInvoiceCommand(createInvoiceData),
      );
    } catch (e) {
      this.logger.error(`Create invoice error: ${e}`);
    }
  }
}
