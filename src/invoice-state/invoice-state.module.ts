import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';

import { StateQueryHandlers } from './queries';
import { InvoiceStateSchema } from './db/invoice-state.schema';
import { StateControllers } from './controllers';
import { InvoiceStateSchemaFactory } from './db/invoice-state-schema.factory';
import { InvoiceStateDtoRepository } from './db/invoice-state-dto.repository';

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: InvoiceStateSchema.name,
        schema: SchemaFactory.createForClass(InvoiceStateSchema),
      },
    ]),
  ],
  controllers: [...StateControllers],
  providers: [
    InvoiceStateDtoRepository,
    InvoiceStateSchemaFactory,
    ...StateQueryHandlers,
  ],
})
export class InvoiceStateModule {}
