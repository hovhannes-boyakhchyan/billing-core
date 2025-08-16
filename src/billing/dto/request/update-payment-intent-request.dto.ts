import { IsNotEmpty, IsString } from 'class-validator';

export class UpdatePaymentIntentRequestDto {
  @IsNotEmpty()
  @IsString()
  orderId: string;

  @IsNotEmpty()
  @IsString()
  paymentIntentId: string;
}
