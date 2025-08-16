import { CreateTransactionRequestDto } from '@orders.co/billing-sdk';

export class CreateTransactionCommand {
  constructor(
    public readonly createTransactionRequestDto: CreateTransactionRequestDto,
  ) {}
}
