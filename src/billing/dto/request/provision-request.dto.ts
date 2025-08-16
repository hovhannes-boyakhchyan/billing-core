import { IsEnum, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { PaymentSystemEnum } from '../../../payment-system/enum';

class PaymentSystemInfoDto {
  @IsNotEmpty()
  @IsString()
  businessId: string;

  @IsNotEmpty()
  @IsString()
  businessUuid: string;

  @IsNotEmpty()
  @IsEnum(PaymentSystemEnum)
  paymentSystem: PaymentSystemEnum;

  @IsNotEmpty()
  @IsString()
  accountId: string;
}

export class ProvisionRequestDto {
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => PaymentSystemInfoDto)
  paymentSystemInfo: PaymentSystemInfoDto;
}
