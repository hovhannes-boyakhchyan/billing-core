import { OrderDto } from '@orders.co/order-sdk';
import { ApplicationFeeCalculatorDto } from '../../../billing/dto/response';
import { PosConfigs } from '../../../pos-configs/PosConfigs';

export class CreatePaymentRequestDto {
  businessUuid: string;
  invoiceId: string;
  forwardPaymentMethod: string;
  forwardPaymentIntentId: string;
  order: OrderDto;
  applicationFee: ApplicationFeeCalculatorDto;
  posConfigs: PosConfigs;
  customerInfo: {
    uuid?: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    email?: string;
  };
}
