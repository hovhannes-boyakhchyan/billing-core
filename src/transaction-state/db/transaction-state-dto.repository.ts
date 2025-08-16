import { Model } from 'mongoose';
import { ObjectId } from 'mongodb';
import { InjectModel } from '@nestjs/mongoose';
import { plainToInstance } from 'class-transformer';
import { Injectable, NotFoundException } from '@nestjs/common';
import { TransactionStateDto } from '@orders.co/billing-sdk';

import { TransactionStateSchema } from './transaction-state.schema';
import { TransactionStateSchemaFactory } from './transaction-state-schema.factory';
import { ErrorMessages } from '../../common/constants/error.messages';

@Injectable()
export class TransactionStateDtoRepository {
  constructor(
    @InjectModel(TransactionStateSchema.name)
    private readonly stateModel: Model<TransactionStateSchema>,
    private readonly stateSchemaFactory: TransactionStateSchemaFactory,
  ) {}

  async findAll(): Promise<TransactionStateDto[]> {
    const states = await this.stateModel.find({}, {}, { lean: true });

    return plainToInstance(
      TransactionStateDto,
      states.map((state) => this.stateSchemaFactory.createFromSchema(state)),
      { excludeExtraneousValues: true },
    );
  }

  async findById(id: string): Promise<TransactionStateDto> {
    const state = await this.stateModel.findOne(
      { _id: new ObjectId(id) },
      {},
      { lean: true },
    );

    if (!state) {
      throw new NotFoundException(ErrorMessages.INVOICE_STATE_NOT_FOUND);
    }

    return plainToInstance(
      TransactionStateDto,
      this.stateSchemaFactory.createFromSchema(state),
      { excludeExtraneousValues: true },
    );
  }
}
