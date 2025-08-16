import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { InvoiceCreatedEvent } from './invoice-created.event';
import { Logger } from '@nestjs/common';

@EventsHandler(InvoiceCreatedEvent)
export class InvoiceCreatedHandler
  implements IEventHandler<InvoiceCreatedEvent>
{
  private readonly logger = new Logger(InvoiceCreatedHandler.name);

  async handle(orderCreatedEvent: InvoiceCreatedEvent): Promise<void> {
    this.logger.log(`Invoice Created: ${orderCreatedEvent.invoiceId}`);
  }
}
