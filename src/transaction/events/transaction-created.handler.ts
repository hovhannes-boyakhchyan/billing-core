import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { TransactionCreatedEvent } from './transaction-created.event';
import { Logger } from '@nestjs/common';

@EventsHandler(TransactionCreatedEvent)
export class TransactionCreatedHandler
  implements IEventHandler<TransactionCreatedEvent>
{
  private readonly logger = new Logger(TransactionCreatedHandler.name);

  async handle(orderCreatedEvent: TransactionCreatedEvent): Promise<void> {
    this.logger.log(`Transaction Created: ${orderCreatedEvent.transactionId}`);
  }
}
