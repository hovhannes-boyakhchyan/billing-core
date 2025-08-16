import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { EntityFactory } from '../common/database/entity.factory';
import { ForwardAccount, ForwardAccountDetails } from './ForwardAccount';
import { ForwardAccountEntityRepository } from './db/forward-account';

@Injectable()
export class ForwardAccountFactory implements EntityFactory<ForwardAccount> {
  constructor(
    private readonly forwardAccountEntityRepository: ForwardAccountEntityRepository,
  ) {}

  async create(createForwardAccountData: {
    businessId: string;
    businessUuid: string;
    accountId: string;
  }): Promise<ForwardAccount> {
    const details = new ForwardAccountDetails();
    details.businessId = createForwardAccountData.businessId;
    details.businessUuid = createForwardAccountData.businessUuid;
    details.accountId = createForwardAccountData.accountId;

    const forwardAccount = new ForwardAccount(
      new ObjectId().toHexString(),
      details,
    );

    await this.forwardAccountEntityRepository.create(forwardAccount);
    return forwardAccount;
  }
}
