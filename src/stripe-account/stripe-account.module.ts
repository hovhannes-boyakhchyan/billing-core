import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';
import { StripeAccountEntityRepository } from './db/stripe-account';
import { StripeAccountSchemaFactory } from './db/stripe-account';
import { StripeAccountSchema } from './db/stripe-account';
import { StripeAccountFactory } from './stripe-account.factory';
import { StripeAccountCommandHandlers } from './commands';
import { StripeAccountQueryHandlers } from './queries';
import { StripeAccountControllers } from './controllers';

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: StripeAccountSchema.name,
        schema: SchemaFactory.createForClass(StripeAccountSchema),
      },
    ]),
  ],
  controllers: [...StripeAccountControllers],
  providers: [
    StripeAccountEntityRepository,
    StripeAccountSchemaFactory,
    StripeAccountFactory,
    ...StripeAccountCommandHandlers,
    ...StripeAccountQueryHandlers,
  ],
  exports: [StripeAccountEntityRepository, StripeAccountFactory],
})
export class StripeAccountModule {}
