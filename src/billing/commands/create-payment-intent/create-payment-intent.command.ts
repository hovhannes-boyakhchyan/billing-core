import { CreatePaymentIntentRequestDto } from '../../dto/request';

export class CreatePaymentIntentCommand {
  constructor(
    public readonly createPaymentIntentRequestDto: CreatePaymentIntentRequestDto,
  ) {}
}
