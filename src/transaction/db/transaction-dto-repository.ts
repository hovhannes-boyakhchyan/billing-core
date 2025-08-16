import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { TransactionSchema } from './transaction.schema';
import { Model } from 'mongoose';
import { plainToInstance } from 'class-transformer';
import { ObjectId } from 'mongodb';
import { TransactionSchemaFactory } from './transaction-schema.factory';
import { TransactionDto } from '@orders.co/billing-sdk';

@Injectable()
export class TransactionDtoRepository {
  constructor(
    @InjectModel(TransactionSchema.name)
    private readonly transactionModel: Model<TransactionSchema>,
    private readonly transactionSchemaFactory: TransactionSchemaFactory,
  ) {}

  async findById(id: string): Promise<TransactionDto> {
    const transaction = await this.transactionModel.findOne(
      { _id: new ObjectId(id) },
      {},
      { lean: true },
    );

    return plainToInstance(
      TransactionDto,
      this.transactionSchemaFactory.createFromSchema(transaction),
    );
  }
}
