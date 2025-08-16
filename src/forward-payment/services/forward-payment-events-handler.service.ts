import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { OrderDto } from '@orders.co/order-sdk';
import { PaymentSystemEnum } from '@orders.co/billing-sdk';
import { TransactionSchema as Transaction } from '@orders.co/billing-schema-sdk';
import { PaymentIntentResponseDto } from './forward-api/dto/response';
import { CloudConsumerService, OmsCoreService } from '../../common/services';
import { ForwardAuthResponseTextEnum } from './forward-api/enums';
import { PaymentHelperService } from '../../billing/services';
import { ForwardApiService } from './forward-api/forward-api.service';

@Injectable()
export class ForwardPaymentEventsHandlerService implements OnModuleInit {
  private readonly logger = new Logger(ForwardPaymentEventsHandlerService.name);
  constructor(
    private readonly omsCoreService: OmsCoreService,
    private readonly paymentHelperService: PaymentHelperService,
    private readonly consumerService: CloudConsumerService,
    private readonly forwardApiService: ForwardApiService,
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
        topics: [process.env.FORWARD_PAYMENT_INTENT_CAPTURED],
      },
      config: {
        groupId: process.env.FORWARD_EVENTS_HANDLER_GROUP_ID,
      },

      onMessage: async (message, topic) => {
        console.log('------topic--------', topic);
        const data: PaymentIntentResponseDto = JSON.parse(
          message.value.toString(),
        );
        try {
          await this.forwardEventHandler(data);
        } catch (error) {
          this.logger.error('Error processing Kafka message:', error.stack);
        }
      },
    });
  }

  async forwardEventHandler(event: PaymentIntentResponseDto) {
    try {
      const { id, payment_intent_id, account_id, metadata } = event || {};

      if (
        event?.auth_response_text !== ForwardAuthResponseTextEnum.APPROVAL &&
        event?.auth_response_text !== ForwardAuthResponseTextEnum.SUCCESS
      ) {
        return;
      }

      const order = await this.omsCoreService.findOne(metadata.orderId);

      if (!order) {
        this.logger.error('Can not find order with id ' + metadata.orderId);
        return;
      }

      const isProcessed = this.checkProcessedEvent(order, event);
      if (isProcessed) {
        return;
      }

      const paymentIntent = await this.forwardApiService.getPaymentIntentById({
        paymentIntentId: payment_intent_id || id,
        accountId: account_id,
      });

      await this.paymentHelperService.updateOrderAfterPayment(
        { ...paymentIntent, payment_system: PaymentSystemEnum.forward },
        order,
        metadata.invoiceId,
      );
    } catch (e) {
      this.logger.error(`ForwardEventProcessor error: ${e}`);
    }
  }

  checkProcessedEvent(
    order: OrderDto,
    event: PaymentIntentResponseDto,
  ): boolean {
    const transactions = order.metadata?.transactions || [];
    return transactions.some(
      (transaction: Transaction) =>
        transaction.paymentInfo?.['retRef'] === event.id,
    );
  }
}
