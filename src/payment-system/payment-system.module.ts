import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { PaymentSystemCommandHandlers } from './commands';
import { PaymentSystemQueryHandlers } from './queries';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';
import {
  PaymentSystemEntityRepository,
  PaymentSystemSchema,
  PaymentSystemSchemaFactory,
} from './db/payment-system';
import { PaymentSystemFactory } from './payment-system.factory';
import { PaymentSystemControllers } from './controllers';

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: PaymentSystemSchema.name,
        schema: SchemaFactory.createForClass(PaymentSystemSchema),
      },
    ]),
  ],
  controllers: [...PaymentSystemControllers],
  providers: [
    PaymentSystemEntityRepository,
    PaymentSystemSchemaFactory,
    PaymentSystemFactory,
    ...PaymentSystemCommandHandlers,
    ...PaymentSystemQueryHandlers,
  ],
  exports: [PaymentSystemEntityRepository, PaymentSystemFactory],
})
export class PaymentSystemModule {}
