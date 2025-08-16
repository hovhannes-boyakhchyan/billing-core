import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { StripeCustomerSchema } from './stripe-customer.schema';
import { EntitySchemaFactory } from '../../../common/database/entity-schema.factory';
import { StripeCustomer, StripeCustomerDetails } from '../../StripeCustomer';

@Injectable()
export class StripeCustomerSchemaFactory
  implements EntitySchemaFactory<StripeCustomerSchema, StripeCustomer>
{
  create(stripeCustomer: StripeCustomer): StripeCustomerSchema {
    return {
      _id: new ObjectId(stripeCustomer.id),
      stripeCustomerDetails: {
        businessId: stripeCustomer.stripeCustomerDetails.businessId,
        businessUuid: stripeCustomer.stripeCustomerDetails.businessUuid,
        customerUuid: stripeCustomer.stripeCustomerDetails.customerUuid,
        stripeCustomerId: stripeCustomer.stripeCustomerDetails.stripeCustomerId,
        initialStripeAccount:
          stripeCustomer.stripeCustomerDetails.initialStripeAccount,
        firstName: stripeCustomer.stripeCustomerDetails.firstName,
        lastName: stripeCustomer.stripeCustomerDetails.lastName,
        email: stripeCustomer.stripeCustomerDetails.email,
        phoneNumber: stripeCustomer.stripeCustomerDetails.phoneNumber,
        metadata: stripeCustomer.stripeCustomerDetails.metadata || {},
      },
    };
  }

  createFromSchema(stripeCustomerSchema: StripeCustomerSchema): StripeCustomer {
    const details = new StripeCustomerDetails();
    details.businessId = stripeCustomerSchema.stripeCustomerDetails.businessId;
    details.businessUuid =
      stripeCustomerSchema.stripeCustomerDetails.businessUuid;
    details.customerUuid =
      stripeCustomerSchema.stripeCustomerDetails.customerUuid;
    details.stripeCustomerId =
      stripeCustomerSchema.stripeCustomerDetails.stripeCustomerId;
    details.initialStripeAccount =
      stripeCustomerSchema.stripeCustomerDetails.initialStripeAccount;
    details.firstName = stripeCustomerSchema.stripeCustomerDetails.firstName;
    details.lastName = stripeCustomerSchema.stripeCustomerDetails.lastName;
    details.email = stripeCustomerSchema.stripeCustomerDetails.email;
    details.phoneNumber =
      stripeCustomerSchema.stripeCustomerDetails.phoneNumber;
    details.metadata =
      stripeCustomerSchema.stripeCustomerDetails.metadata || {};

    return new StripeCustomer(stripeCustomerSchema._id.toHexString(), details);
  }
}
