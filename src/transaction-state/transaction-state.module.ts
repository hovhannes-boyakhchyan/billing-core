import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';

import { StateQueryHandlers } from './queries';
import { TransactionStateSchema } from './db/transaction-state.schema';
import { StateControllers } from './controllers';
import { TransactionStateSchemaFactory } from './db/transaction-state-schema.factory';
import { TransactionStateDtoRepository } from './db/transaction-state-dto.repository';

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: TransactionStateSchema.name,
        schema: SchemaFactory.createForClass(TransactionStateSchema),
      },
    ]),
  ],
  controllers: [...StateControllers],
  providers: [
    TransactionStateDtoRepository,
    TransactionStateSchemaFactory,
    ...StateQueryHandlers,
  ],
})
export class TransactionStateModule {}
