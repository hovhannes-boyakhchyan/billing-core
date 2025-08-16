import { PaymentSystemEnum } from '@orders.co/billing-sdk';

export class StripePaymentEventDto {
  payment_system?: PaymentSystemEnum;
  id: string;
  object: string;
  account: string;
  api_version: string;
  context: string;
  created: number;
  data: {
    object: PaymentIntent;
  };
  livemode: boolean;
  pending_webhooks: number;
  request: {
    id: string;
    idempotency_key: string;
  };
  type: string;
}

class PaymentIntent {
  id: string;
  object: string;
  amount: number;
  amount_capturable: number;
  amount_details: {
    tip: Record<string, unknown>;
  };
  amount_received: number;
  application: string;
  application_fee_amount: number;
  automatic_payment_methods: {
    allow_redirects: string;
    enabled: boolean;
  };
  canceled_at: number | null;
  cancellation_reason: string | null;
  capture_method: string;
  client_secret: string;
  confirmation_method: string;
  created: number;
  currency: string;
  customer: string;
  description: string;
  invoice: string | null;
  last_payment_error: string | null;
  latest_charge: string;
  livemode: boolean;
  metadata: {
    invoiceId: string;
    provider: string;
    orderId: string;
    alias: string;
  };
  next_action: unknown;
  on_behalf_of: string | null;
  payment_method: string;
  payment_method_configuration_details: {
    id: string;
    parent: string;
  };
  payment_method_options: {
    card: {
      installments: unknown;
      mandate_options: unknown;
      network: string | null;
      request_three_d_secure: string;
    };
    link: {
      persistent_token: unknown;
    };
  };
  payment_method_types: string[];
  processing: unknown;
  receipt_email: string | null;
  review: string | null;
  setup_future_usage: string | null;
  shipping: string | null;
  source: string | null;
  statement_descriptor: string;
  statement_descriptor_suffix: string | null;
  status: string;
  transfer_data: string | null;
  transfer_group: string | null;
  charges: {
    object: string;
    data: Charge[];
    has_more: boolean;
    total_count: number;
    url: string;
  };
}

class Charge {
  id: string;
  object: string;
  amount: number;
  amount_captured: number;
  amount_refunded: number;
  application: string;
  application_fee: string | null;
  application_fee_amount: number;
  balance_transaction: string;
  billing_details: {
    address: {
      city: string | null;
      country: string | null;
      line1: string | null;
      line2: string | null;
      postal_code: string | null;
      state: string | null;
    };
    email: string | null;
    name: string | null;
    phone: string | null;
    tax_id: string | null;
  };
  calculated_statement_descriptor: string;
  captured: boolean;
  created: number;
  currency: string;
  customer: string;
  description: string;
  destination: string | null;
  dispute: string | null;
  disputed: boolean;
  failure_balance_transaction: string | null;
  failure_code: string | null;
  failure_message: string | null;
  fraud_details: Record<string, unknown>;
  invoice: string | null;
  livemode: boolean;
  metadata: {
    invoiceId: string;
    provider: string;
    orderId: string;
    alias: string;
  };
  on_behalf_of: string | null;
  order: string | null;
  outcome: {
    advice_code: string | null;
    network_advice_code: string | null;
    network_decline_code: string | null;
    network_status: string;
    reason: string | null;
    risk_level: string;
    risk_score: number;
    seller_message: string;
    type: string;
  };
  paid: boolean;
  payment_intent: string;
  payment_method: string;
  payment_method_details: {
    card: {
      amount_authorized: number;
      authorization_code: string;
      brand: string;
      checks: {
        address_line1_check: string | null;
        address_postal_code_check: string | null;
        cvc_check: string;
      };
      country: string;
      exp_month: number;
      exp_year: number;
      extended_authorization: {
        status: string;
      };
      fingerprint: string;
      funding: string;
      incremental_authorization: {
        status: string;
      };
      installments: unknown;
      last4: string;
      mandate: unknown;
      multicapture: {
        status: string;
      };
      network: string;
      network_token: {
        used: boolean;
      };
      network_transaction_id: string;
      overcapture: {
        maximum_amount_capturable: number;
        status: string;
      };
      regulated_status: string;
      three_d_secure: unknown;
      wallet: unknown;
    };
    type: string;
  };
  radar_options: Record<string, unknown>;
  receipt_email: string | null;
  receipt_number: string | null;
  receipt_url: string;
  refunded: boolean;
  refunds: {
    object: string;
    data: unknown[];
    has_more: boolean;
    total_count: number;
    url: string;
  };
  review: string | null;
  shipping: string | null;
  source: string | null;
  source_transfer: string | null;
  statement_descriptor: string;
  statement_descriptor_suffix: string | null;
  status: string;
  transfer_data: string | null;
  transfer_group: string | null;
}
