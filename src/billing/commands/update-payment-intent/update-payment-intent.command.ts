import { UpdatePaymentIntentRequestDto } from '../../dto/request';

export class UpdatePaymentIntentCommand {
  constructor(
    public readonly updatePaymentIntentRequestDto: UpdatePaymentIntentRequestDto,
  ) {}
}
