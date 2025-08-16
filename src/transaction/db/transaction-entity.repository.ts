import { Injectable, Logger } from '@nestjs/common';
import { Model } from 'mongoose';
import { BaseEntityRepository } from '../../common/database/base-entity.repository';
import { TransactionSchema } from './transaction.schema';
import { Transaction } from '../Transaction';
import { InjectModel } from '@nestjs/mongoose';
import { TransactionSchemaFactory } from './transaction-schema.factory';

@Injectable()
export class TransactionEntityRepository extends BaseEntityRepository<
  TransactionSchema,
  Transaction
> {
  logger = new Logger(TransactionEntityRepository.name);
  constructor(
    @InjectModel(TransactionSchema.name)
    private readonly transactionModel: Model<TransactionSchema>,
    private readonly transactionSchemaFactory: TransactionSchemaFactory,
  ) {
    super(transactionModel, transactionSchemaFactory);
  }
}
