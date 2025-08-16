import { UpdatePaymentSystemRequestDto } from '../../dto/request';

export class UpdatePaymentSystemCommand {
  constructor(
    public readonly updatePaymentSystemRequestDto: UpdatePaymentSystemRequestDto,
  ) {}
}
