import { DeliveryProviderEnum } from '../../enum';

export class CreateDeliveryRequestDto {
  addressInfo: object;
  beReadyTime?: Date;
  deliveryInstructions?: string;
  customerInfo: {
    firstName: string;
    lastName?: string;
    phone: string;
    email?: string;
  };
  meetAtDoor?: boolean;
  tip?: number;
  provider: DeliveryProviderEnum;
  metadata?: object;
  driverInfo?: {
    _id?: string;
    firstname?: string;
    lastname?: string;
  };
  orderNumber: string;
  orderId: string;
  orderUuid: string;
  isScheduled?: boolean;
  orderValue?: number;
  itemCount?: number;
  items: {
    title: string;
    quantity: number;
    price: number;
  }[];
  tax?: number;
}
