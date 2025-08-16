import { Prop, Schema } from '@nestjs/mongoose';
import { IdentifiableEntitySchema } from '../../../common/database/identifiable-entity.schema';

export class StripeCustomerDetails {
  @Prop({ type: String, required: true })
  businessId: string;

  @Prop({ type: String })
  businessUuid: string;

  @Prop({ type: String, required: true })
  customerUuid: string;

  @Prop({ type: String })
  stripeCustomerId: string;

  @Prop({ type: String })
  initialStripeAccount: string;

  @Prop({ type: String })
  firstName: string;

  @Prop({ type: String })
  lastName: string;

  @Prop({ type: String })
  email: string;

  @Prop({ type: String })
  phoneNumber: string;

  @Prop({ type: Object, default: {} })
  metadata: Record<string, any>;
}

@Schema({
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
  timestamps: true,
  versionKey: false,
  collection: 'stripe_customer',
})
export class StripeCustomerSchema extends IdentifiableEntitySchema {
  @Prop({
    type: StripeCustomerDetails,
    default: () => new StripeCustomerDetails(),
    _id: false,
  })
  stripeCustomerDetails: StripeCustomerDetails;
}
