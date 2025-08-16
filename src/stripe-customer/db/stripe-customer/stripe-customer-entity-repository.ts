import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseEntityRepository } from '../../../common/database/base-entity.repository';
import { StripeCustomerSchema } from './stripe-customer.schema';
import { StripeCustomer } from '../../StripeCustomer';
import { StripeCustomerSchemaFactory } from './stripe-customer-schema.factory';

@Injectable()
export class StripeCustomerEntityRepository extends BaseEntityRepository<
  StripeCustomerSchema,
  StripeCustomer
> {
  logger = new Logger(StripeCustomerEntityRepository.name);
  constructor(
    @InjectModel(StripeCustomerSchema.name)
    private readonly stripeCustomerModel: Model<StripeCustomerSchema>,
    private readonly stripeCustomerSchemaFactory: StripeCustomerSchemaFactory,
  ) {
    super(stripeCustomerModel, stripeCustomerSchemaFactory);
  }
}
