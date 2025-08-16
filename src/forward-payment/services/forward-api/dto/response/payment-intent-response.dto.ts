import { PaymentIntentStatusEnum } from '../../enums';
import { PaymentResponseDto } from './payment-response.dto';
import { PaymentSystemEnum } from '../../../../../payment-system/enum';

export class PaymentIntentResponseDto {
  id: string;
  entity: string;
  payment_intent_id: string;
  status: PaymentIntentStatusEnum;
  amount: number;
  amount_authorized: number;
  amount_captured: number;
  amount_refunded: number;
  amount_voided: number;
  amount_disputed: number;
  tax_amount: number;
  tip_amount: number;
  surcharge_amount: number;
  payment_splits: [
    {
      account_id: string;
      amount: number;
      description: string;
    },
  ];
  order_details?: {
    po_number: string;
    tax_exempt: boolean;
    tax_amount: number;
    freight_amount: number;
    duty_amount: number;
    initiated_by: string;
    order_date: string;
    ship_to_zip: string;
    ship_from_zip: string;
    ship_to_country: string;
    items: [
      {
        line_number: number;
        material: string;
        description: string;
        upc: number;
        quantity: number;
        uom: string;
        unit_cost: number;
        net_amount: number;
        tax_amount: number;
        tax_exempt: boolean;
        discount_amount: number;
      },
    ];
  };
  capture: boolean;
  currency: string;
  latest_payment?: PaymentResponseDto;
  disputed?: boolean;
  dispute_id?: string;
  external: boolean;
  partner_id: string;
  business_id: string;
  account_id: string;
  reference_id?: string;
  user_fields?: {
    [name: string]: string | number | null;
  };
  cancellation_reason?: string;
  description?: string;
  created_at: string;
  updated_at: string;
  cancelled_at?: string;
  captured_at?: string;
  settlement_status?: string; // settled or unsettled
  settled_at?: string;
  payment_system?: PaymentSystemEnum;
  auth_response_text: string;
  metadata: {
    paymentIntent: string;
    alias: string;
    orderId: string;
    provider: string;
    invoiceId: string;
  };
}
