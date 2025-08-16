import { UpdatePaymentIntentRequestDto } from '../../services/forward-api/dto/request';

export class UpdatePaymentIntentCommand {
  constructor(
    public readonly updatePaymentIntentRequestDto: UpdatePaymentIntentRequestDto,
  ) {}
}
