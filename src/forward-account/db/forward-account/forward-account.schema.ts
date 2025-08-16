import { Prop, Schema } from '@nestjs/mongoose';
import { IdentifiableEntitySchema } from '../../../common/database/identifiable-entity.schema';
import { CaptureModeEnum } from '../../enum';

export class ForwardAccountDetails {
  @Prop({ type: String, required: true })
  businessId: string;

  @Prop({ type: String })
  businessUuid: string;

  @Prop({ type: String, required: true })
  accountId: string;

  @Prop({
    type: String,
    default: CaptureModeEnum.AUTHORIZE_AND_CAPTURE,
  })
  captureMode: CaptureModeEnum;

  @Prop({ type: Object, default: {} })
  metadata: Record<string, any>;
}

@Schema({
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
  timestamps: true,
  versionKey: false,
  collection: 'forward_account',
})
export class ForwardAccountSchema extends IdentifiableEntitySchema {
  @Prop({
    type: ForwardAccountDetails,
    default: () => new ForwardAccountDetails(),
    _id: false,
  })
  forwardAccountDetails: ForwardAccountDetails;
}
