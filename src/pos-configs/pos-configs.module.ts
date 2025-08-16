import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';
import { PosConfigsEntityRepository } from './db/pos-configs';
import { PosConfigsSchemaFactory } from './db/pos-configs';
import { PosConfigsSchema } from './db/pos-configs';
import { PosConfigsFactory } from './pos-configs.factory';
import { PosConfigsQueryHandlers } from './queries';

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      {
        name: PosConfigsSchema.name,
        schema: SchemaFactory.createForClass(PosConfigsSchema),
      },
    ]),
  ],
  providers: [
    PosConfigsEntityRepository,
    PosConfigsSchemaFactory,
    PosConfigsFactory,
    ...PosConfigsQueryHandlers,
  ],
  exports: [PosConfigsEntityRepository, PosConfigsFactory],
})
export class PosConfigsModule {} 