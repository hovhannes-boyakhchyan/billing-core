import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { PaymentSystemEnum } from '../../../payment-system/enum';

export class UpdatePaymentSystemRequestDto {
  @IsOptional()
  @IsString()
  accountId?: string;

  @IsNotEmpty()
  @IsEnum(PaymentSystemEnum)
  paymentSystem: PaymentSystemEnum;

  @IsNotEmpty()
  @IsString()
  businessId: string;

  @IsNotEmpty()
  @IsString()
  businessUuid: string;
}
