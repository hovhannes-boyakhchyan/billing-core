import { Prop, Schema } from '@nestjs/mongoose';

import { IdentifiableEntitySchema } from '../../common/database/identifiable-entity.schema';

@Schema({ _id: false })
export class State {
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
  collection: 'transaction_state',
})
export class TransactionStateSchema extends IdentifiableEntitySchema {
  @Prop({ type: State, default: new State() })
  state: State;
}
