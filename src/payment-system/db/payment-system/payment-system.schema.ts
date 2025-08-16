import { Prop, Schema } from '@nestjs/mongoose';
import { IdentifiableEntitySchema } from '../../../common/database/identifiable-entity.schema';
import { PaymentSystemEnum } from '../../enum';

export class PaymentSystemDetails {
  @Prop({ type: String, required: true })
  businessId: string;

  @Prop({ type: String, required: true })
  businessUuid: string;

  @Prop({ type: String, default: PaymentSystemEnum.forward })
  paymentSystem: PaymentSystemEnum;
}

@Schema({
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
  timestamps: true,
  versionKey: false,
  collection: 'payment_system',
})
export class PaymentSystemSchema extends IdentifiableEntitySchema {
  @Prop({
    type: PaymentSystemDetails,
    default: () => new PaymentSystemDetails(),
    _id: false,
  })
  paymentSystemDetails: PaymentSystemDetails;
}
