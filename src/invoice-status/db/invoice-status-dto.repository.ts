import { Model } from 'mongoose';
import { ObjectId } from 'mongodb';
import { InjectModel } from '@nestjs/mongoose';
import { plainToInstance } from 'class-transformer';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InvoiceStatusDto } from '@orders.co/billing-sdk';

import { InvoiceStatusSchema } from './invoice-status.schema';
import { InvoiceStatusSchemaFactory } from './invoice-status-schema.factory';
import { ErrorMessages } from '../../common/constants/error.messages';

@Injectable()
export class InvoiceStatusDtoRepository {
  constructor(
    @InjectModel(InvoiceStatusSchema.name)
    private readonly statusModel: Model<InvoiceStatusSchema>,
    private readonly statusSchemaFactory: InvoiceStatusSchemaFactory,
  ) {}

  async findAll(): Promise<InvoiceStatusDto[]> {
    const statuses = await this.statusModel.find({}, {}, { lean: true });

    return plainToInstance(
      InvoiceStatusDto,
      statuses.map((status) =>
        this.statusSchemaFactory.createFromSchema(status),
      ),
      { excludeExtraneousValues: true },
    );
  }

  async findById(id: string): Promise<InvoiceStatusDto> {
    const status = await this.statusModel.findOne(
      { _id: new ObjectId(id) },
      {},
      { lean: true },
    );

    if (!status) {
      throw new NotFoundException(ErrorMessages.INVOICE_STATUS_NOT_FOUND);
    }

    return plainToInstance(
      InvoiceStatusDto,
      this.statusSchemaFactory.createFromSchema(status),
      { excludeExtraneousValues: true },
    );
  }
}
