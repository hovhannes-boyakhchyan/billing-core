import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';

import { StatusQueryHandlers } from './queries';
import { TransactionStatusSchema } from './db/transaction-status.schema';
import { StatusControllers } from './controllers';
import { TransactionStatusSchemaFactory } from './db/transaction-status-schema.factory';
import { TransactionStatusDtoRepository } from './db/transaction-status-dto.repository';

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: TransactionStatusSchema.name,
        schema: SchemaFactory.createForClass(TransactionStatusSchema),
      },
    ]),
  ],
  controllers: [...StatusControllers],
  providers: [
    TransactionStatusDtoRepository,
    TransactionStatusSchemaFactory,
    ...StatusQueryHandlers,
  ],
})
export class TransactionStatusModule {}
