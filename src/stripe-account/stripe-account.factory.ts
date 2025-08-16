import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { EntityFactory } from '../common/database/entity.factory';
import { StripeAccount, StripeAccountDetails } from './StripeAccount';
import { StripeAccountEntityRepository } from './db/stripe-account';

@Injectable()
export class StripeAccountFactory implements EntityFactory<StripeAccount> {
  constructor(
    private readonly stripeAccountEntityRepository: StripeAccountEntityRepository,
  ) {}

  async create(createStripeAccountData: {
    businessId: string;
    businessUuid: string;
    accountId: string;
  }): Promise<StripeAccount> {
    const details = new StripeAccountDetails();
    details.businessId = createStripeAccountData.businessId;
    details.businessUuid = createStripeAccountData.businessUuid;
    details.accountId = createStripeAccountData.accountId;

    const stripeAccount = new StripeAccount(
      new ObjectId().toHexString(),
      details,
    );

    await this.stripeAccountEntityRepository.create(stripeAccount);
    return stripeAccount;
  }
}
