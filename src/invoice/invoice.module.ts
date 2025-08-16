import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { InvoiceEntityRepository } from './db/invoice-entity.repository';
import { InvoiceSchemaFactory } from './db/invoice-schema.factory';
import { InvoiceFactory } from './invoice.factory';
import { InvoiceCommandHandlers } from './commands';
import { InvoiceEventHandlers } from './events';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';
import { InvoiceSchema } from './db/invoice.schema';
import { InvoiceQueryHandlers } from './queries';
import { InvoiceDtoRepository } from './db/invoice-dto-repository';
import { InvoiceControllers } from './controllers';

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: InvoiceSchema.name,
        schema: SchemaFactory.createForClass(InvoiceSchema),
      },
    ]),
  ],
  controllers: [...InvoiceControllers],
  providers: [
    InvoiceEntityRepository,
    InvoiceDtoRepository,
    InvoiceSchemaFactory,
    InvoiceFactory,
    ...InvoiceCommandHandlers,
    ...InvoiceEventHandlers,
    ...InvoiceQueryHandlers,
  ],
})
export class InvoiceModule {}
