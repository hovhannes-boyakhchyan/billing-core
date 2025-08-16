import { Prop, Schema } from '@nestjs/mongoose';
import { IdentifiableEntitySchema } from '../../common/database/identifiable-entity.schema';
import { TransactionSchema as Transaction } from '@orders.co/billing-schema-sdk';

@Schema({
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
  timestamps: true,
  versionKey: false,
  collection: 'transaction',
})
export class TransactionSchema extends IdentifiableEntitySchema {
  @Prop({ type: Transaction, default: new Transaction() })
  transaction: Transaction;
}
