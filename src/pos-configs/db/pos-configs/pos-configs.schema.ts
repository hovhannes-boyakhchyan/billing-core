import { Prop, Schema } from '@nestjs/mongoose';
import { IdentifiableEntitySchema } from '../../../common/database/identifiable-entity.schema';

export class PosConfigsDetails {
  @Prop({ type: String })
  ordersCoAccountId: string;

  @Prop({ type: String })
  posName: string;
}

@Schema({
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
  timestamps: true,
  versionKey: false,
  collection: 'pos_configs',
})
export class PosConfigsSchema extends IdentifiableEntitySchema {
  @Prop({
    type: PosConfigsDetails,
    default: () => new PosConfigsDetails(),
    _id: false,
  })
  posConfigsDetails: PosConfigsDetails;
}
