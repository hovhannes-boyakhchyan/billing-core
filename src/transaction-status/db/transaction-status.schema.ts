import { Prop, Schema } from '@nestjs/mongoose';

import { IdentifiableEntitySchema } from '../../common/database/identifiable-entity.schema';

@Schema({ _id: false })
export class Status {
  @Prop({ type: String })
  name: string;

  @Prop({ type: String })
  color: string;

  @Prop({ type: String })
  backgroundColor: string;

  @Prop({ type: String })
  displayName: string;

  @Prop({ type: Number })
  priority: number;

  @Prop({ type: Object })
  metadata: Record<string, any>;
}

@Schema({
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
  timestamps: true,
  versionKey: false,
  collection: 'transaction_status',
})
export class TransactionStatusSchema extends IdentifiableEntitySchema {
  @Prop({ type: Status, default: new Status() })
  status: Status;
}
