import { Model } from 'mongoose';
import { ObjectId } from 'mongodb';
import { InjectModel } from '@nestjs/mongoose';
import { plainToInstance } from 'class-transformer';
import { Injectable, NotFoundException } from '@nestjs/common';

import { TransactionStatusSchema } from './transaction-status.schema';
import { TransactionStatusSchemaFactory } from './transaction-status-schema.factory';
import { ErrorMessages } from '../../common/constants/error.messages';
import { TransactionStatusDto } from '@orders.co/billing-sdk';

@Injectable()
export class TransactionStatusDtoRepository {
  constructor(
    @InjectModel(TransactionStatusSchema.name)
    private readonly statusModel: Model<TransactionStatusSchema>,
    private readonly statusSchemaFactory: TransactionStatusSchemaFactory,
  ) {}

  async findAll(): Promise<TransactionStatusDto[]> {
    const statuses = await this.statusModel.find({}, {}, { lean: true });

    return plainToInstance(
      TransactionStatusDto,
      statuses.map((status) =>
        this.statusSchemaFactory.createFromSchema(status),
      ),
      { excludeExtraneousValues: true },
    );
  }

  async findById(id: string): Promise<TransactionStatusDto> {
    const status = await this.statusModel.findOne(
      { _id: new ObjectId(id) },
      {},
      { lean: true },
    );

    if (!status) {
      throw new NotFoundException(ErrorMessages.TRANSACTION_STATUS_NOT_FOUND);
    }

    return plainToInstance(
      TransactionStatusDto,
      this.statusSchemaFactory.createFromSchema(status),
      { excludeExtraneousValues: true },
    );
  }
}
