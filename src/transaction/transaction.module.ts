import { Module } from '@nestjs/common';
import { TransactionControllers } from './controllers';
import { CqrsModule } from '@nestjs/cqrs';
import { TransactionEntityRepository } from './db/transaction-entity.repository';
import { TransactionSchemaFactory } from './db/transaction-schema.factory';
import { TransactionFactory } from './transaction.factory';
import { TransactionCommandHandlers } from './commands';
import { TransactionEventHandlers } from './events';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';
import { TransactionSchema } from './db/transaction.schema';
import { TransactionQueryHandlers } from './queries';
import { TransactionDtoRepository } from './db/transaction-dto-repository';

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: TransactionSchema.name,
        schema: SchemaFactory.createForClass(TransactionSchema),
      },
    ]),
  ],
  controllers: [...TransactionControllers],
  providers: [
    TransactionEntityRepository,
    TransactionDtoRepository,
    TransactionSchemaFactory,
    TransactionFactory,
    ...TransactionCommandHandlers,
    ...TransactionEventHandlers,
    ...TransactionQueryHandlers,
  ],
})
export class TransactionModule {}
