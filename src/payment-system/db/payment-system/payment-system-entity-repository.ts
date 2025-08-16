import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseEntityRepository } from '../../../common/database/base-entity.repository';
import { PaymentSystemSchema } from './payment-system.schema';
import { PaymentSystem } from '../../PaymentSystem';
import { PaymentSystemSchemaFactory } from './payment-system-schema.factory';

@Injectable()
export class PaymentSystemEntityRepository extends BaseEntityRepository<
  PaymentSystemSchema,
  PaymentSystem
> {
  logger = new Logger(PaymentSystemEntityRepository.name);
  constructor(
    @InjectModel(PaymentSystemSchema.name)
    private readonly paymentSystemModel: Model<PaymentSystemSchema>,
    private readonly paymentSystemSchemaFactory: PaymentSystemSchemaFactory,
  ) {
    super(paymentSystemModel, paymentSystemSchemaFactory);
  }
}
