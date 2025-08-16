import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { StripeAccountSchema } from './stripe-account.schema';
import { EntitySchemaFactory } from '../../../common/database/entity-schema.factory';
import { StripeAccount, StripeAccountDetails } from '../../StripeAccount';

@Injectable()
export class StripeAccountSchemaFactory
  implements EntitySchemaFactory<StripeAccountSchema, StripeAccount>
{
  create(stripeAccount: StripeAccount): StripeAccountSchema {
    return {
      _id: new ObjectId(stripeAccount.id),
      stripeAccountDetails: {
        businessId: stripeAccount.stripeAccountDetails.businessId,
        businessUuid: stripeAccount.stripeAccountDetails.businessUuid,
        accountId: stripeAccount.stripeAccountDetails.accountId,
        metadata: stripeAccount.stripeAccountDetails.metadata || {},
      },
    };
  }

  createFromSchema(stripeAccountSchema: StripeAccountSchema): StripeAccount {
    const details = new StripeAccountDetails();
    details.accountId = stripeAccountSchema.stripeAccountDetails.accountId;
    details.businessId = stripeAccountSchema.stripeAccountDetails.businessId;
    details.businessUuid =
      stripeAccountSchema.stripeAccountDetails.businessUuid;
    details.metadata = stripeAccountSchema.stripeAccountDetails.metadata || {};

    return new StripeAccount(stripeAccountSchema._id.toHexString(), details);
  }
}
