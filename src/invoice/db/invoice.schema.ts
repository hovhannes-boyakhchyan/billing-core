import { Prop, Schema } from '@nestjs/mongoose';
import { IdentifiableEntitySchema } from '../../common/database/identifiable-entity.schema';
import { InvoiceSchema as Invoice } from '@orders.co/billing-schema-sdk';

@Schema({
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
  timestamps: true,
  versionKey: false,
  collection: 'invoice',
})
export class InvoiceSchema extends IdentifiableEntitySchema {
  @Prop({ type: Invoice, default: new Invoice() })
  invoice: Invoice;
}
