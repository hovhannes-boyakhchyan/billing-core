import { OrderDto } from '@orders.co/order-sdk';

export class CreateInvoiceWithOrderCommand {
  constructor(public readonly order: OrderDto) {}
}
