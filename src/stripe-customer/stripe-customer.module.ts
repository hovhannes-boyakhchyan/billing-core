import { Module } from '@nestjs/common';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';
import { CqrsModule } from '@nestjs/cqrs';
import { HttpModule } from '@nestjs/axios';
import {
  StripeCustomerEntityRepository,
  StripeCustomerSchema,
  StripeCustomerSchemaFactory,
} from './db/stripe-customer';
import { StripeCustomerFactory } from './stripe-customer.factory';
import {
  CreateStripeCustomerHandler,
  GetOrCreateStripeCustomerHandler,
} from './commands';
import { StripeCustomerGetByParamsHandler } from './queries';
import { StripeApiService } from '../stripe-payment/services';

@Module({
  imports: [
    HttpModule,
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: StripeCustomerSchema.name,
        schema: SchemaFactory.createForClass(StripeCustomerSchema),
      },
    ]),
  ],
  providers: [
    StripeCustomerEntityRepository,
    StripeCustomerSchemaFactory,
    StripeCustomerFactory,
    CreateStripeCustomerHandler,
    GetOrCreateStripeCustomerHandler,
    StripeCustomerGetByParamsHandler,
    StripeApiService,
  ],
  exports: [StripeCustomerEntityRepository, StripeCustomerFactory],
})
export class StripeCustomerModule {}
