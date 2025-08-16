import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';
import { ForwardAccountEntityRepository } from './db/forward-account';
import { ForwardAccountSchemaFactory } from './db/forward-account';
import { ForwardAccountSchema } from './db/forward-account';
import { ForwardAccountFactory } from './forward-account.factory';
import { ForwardAccountCommandHandlers } from './commands';
import { ForwardAccountQueryHandlers } from './queries';

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: ForwardAccountSchema.name,
        schema: SchemaFactory.createForClass(ForwardAccountSchema),
      },
    ]),
  ],
  providers: [
    ForwardAccountEntityRepository,
    ForwardAccountSchemaFactory,
    ForwardAccountFactory,
    ...ForwardAccountCommandHandlers,
    ...ForwardAccountQueryHandlers,
  ],
  exports: [ForwardAccountEntityRepository, ForwardAccountFactory],
})
export class ForwardAccountModule {}
