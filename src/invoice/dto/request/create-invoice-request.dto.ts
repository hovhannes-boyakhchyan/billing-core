import { IsOptional, IsString } from 'class-validator';
import { CreateInvoiceRequestDto } from '@orders.co/billing-sdk';

export class ExtendedCreateInvoiceRequestDto extends CreateInvoiceRequestDto {
  @IsString()
  @IsOptional()
  invoiceNumber: string;
}
