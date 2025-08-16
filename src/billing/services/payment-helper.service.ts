import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import {
  BillingService,
  PaymentSystemEnum,
  TransactionDto,
  TransactionStateDto,
  TransactionStatusDto,
} from '@orders.co/billing-sdk';
import { EOrderType, OrderDto, OrderHelper } from '@orders.co/order-sdk';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { TransactionSchema as Transaction } from '@orders.co/billing-schema-sdk';
import { PaymentIntentResponseDto } from '../../forward-payment/services/forward-api/dto/response';
import {
  OmsCoreService,
  PosBackService,
  TableManagementService,
} from '../../common/services';
import { TransactionStateGetQuery } from '../../transaction-state/queries/transaction-state-get/transaction-state-get.query';
import { TransactionStatusGetQuery } from '../../transaction-status/queries/transaction-status-get/transaction-status-get.query';
import { CreateTransactionCommand } from '../../transaction/commands/create-transaction/create-transaction.command';
import { DeliveryProviderEnum } from '../../common/services/pos-back/enum';
import { ErrorMessages } from '../../common/constants/error.messages';
import { ApplicationFeeCalculatorDto } from '../dto/response';
import { StripePaymentEventDto } from '../../stripe-payment/services/dto';

@Injectable()
export class PaymentHelperService {
  private readonly logger = new Logger(PaymentHelperService.name);
  constructor(
    private readonly omsCoreService: OmsCoreService,
    private readonly tableManagementService: TableManagementService,
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
    private readonly posBackService: PosBackService,
  ) {}

  async updateOrderAfterPayment(
    payment,
    order: OrderDto,
    invoiceId: string,
  ): Promise<void> {
    try {
      const { success, transactions } = await this.createTransaction(
        payment,
        order,
        invoiceId,
      );

      if (success) {
        const balanceDue = order.charges.balanceDue;
        const rewardAmount = order.charges.rewardAmount;
        const stateData = await this.omsCoreService.getStates();
        const statusData = await this.omsCoreService.getStatuses();

        const orderMetadata = {
          ...(payment?.metadata?.applicationFeeAdjusted === 'yes'
            ? {
                applicationFeeAdjustment: {
                  applicationFeeAdjustmentReason:
                    payment.metadata?.applicationFeeAdjustmentReason,
                  applicationFeeDue: payment.metadata?.applicationFeeDue,
                  applicationFeeDetails: JSON.parse(
                    payment.metadata?.applicationFeeDetails,
                  ),
                },
              }
            : {}),
          ...order.metadata,
          transactions: [
            ...(order.metadata?.transactions ?? []),
            ...transactions,
          ],
          paidTip: order.charges?.tipInfo?.kitchen || 0,
        };

        let updatedOrder = OrderHelper.payStateChange(
          structuredClone({
            ...order,
            metadata: orderMetadata,
          }),
          { employeeInfo: order.employeeInfo },
          stateData,
        ).updatedOrder;

        console.log('provider', order.provider);
        if (order.provider === 'pos') {
          updatedOrder = OrderHelper.payStatusChange(
            structuredClone(updatedOrder),
            { employeeInfo: updatedOrder.employeeInfo },
            statusData,
          ).updatedOrder;
        }

        await this.orderRewardProcessing(
          updatedOrder,
          rewardAmount,
          balanceDue,
        );
        if (
          updatedOrder.provider === 'pos' &&
          (updatedOrder.orderType === EOrderType.phone_order_delivery ||
            updatedOrder.orderType === EOrderType.catering_delivery) &&
          !updatedOrder.deliveryInfo?.delivery?.deliveryId
        ) {
          await this.orderDeliveryProcessing(updatedOrder);
        }

        await this.omsCoreService.update(updatedOrder._id, updatedOrder);

        if (
          order.provider === 'pos' &&
          order.orderType === EOrderType.dine_in
        ) {
          console.log('RMQ_TABLE_MANAGEMENT_QUEUE_NAME', process.env.RMQ_TABLE_MANAGEMENT_QUEUE_NAME);
          await this.tableManagementService.setTableStateAndStatusFromOrder(
            updatedOrder.uuid,
          );
        }
      } else {
        throw new Error(ErrorMessages.PAYMENT_FAILED);
      }
    } catch (e) {
      throw new BadRequestException(e);
    }
  }

