import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class TipApplyRequestDto {
  @IsNumber()
  kitchen: number;
  @IsNumber()
  @IsOptional()
  driver?: number;
}

export class CustomerInfoRequestDto {
  @IsOptional()
  @IsString()
  uuid?: string;

  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsString()
  phoneNumber?: string;

  @IsOptional()
  @IsString()
  email?: string;
}

export class CreatePaymentRequestDto {
  @IsNotEmpty()
  @IsString()
  orderId: string;

  @ValidateNested()
  @IsOptional()
  @Type(() => TipApplyRequestDto)
  tipInfo?: TipApplyRequestDto;

  @IsOptional()
  @IsString()
  forwardPaymentIntentId?: string;

  @IsOptional()
  @IsString()
  forwardPaymentMethod?: string;

  @ValidateNested()
  @IsOptional()
  @Type(() => CustomerInfoRequestDto)
  customerInfo?: CustomerInfoRequestDto;
}
