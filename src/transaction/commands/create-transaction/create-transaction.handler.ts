import { CommandHandler, ICommandHandler, EventPublisher } from '@nestjs/cqrs';
import { CreateTransactionCommand } from './create-transaction.command';
import { TransactionFactory } from '../../transaction.factory';
import { plainToInstance } from 'class-transformer';
import { TransactionDto } from '@orders.co/billing-sdk';

@CommandHandler(CreateTransactionCommand)
export class CreateTransactionHandler
  implements ICommandHandler<CreateTransactionCommand>
{
  constructor(
    private readonly transactionFactory: TransactionFactory,
    private readonly eventPublisher: EventPublisher,
  ) {}
  async execute({
    createTransactionRequestDto,
  }: CreateTransactionCommand): Promise<TransactionDto> {
    const transaction = this.eventPublisher.mergeObjectContext(
      await this.transactionFactory.create(createTransactionRequestDto),
    );
    transaction.commit();

    console.log('transaction', JSON.stringify(transaction));

    console.log(
      'createdTransaction',
      JSON.stringify(
        plainToInstance(TransactionDto, transaction, {
          excludeExtraneousValues: true,
        }),
      ),
    );

    return plainToInstance(TransactionDto, transaction, {
      excludeExtraneousValues: true,
    });
  }
}