  async orderRewardProcessing(
    order: OrderDto,
    rewardAmount: number,
    balanceDue: number,
  ): Promise<OrderDto> {
    try {
      if (!order?.customerInfo?.uuid) {
        return;
      }
      if (rewardAmount && rewardAmount > 0) {
        await this.posBackService.redemptionCreate({
          businessUuid: order.businessUuid || '',
          orderNumber: order.orderNumber,
          rewardAmount,
          customerUuid: order.customerInfo.uuid || '',
        });

        this.logger.log('Reward redemption created');
      }

      if (balanceDue > 0) {
        await this.posBackService.rewardCreate({
          businessUuid: order.businessUuid || '',
          orderNumber: order.orderNumber,
          totalPrice: balanceDue,
          customerUuid: order.customerInfo?.uuid || '',
        });

        const calcEarnedRewardPoints =
          await this.posBackService.convertEarnedAmountToPoints({
            amount: balanceDue,
            businessUuid: order.businessUuid,
          });
        const earnedRewardPoints = calcEarnedRewardPoints?.value || 0;

        order.charges.earnedRewardPoints =
          (order.charges.earnedRewardPoints || 0) + earnedRewardPoints;

        const calcEarnedRewardAmount =
          await this.posBackService.convertRewardPointsToUsd({
            rewardPoints: earnedRewardPoints,
            businessUuid: order.businessUuid,
          });

        order.charges.earnedRewardAmount =
          (order.charges.earnedRewardAmount || 0) +
            calcEarnedRewardAmount?.value || 0;

        this.logger.log('Reward created');
      }

      return order;
    } catch (error) {
      console.log(`OrderRewardProcessing error: ${error}`);
    }
  }

