import { Injectable } from '@nestjs/common';
import { EntitySchemaFactory } from '../../common/database/entity-schema.factory';
import { TransactionSchema } from './transaction.schema';
import { Transaction } from '../Transaction';
import { ObjectId } from 'mongodb';

@Injectable()
export class TransactionSchemaFactory
  implements EntitySchemaFactory<TransactionSchema, Transaction>
{
  create(entity: Transaction): TransactionSchema {
    console.log('entity.paymentInfo', entity.paymentInfo);
    return {
      _id: new ObjectId(entity.id),
      businessUuid: entity.businessUuid,
      transaction: {
        transactionType: entity.transactionType,
        tender: entity.tender,
        amount: entity.amount,
        surchargeAmount: entity.surchargeAmount,
        state: entity.state,
        status: entity.status,
        paymentInfo: entity.paymentInfo,
        employeeInfo: entity.employeeInfo,
        customerInfo: entity.customerInfo,
        businessUuid: entity.businessUuid,
        orderNumber: entity.orderNumber,
        orderUuid: entity.orderUuid,
        invoiceId: entity.invoiceId,
        tendered: entity.tendered,
        changed: entity.changed,
        internalNote: entity.internalNote,
        provider: entity.provider,
        skipInBalanceCalculation: entity.skipInBalanceCalculation,
        metadata: entity.metadata,
      },
    };
  }

  createFromSchema(schema: TransactionSchema): Transaction {
    const transaction = new Transaction(schema._id.toHexString());

    transaction.transactionType = schema.transaction.transactionType;
    transaction.tender = schema.transaction.tender;
    transaction.amount = schema.transaction.amount;
    transaction.status = schema.transaction.status;
    transaction.state = schema.transaction.state;
    transaction.paymentInfo = schema.transaction.paymentInfo;
    transaction.employeeInfo = schema.transaction.employeeInfo;
    transaction.businessUuid = schema.transaction.businessUuid;
    transaction.orderNumber = schema.transaction.orderNumber;
    transaction.orderUuid = schema.transaction.orderUuid;
    transaction.invoiceId = schema.transaction.invoiceId;
    transaction.skipInBalanceCalculation =
      schema.transaction.skipInBalanceCalculation;
    transaction.metadata = schema.metadata;

    return transaction;
  }
}
