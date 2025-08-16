import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { PosConfigsSchema } from './pos-configs.schema';
import { EntitySchemaFactory } from '../../../common/database/entity-schema.factory';
import { PosConfigs, PosConfigsDetails } from '../../PosConfigs';

@Injectable()
export class PosConfigsSchemaFactory
  implements EntitySchemaFactory<PosConfigsSchema, PosConfigs>
{
  create(posConfigs: PosConfigs): PosConfigsSchema {
    return {
      _id: new ObjectId(posConfigs.id),
      posConfigsDetails: {
        ordersCoAccountId: posConfigs.posConfigsDetails.ordersCoAccountId,
        posName: posConfigs.posConfigsDetails.posName,
      },
    };
  }

  createFromSchema(posConfigsSchema: PosConfigsSchema): PosConfigs {
    const details = new PosConfigsDetails();
    details.ordersCoAccountId =
      posConfigsSchema.posConfigsDetails.ordersCoAccountId;
    details.posName = posConfigsSchema.posConfigsDetails.posName;

    return new PosConfigs(posConfigsSchema._id.toHexString(), details);
  }
}
