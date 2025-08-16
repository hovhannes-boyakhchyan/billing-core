import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseEntityRepository } from '../../../common/database/base-entity.repository';
import { PosConfigsSchema } from './pos-configs.schema';
import { PosConfigs } from '../../PosConfigs';
import { PosConfigsSchemaFactory } from './pos-configs-schema.factory';

@Injectable()
export class PosConfigsEntityRepository extends BaseEntityRepository<
  PosConfigsSchema,
  PosConfigs
> {
  logger = new Logger(PosConfigsEntityRepository.name);
  constructor(
    @InjectModel(PosConfigsSchema.name)
    private readonly posConfigsModel: Model<PosConfigsSchema>,
    private readonly posConfigsSchemaFactory: PosConfigsSchemaFactory,
  ) {
    super(posConfigsModel, posConfigsSchemaFactory);
  }
}
