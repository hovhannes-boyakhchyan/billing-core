import { ObjectId } from 'mongodb';
import { Injectable } from '@nestjs/common';

import { TransactionStatus } from '../TransactionStatus';
import { TransactionStatusSchema } from './transaction-status.schema';
import { EntitySchemaFactory } from '../../common/database/entity-schema.factory';

@Injectable()
export class TransactionStatusSchemaFactory
  implements EntitySchemaFactory<TransactionStatusSchema, TransactionStatus>
{
  create(entity: TransactionStatus): TransactionStatusSchema {
    return {
      _id: new ObjectId(entity.id),
      status: {
        name: entity.name,
        color: entity.color,
        backgroundColor: entity.backgroundColor,
        displayName: entity.displayName,
        priority: entity.priority,
        metadata: entity.metadata,
      },
    };
  }

  createFromSchema(schema: TransactionStatusSchema): TransactionStatus {
    const status = new TransactionStatus(schema._id.toHexString());

    status.name = schema.status.name;
    status.color = schema.status.color;
    status.backgroundColor = schema.status.backgroundColor;
    status.displayName = schema.status.displayName;
    status.priority = schema.status.priority;
    status.metadata = schema.status.metadata;

    return status;
  }

  update(entity: Partial<TransactionStatus>): Partial<TransactionStatusSchema> {
    return {
      status: {
        name: entity.name,
        color: entity.color,
        backgroundColor: entity.backgroundColor,
        displayName: entity.displayName,
        priority: entity.priority,
        metadata: entity.metadata,
      },
    };
  }
}
