import Stripe from 'stripe';

export class CreatePaymentRequestDto
  implements Stripe.PaymentIntentCreateParams, Stripe.RequestOptions
{
  amount: number;
  currency: string;
  confirm: boolean;
  customer?: string;
  application_fee_amount?: number;
  description?: string;
  statement_descriptor?: string;
  stripeAccount?: string;
  transferAccount?: string;
  businessId?: string;
  metadata?: Stripe.MetadataParam;
  payment_method?: string;
}
