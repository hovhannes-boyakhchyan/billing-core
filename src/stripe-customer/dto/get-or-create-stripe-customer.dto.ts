export class GetOrCreateStripeCustomerDto {
  businessUuid: string;
  customerUuid: string;
  stripeAccount: string;
  customerInfo: {
    uuid?: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    email?: string;
  };
}
