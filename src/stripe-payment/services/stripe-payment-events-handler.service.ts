import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { OrderDto } from '@orders.co/order-sdk';
import { PaymentSystemEnum } from '@orders.co/billing-sdk';
import { TransactionSchema as Transaction } from '@orders.co/billing-schema-sdk';
import { LocalConsumerService, OmsCoreService } from '../../common/services';
import { PaymentHelperService } from '../../billing/services';

@Injectable()
export class StripePaymentEventsHandlerService implements OnModuleInit {
  private readonly logger = new Logger(StripePaymentEventsHandlerService.name);
  constructor(
    private readonly omsCoreService: OmsCoreService,
    private readonly paymentHelperService: PaymentHelperService,
    private readonly consumerService: LocalConsumerService,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.initializeKafkaConsumer();
  }

  private async initializeKafkaConsumer(): Promise<void> {
    try {
      await this.consumeTaskEvent();
    } catch (error) {
      this.logger.error('Failed to initialize Kafka consumer:', error.stack);
    }
  }

  private async consumeTaskEvent() {
    await this.consumerService.consume({
      topics: {
        topics: [process.env.STRIPE_PAYMENT_INTENT_SUCCEEDED],
      },
      config: {
        groupId: process.env.STRIPE_EVENTS_HANDLER_GROUP_ID,
      },

      onMessage: async (message, topic) => {
        console.log('------topic--------', topic);
        const event = JSON.parse(message.value.toString());
        try {
          await this.stripeEventHandler(event);
        } catch (error) {
          this.logger.error('Error processing Kafka message:', error.stack);
        }
      },
    });
  }

  async stripeEventHandler(event) {
    try {
      const eventObject = event?.data?.object;

      const { status, metadata } = eventObject || {};

      if (status !== 'succeeded') {
        return;
      }

      const order = await this.omsCoreService.findOne(metadata.orderId);

      if (!order) {
        this.logger.error('Can not find order with id ' + metadata.orderId);
        return;
      }

      const isProcessed = this.checkProcessedEvent(order, eventObject);
      if (isProcessed) {
        return;
      }

      await this.paymentHelperService.updateOrderAfterPayment(
        {
          ...event,
          payment_system: PaymentSystemEnum.stripe,
        },
        order,
        metadata.invoiceId,
      );
    } catch (e) {
      this.logger.error(`StripeEventProcessor error: ${e}`);
    }
  }

  checkProcessedEvent(order: OrderDto, event): boolean {
    const transactions = order.metadata?.transactions || [];
    return transactions.some(
      (transaction: Transaction) =>
        transaction.paymentInfo?.['retRef'] === event.id,
    );
  }
}
