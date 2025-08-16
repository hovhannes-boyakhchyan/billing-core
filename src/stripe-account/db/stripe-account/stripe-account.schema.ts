import { Prop, Schema } from '@nestjs/mongoose';
import { IdentifiableEntitySchema } from '../../../common/database/identifiable-entity.schema';

export class StripeAccountDetails {
  @Prop({ type: String, required: true })
  businessId: string;

  @Prop({ type: String })
  businessUuid: string;

  @Prop({ type: String, required: true })
  accountId: string;

  @Prop({ type: Object, default: {} })
  metadata: Record<string, any>;
}

@Schema({
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
  timestamps: true,
  versionKey: false,
  collection: 'stripe_account',
})
export class StripeAccountSchema extends IdentifiableEntitySchema {
  @Prop({
    type: StripeAccountDetails,
    default: () => new StripeAccountDetails(),
    _id: false,
  })
  stripeAccountDetails: StripeAccountDetails;
}
