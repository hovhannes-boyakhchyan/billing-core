import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';

import { StatusQueryHandlers } from './queries';
import { InvoiceStatusSchema } from './db/invoice-status.schema';
import { StatusControllers } from './controllers';
import { InvoiceStatusSchemaFactory } from './db/invoice-status-schema.factory';
import { InvoiceStatusDtoRepository } from './db/invoice-status-dto.repository';

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: InvoiceStatusSchema.name,
        schema: SchemaFactory.createForClass(InvoiceStatusSchema),
      },
    ]),
  ],
  controllers: [...StatusControllers],
  providers: [
    InvoiceStatusDtoRepository,
    InvoiceStatusSchemaFactory,
    ...StatusQueryHandlers,
  ],
})
export class InvoiceStatusModule {}
