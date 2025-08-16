import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { PaymentSystemSchema } from './payment-system.schema';
import { PaymentSystem, PaymentSystemDetails } from '../../PaymentSystem';
import { EntitySchemaFactory } from '../../../common/database/entity-schema.factory';

@Injectable()
export class PaymentSystemSchemaFactory
  implements EntitySchemaFactory<PaymentSystemSchema, PaymentSystem>
{
  create(paymentSystemData: PaymentSystem): PaymentSystemSchema {
    return {
      _id: new ObjectId(paymentSystemData.id),
      paymentSystemDetails: {
        businessId: paymentSystemData.paymentSystemDetails.businessId,
        businessUuid: paymentSystemData.paymentSystemDetails.businessUuid,
        paymentSystem: paymentSystemData.paymentSystemDetails.paymentSystem,
      },
    };
  }

  createFromSchema(paymentSystemSchema: PaymentSystemSchema): PaymentSystem {
    const paymentSystemDetails = new PaymentSystemDetails();
    paymentSystemDetails.businessId =
      paymentSystemSchema.paymentSystemDetails.businessId;
    paymentSystemDetails.businessUuid =
      paymentSystemSchema.paymentSystemDetails.businessUuid;
    paymentSystemDetails.paymentSystem =
      paymentSystemSchema.paymentSystemDetails.paymentSystem;

    return new PaymentSystem(
      paymentSystemSchema._id.toHexString(),
      paymentSystemDetails,
    );
  }
}
