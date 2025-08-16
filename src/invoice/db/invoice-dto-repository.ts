import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { InvoiceSchema } from './invoice.schema';
import { Model } from 'mongoose';
import { plainToInstance } from 'class-transformer';
import { ObjectId } from 'mongodb';
import { InvoiceSchemaFactory } from './invoice-schema.factory';
import { InvoiceDto } from '@orders.co/billing-sdk';

@Injectable()
export class InvoiceDtoRepository {
  constructor(
    @InjectModel(InvoiceSchema.name)
    private readonly invoiceModel: Model<InvoiceSchema>,
    private readonly invoiceSchemaFactory: InvoiceSchemaFactory,
  ) {}

  async findAll(): Promise<InvoiceDto[]> {
    const invoices = await this.invoiceModel.find({}, {}, { lean: true });

    return plainToInstance(
      InvoiceDto,
      invoices.map((invoice) =>
        this.invoiceSchemaFactory.createFromSchema(invoice),
      ),
    );
  }

  async findById(id: string): Promise<InvoiceDto> {
    const invoice = await this.invoiceModel.findOne(
      { _id: new ObjectId(id) },
      {},
      { lean: true },
    );

    return plainToInstance(
      InvoiceDto,
      this.invoiceSchemaFactory.createFromSchema(invoice),
    );
  }
}
