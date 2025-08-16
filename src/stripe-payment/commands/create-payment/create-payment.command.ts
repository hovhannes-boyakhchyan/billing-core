import { CreatePaymentRequestDto } from '../../dto/request';

export class CreatePaymentCommand {
  constructor(
    public readonly createPaymentRequestDto: CreatePaymentRequestDto,
  ) {}
}
