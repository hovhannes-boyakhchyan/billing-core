import { UpdateInvoiceRequestDto } from '@orders.co/billing-sdk';

export class UpdateInvoiceCommand {
  constructor(
    public readonly invoiceId: string,
    public readonly updateInvoiceRequestDto: UpdateInvoiceRequestDto,
  ) {}
}
