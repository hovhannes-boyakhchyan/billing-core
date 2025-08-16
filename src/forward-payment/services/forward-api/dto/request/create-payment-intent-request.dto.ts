export class CreateForwardPaymentIntentsRequestDto {
  amount: number;
  currency?: string;
  accountId: string;
  applicationFeeAmount?: number;
  description?: string;
  metadata?: {
    [name: string]: string | number | null;
  };
  autoConfirm: boolean;
  capture: boolean;
  paymentMethodId?: string;
  ordersCoAccountId?: string;
  restaurantMailbox?: string;
  orderNumber?: string;
  orderId?: string;
}
