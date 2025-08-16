import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { EntityFactory } from '../common/database/entity.factory';
import { PosConfigs, PosConfigsDetails } from './PosConfigs';
import { PosConfigsEntityRepository } from './db/pos-configs';

@Injectable()
export class PosConfigsFactory implements EntityFactory<PosConfigs> {
  constructor(
    private readonly posConfigsEntityRepository: PosConfigsEntityRepository,
  ) {}

  async create(createPosConfigsData: {
    ordersCoAccountId: string;
    posName: string;
  }): Promise<PosConfigs> {
    const details = new PosConfigsDetails();
    details.ordersCoAccountId = createPosConfigsData.ordersCoAccountId;
    details.posName = createPosConfigsData.posName;

    const posConfigs = new PosConfigs(new ObjectId().toHexString(), details);

    await this.posConfigsEntityRepository.create(posConfigs);
    return posConfigs;
  }
}
