import { CreateInvoiceRequestDto } from '@orders.co/billing-sdk';

export class CreateInvoiceCommand {
  constructor(
    public readonly createInvoiceRequestDto: CreateInvoiceRequestDto,
  ) {}
}
