import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseEntityRepository } from '../../../common/database/base-entity.repository';
import { StripeAccountSchema } from './stripe-account.schema';
import { StripeAccount } from '../../StripeAccount';
import { StripeAccountSchemaFactory } from './stripe-account-schema.factory';

@Injectable()
export class StripeAccountEntityRepository extends BaseEntityRepository<
  StripeAccountSchema,
  StripeAccount
> {
  logger = new Logger(StripeAccountEntityRepository.name);
  constructor(
    @InjectModel(StripeAccountSchema.name)
    private readonly stripeAccountModel: Model<StripeAccountSchema>,
    private readonly stripeAccountSchemaFactory: StripeAccountSchemaFactory,
  ) {
    super(stripeAccountModel, stripeAccountSchemaFactory);
  }
}
