import { Model } from 'mongoose';
import { ObjectId } from 'mongodb';
import { InjectModel } from '@nestjs/mongoose';
import { plainToInstance } from 'class-transformer';
import { Injectable, NotFoundException } from '@nestjs/common';

import { InvoiceStateSchema } from './invoice-state.schema';
import { InvoiceStateSchemaFactory } from './invoice-state-schema.factory';
import { ErrorMessages } from '../../common/constants/error.messages';
import { InvoiceStateDto } from '@orders.co/billing-sdk';

@Injectable()
export class InvoiceStateDtoRepository {
  constructor(
    @InjectModel(InvoiceStateSchema.name)
    private readonly stateModel: Model<InvoiceStateSchema>,
    private readonly stateSchemaFactory: InvoiceStateSchemaFactory,
  ) {}

  async findAll(): Promise<InvoiceStateDto[]> {
    const states = await this.stateModel.find({}, {}, { lean: true });

    return plainToInstance(
      InvoiceStateDto,
      states.map((state) => this.stateSchemaFactory.createFromSchema(state)),
      { excludeExtraneousValues: true },
    );
  }

  async findById(id: string): Promise<InvoiceStateDto> {
    const state = await this.stateModel.findOne(
      { _id: new ObjectId(id) },
      {},
      { lean: true },
    );

    if (!state) {
      throw new NotFoundException(ErrorMessages.INVOICE_STATE_NOT_FOUND);
    }

    return plainToInstance(
      InvoiceStateDto,
      this.stateSchemaFactory.createFromSchema(state),
      { excludeExtraneousValues: true },
    );
  }
}
