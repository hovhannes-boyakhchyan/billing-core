import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { ForwardAccountSchema } from './forward-account.schema';
import { EntitySchemaFactory } from '../../../common/database/entity-schema.factory';
import { ForwardAccount, ForwardAccountDetails } from '../../ForwardAccount';

@Injectable()
export class ForwardAccountSchemaFactory
  implements EntitySchemaFactory<ForwardAccountSchema, ForwardAccount>
{
  create(forwardAccount: ForwardAccount): ForwardAccountSchema {
    return {
      _id: new ObjectId(forwardAccount.id),
      forwardAccountDetails: {
        businessId: forwardAccount.forwardAccountDetails.businessId,
        businessUuid: forwardAccount.forwardAccountDetails.businessUuid,
        accountId: forwardAccount.forwardAccountDetails.accountId,
        captureMode: forwardAccount.forwardAccountDetails.captureMode,
        metadata: forwardAccount.forwardAccountDetails.metadata || {},
      },
    };
  }

  createFromSchema(forwardAccountSchema: ForwardAccountSchema): ForwardAccount {
    const details = new ForwardAccountDetails();
    details.accountId = forwardAccountSchema.forwardAccountDetails.accountId;
    details.captureMode =
      forwardAccountSchema.forwardAccountDetails.captureMode;
    details.businessId = forwardAccountSchema.forwardAccountDetails.businessId;
    details.businessUuid =
      forwardAccountSchema.forwardAccountDetails.businessUuid;
    details.metadata =
      forwardAccountSchema.forwardAccountDetails.metadata || {};

    return new ForwardAccount(forwardAccountSchema._id.toHexString(), details);
  }
}
