import { Injectable, Logger } from '@nestjs/common';
import { Model } from 'mongoose';
import { BaseEntityRepository } from '../../common/database/base-entity.repository';
import { InvoiceSchema } from './invoice.schema';
import { Invoice } from '../Invoice';
import { InjectModel } from '@nestjs/mongoose';
import { InvoiceSchemaFactory } from './invoice-schema.factory';

@Injectable()
export class InvoiceEntityRepository extends BaseEntityRepository<
  InvoiceSchema,
  Invoice
> {
  logger = new Logger(InvoiceEntityRepository.name);
  constructor(
    @InjectModel(InvoiceSchema.name)
    private readonly invoiceModel: Model<InvoiceSchema>,
    private readonly invoiceSchemaFactory: InvoiceSchemaFactory,
  ) {
    super(invoiceModel, invoiceSchemaFactory);
  }
}
