export class UpdatePaymentIntentRequestDto {
  id: string;
  autoConfirm?: boolean;
  paymentMethodId?: string;
  amount?: number;
  accountId?: string;
  applicationFeeAmount?: number;
  metadata?: {
    [name: string]: string | number | null;
  };
  capture?: boolean;
  ordersCoAccountId?: string;
  restaurantMailbox?: string;
  orderNumber?: string;
  orderId?: string;
}
