import { Injectable } from '@nestjs/common';
import { Transaction } from './Transaction';
import { EntityFactory } from '../common/database/entity.factory';
import { TransactionCreatedEvent } from './events/transaction-created.event';
import { TransactionEntityRepository } from './db/transaction-entity.repository';
import { ObjectId } from 'mongodb';
import {
  CreateTransactionRequestDto,
  ITransactionEmployeeInfo,
  ITransactionPaymentInfo,
  ITransactionState,
  ITransactionStatus,
  ITransactionTender,
  TransactionEmployeeInfoRequestDto,
  TransactionPaymentInfoRequestDto,
  TransactionStateRequestDto,
  TransactionStatusRequestDto,
  TransactionTenderRequestDto,
} from '@orders.co/billing-sdk';

@Injectable()
export class TransactionFactory implements EntityFactory<Transaction> {
  constructor(
    private readonly transactionEntityRepository: TransactionEntityRepository,
  ) {}

  async create(
    transactionCreationData: CreateTransactionRequestDto,
  ): Promise<Transaction> {
    const transaction = new Transaction(new ObjectId().toHexString());

    transaction.transactionType = transactionCreationData.transactionType;
    transaction.tender = transactionCreationData.tender
      ? this.createTender(transactionCreationData.tender)
      : null;
    transaction.amount = transactionCreationData.amount ?? 0;
    transaction.tendered = transactionCreationData.tendered ?? 0;
    transaction.changed = transactionCreationData.changed ?? 0;
    transaction.state = transactionCreationData.state
      ? this.createState(transactionCreationData.state)
      : null;
    transaction.status = transactionCreationData.status
      ? this.createStatus(transactionCreationData.status)
      : null;
    transaction.paymentInfo = transactionCreationData.paymentInfo
      ? this.createPaymentInfo(transactionCreationData.paymentInfo)
      : null;
    transaction.employeeInfo = transactionCreationData.employeeInfo
      ? this.createEmployeeInfo(transactionCreationData.employeeInfo)
      : null;
    transaction.customerInfo = transactionCreationData.customerInfo ?? null;
    transaction.businessUuid = transactionCreationData.businessUuid ?? null;
    transaction.orderNumber = transactionCreationData.orderNumber ?? null;
    transaction.orderUuid = transactionCreationData.orderUuid ?? null;
    transaction.invoiceId = transactionCreationData.invoiceId ?? null;
    transaction.provider = transactionCreationData.provider ?? null;
    transaction.metadata = transactionCreationData.metadata;

    await this.transactionEntityRepository.create(transaction);
    transaction.apply(new TransactionCreatedEvent(transaction.id));
    return transaction;
  }

  createPaymentInfo(
    paymentInfo: TransactionPaymentInfoRequestDto,
  ): ITransactionPaymentInfo {
    return {
      merchantId: paymentInfo.merchantId ?? null,
      token: paymentInfo.token ?? null,
      tender: {
        method: paymentInfo.tender?.method ?? null,
        enabled: paymentInfo.tender?.enabled ?? null,
        visible: paymentInfo.tender?.visible ?? null,
        instructions: paymentInfo.tender?.instructions ?? null,
      },
      retRef: paymentInfo.retRef ?? null,
      lastFour: paymentInfo.lastFour ?? null,
      cardType: paymentInfo.cardType ?? null,
      pin: paymentInfo.pin ?? null,
      aid: paymentInfo.aid ?? null,
      authCode: paymentInfo.authCode ?? null,
      amount: paymentInfo.amount ?? null,
      expiry: paymentInfo.expiry ?? null,
      account: paymentInfo.account ?? null,
      postal: paymentInfo.postal ?? null,
      feeValue: paymentInfo.feeValue ?? null,
      feeAmount: paymentInfo.feeAmount ?? null,
      feeType: paymentInfo.feeType ?? null,
      feeFormat: paymentInfo.feeFormat ?? null,
      paymentSystem: paymentInfo.paymentSystem ?? null,
      debug: paymentInfo.debug ?? null,
    };
  }

  createEmployeeInfo(
    employeeInfo: TransactionEmployeeInfoRequestDto,
  ): ITransactionEmployeeInfo {
    return {
      uuid: employeeInfo.uuid ?? null,
      firstName: employeeInfo.firstName ?? null,
      lastName: employeeInfo.lastName ?? null,
      initials: employeeInfo.initials ?? null,
    };
  }

  createState(stateRequest: TransactionStateRequestDto): ITransactionState {
    return {
      _id: stateRequest._id ?? null,
      name: stateRequest.name ?? null,
      displayName: stateRequest.displayName ?? null,
    };
  }

  createStatus(statusRequest: TransactionStatusRequestDto): ITransactionStatus {
    return {
      _id: statusRequest._id ?? null,
      name: statusRequest.name ?? null,
      displayName: statusRequest.displayName ?? null,
    };
  }

  createTender(
    transactionTender: TransactionTenderRequestDto,
  ): ITransactionTender {
    return {
      method: transactionTender.method || null,
      enabled: transactionTender.enabled || false,
      visible: transactionTender.visible || false,
      instructions: transactionTender.instructions || null,
    };
  }
}
