import { Injectable } from '@nestjs/common';
import { EntitySchemaFactory } from '../../common/database/entity-schema.factory';
import { InvoiceSchema } from './invoice.schema';
import { Invoice } from '../Invoice';
import { ObjectId } from 'mongodb';

@Injectable()
export class InvoiceSchemaFactory
  implements EntitySchemaFactory<InvoiceSchema, Invoice>
{
  create(entity: Invoice): InvoiceSchema {
    return {
      _id: new ObjectId(entity.id),
      businessUuid: entity.businessUuid,
      invoice: {
        invoiceNumber: entity.invoiceNumber,
        invoiceType: entity.invoiceType,
        externalId: entity.externalId,
        businessUuid: entity.businessUuid,
        customerInfo: entity.customerInfo,
        items: entity.items,
        charges: entity.charges,
        status: entity.status,
        state: entity.state,
        orderDetails: entity.orderDetails,
        metadata: entity.metadata,
      },
    } as InvoiceSchema;
  }

  createFromSchema(schema: InvoiceSchema): Invoice {
    const invoice = new Invoice(schema._id.toHexString());

    invoice.invoiceNumber = schema.invoice.invoiceNumber;
    invoice.invoiceType = schema.invoice.invoiceType;
    invoice.externalId = schema.invoice.externalId;
    invoice.businessUuid = schema.invoice.businessUuid;
    invoice.customerInfo = schema.invoice.customerInfo;
    invoice.items = schema.invoice.items;
    invoice.charges = schema.invoice.charges;
    invoice.status = schema.invoice.status;
    invoice.state = schema.invoice.state;
    invoice.orderDetails = schema.invoice.orderDetails;
    invoice.metadata = schema.metadata;

    return invoice;
  }
}