  async createTransaction(
    payment: PaymentIntentResponseDto | StripePaymentEventDto,
    order: OrderDto,
    invoiceId: string,
  ) {
    try {
      let isSuccess = true;
      const [transactionStateData, transactionStatusData] = await Promise.all([
        this.queryBus.execute<TransactionStateGetQuery, TransactionStateDto[]>(
          new TransactionStateGetQuery(),
        ),
        this.queryBus.execute<
          TransactionStatusGetQuery,
          TransactionStatusDto[]
        >(new TransactionStatusGetQuery()),
      ]);

      const billing = new BillingService(
        process.env.NODE_ENV as 'stage' | 'prod',
      );
      const employeeInfo = {
        uuid: order.employeeInfo?.uuid,
        firstName: order.employeeInfo?.firstName,
        lastName: order.employeeInfo?.lastName,
        initials: order.employeeInfo?.initials,
      };

      console.log('orderUuid', order.uuid, order.orderNumber);

      const transactionsData = [];

      if (payment.payment_system === PaymentSystemEnum.forward) {
        const createForwardTransactionData =
          await billing.processForwardPayment(
            {
              paymentIntent: payment as PaymentIntentResponseDto,
              employeeInfo,
              customerInfo: order.customerInfo,
              businessUuid: order.businessUuid,
              orderUuid: order.uuid,
              orderNumber: order.orderNumber,
              provider: order.provider,
              metadata: {
                displayNumber: order.displayNumber,
              },
            },
            transactionStatusData,
            transactionStateData,
            invoiceId,
          );

        console.log(
          'createForwardTransactionData',
          JSON.stringify(createForwardTransactionData),
        );
        transactionsData.push(...createForwardTransactionData.transactions);
        isSuccess = createForwardTransactionData.success;
      } else if (payment.payment_system === PaymentSystemEnum.stripe) {
        const createStripeTransactionData = await billing.processStripePayment(
          {
            paymentEvent: payment as StripePaymentEventDto,
            employeeInfo,
            customerInfo: order.customerInfo,
            businessUuid: order.businessUuid,
            orderUuid: order.uuid,
            orderNumber: order.orderNumber,
            provider: order.provider,
            metadata: {
              displayNumber: order.displayNumber,
            },
          },
          transactionStatusData,
          transactionStateData,
          invoiceId,
        );

        console.log(
          'createStripeTransactionData',
          JSON.stringify(createStripeTransactionData),
        );
        transactionsData.push(...createStripeTransactionData.transactions);
        isSuccess = createStripeTransactionData.success;
      }

      const rewardAmount = order.charges?.rewardAmount ?? 0;
      if (rewardAmount > 0) {
        const rewardPoints = await this.posBackService.convertAmountToPoints({
          amount: rewardAmount,
          businessUuid: order?.businessUuid,
        });
        const createRewardTransactionData = await billing.payReward(
          rewardAmount,
          rewardPoints?.value || 0,
          transactionStatusData,
          transactionStateData,
          invoiceId,
          order.businessUuid,
          employeeInfo,
          order.customerInfo,
          order.orderNumber,
          order.uuid,
          order.provider,
          {
            displayNumber: order.displayNumber,
          },
        );
        transactionsData.push(...createRewardTransactionData.transactions);
      }

      const createdTransactions = await Promise.all(
        transactionsData.map((tx) =>
          this.commandBus.execute<CreateTransactionCommand, TransactionDto>(
            new CreateTransactionCommand(tx),
          ),
        ),
      );

      console.log('createdTransactions', JSON.stringify(createdTransactions));
      return {
        success: isSuccess,
        transactions: transactionsData,
      };
    } catch (e) {
      this.logger.error(`Create transaction error: ${e}`);
      return { success: false, transactions: [] };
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

  async orderDeliveryProcessing(order: OrderDto): Promise<OrderDto> {
    try {
      const deliveryInfo = order.deliveryInfo;
      const deliveryRequestPayload = {
        addressInfo: deliveryInfo.addressInfo,
        beReadyTime: order.beReadyTime,
        customerInfo: {
          phone: order.customerInfo.phoneNumber,
          ...order.customerInfo,
        },
        meetAtDoor: deliveryInfo.meetAtDoor,
        tip: order.charges?.tipInfo?.driver,
        provider: deliveryInfo.quote?.provider as DeliveryProviderEnum,
        metadata: {},
        driverInfo: {},
        orderNumber: order.orderNumber,
        orderId: order._id,
        orderUuid: order.uuid,
        isScheduled: order.isScheduled,
        orderValue: order.charges.subTotal,
        itemCount: order.items?.length || 1,
        items: order.items?.map((item) => ({
          title: item.name.en,
          quantity: item.count,
          price: item.price,
        })),
        tax: order.charges.taxAmount,
      };
      console.log(
        '------deliveryRequestPayload------',
        JSON.stringify(deliveryRequestPayload),
      );
      order.deliveryInfo = await this.posBackService.createDelivery(
        deliveryRequestPayload,
        order.businessUuid,
      );
      return order;
    } catch (error) {
      console.log(`orderDeliveryProcessing error: ${error}`);
    }
  }

  applicationFeeCalculator(order: OrderDto): ApplicationFeeCalculatorDto {
    if (order.deliveryInfo?.quote?.provider === DeliveryProviderEnum.SELF) {
      return {
        amount: 0,
        details: {
          deliveryFee: 0,
          driverTip: 0,
        },
      };
    }

    const deliveryFee = order?.deliveryInfo?.quote?.fee ?? 0;
    const driverTip = (order?.charges?.tipInfo?.driver ?? 0) * 100;
    return {
      amount: Math.round(deliveryFee + driverTip),
      details: {
        deliveryFee,
        driverTip,
      },
    };
  }
}
