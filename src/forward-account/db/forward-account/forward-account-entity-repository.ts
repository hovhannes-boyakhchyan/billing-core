import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseEntityRepository } from '../../../common/database/base-entity.repository';
import { ForwardAccountSchema } from './forward-account.schema';
import { ForwardAccount } from '../../ForwardAccount';
import { ForwardAccountSchemaFactory } from './forward-account-schema.factory';

@Injectable()
export class ForwardAccountEntityRepository extends BaseEntityRepository<
  ForwardAccountSchema,
  ForwardAccount
> {
  logger = new Logger(ForwardAccountEntityRepository.name);
  constructor(
    @InjectModel(ForwardAccountSchema.name)
    private readonly forwardAccountModel: Model<ForwardAccountSchema>,
    private readonly forwardAccountSchemaFactory: ForwardAccountSchemaFactory,
  ) {
    super(forwardAccountModel, forwardAccountSchemaFactory);
  }
}
