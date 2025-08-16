import { IsNotEmpty, IsString } from 'class-validator';

export class CreatePaymentIntentRequestDto {
  @IsNotEmpty()
  @IsString()
  orderId: string;
}
