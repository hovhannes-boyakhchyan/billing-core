import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { EntityFactory } from '../common/database/entity.factory';
import { PaymentSystem, PaymentSystemDetails } from './PaymentSystem';
import { PaymentSystemEntityRepository } from './db/payment-system';
import { PaymentSystemEnum } from './enum';

@Injectable()
export class PaymentSystemFactory implements EntityFactory<PaymentSystem> {
  constructor(
    private readonly paymentSystemEntityRepository: PaymentSystemEntityRepository,
  ) {}

  async create(createPaymentSystemData: {
    businessId: string;
    businessUuid: string;
    paymentSystem: PaymentSystemEnum;
  }): Promise<PaymentSystem> {
    const paymentSystem = new PaymentSystem(new ObjectId().toHexString());

    const details = new PaymentSystemDetails();
    details.businessId = createPaymentSystemData.businessId;
    details.businessUuid = createPaymentSystemData.businessUuid;
    details.paymentSystem = createPaymentSystemData.paymentSystem;

    paymentSystem.paymentSystemDetails = details;

    await this.paymentSystemEntityRepository.create(paymentSystem);
    return paymentSystem;
  }
}
