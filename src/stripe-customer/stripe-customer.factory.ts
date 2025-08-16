import { Injectable } from '@nestjs/common';
import { StripeCustomerEntityRepository } from './db/stripe-customer';
import { StripeCustomer, StripeCustomerDetails } from './StripeCustomer';

export interface CreateStripeCustomerData {
  businessId?: string;
  businessUuid: string;
  customerUuid: string;
  stripeCustomerId: string;
  initialStripeAccount: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  metadata?: Record<string, any>;
}

@Injectable()
export class StripeCustomerFactory {
  constructor(
    private readonly stripeCustomerEntityRepository: StripeCustomerEntityRepository,
  ) {}

  async create(data: CreateStripeCustomerData): Promise<StripeCustomer> {
    const stripeCustomerDetails = new StripeCustomerDetails(
      data.businessId,
      data.businessUuid,
      data.customerUuid,
      data.stripeCustomerId,
      data.initialStripeAccount,
      data.firstName,
      data.lastName,
      data.email,
      data.phoneNumber,
      data.metadata,
    );

    const stripeCustomer = new StripeCustomer(null, stripeCustomerDetails);

    await this.stripeCustomerEntityRepository.create(stripeCustomer);

    return stripeCustomer;
  }
}
