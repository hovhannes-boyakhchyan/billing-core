import { AggregateRoot } from '@nestjs/cqrs';

export class StripeCustomerDetails {
  businessId: string;
  businessUuid: string;
  customerUuid: string;
  stripeCustomerId: string;
  initialStripeAccount: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  metadata: Record<string, any>;

  constructor(
    businessId?: string,
    businessUuid?: string,
    customerUuid?: string,
    stripeCustomerId?: string,
    initialStripeAccount?: string,
    firstName?: string,
    lastName?: string,
    email?: string,
    phoneNumber?: string,
    metadata?: Record<string, any>,
  ) {
    this.businessId = businessId || '';
    this.businessUuid = businessUuid || '';
    this.customerUuid = customerUuid || '';
    this.stripeCustomerId = stripeCustomerId || '';
    this.initialStripeAccount = initialStripeAccount || '';
    this.firstName = firstName || '';
    this.lastName = lastName || '';
    this.email = email || '';
    this.phoneNumber = phoneNumber || '';
    this.metadata = metadata || {};
  }
}

export class StripeCustomer extends AggregateRoot {
  id: string;
  stripeCustomerDetails: StripeCustomerDetails;

  constructor(id: string, stripeCustomerDetails: StripeCustomerDetails) {
    super();
    this.id = id;
    this.stripeCustomerDetails = stripeCustomerDetails;
  }
}
