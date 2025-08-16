import { ObjectId } from 'mongodb';
import { Injectable } from '@nestjs/common';

import { TransactionState } from '../TransactionState';
import { TransactionStateSchema } from './transaction-state.schema';
import { EntitySchemaFactory } from '../../common/database/entity-schema.factory';

@Injectable()
export class TransactionStateSchemaFactory
  implements EntitySchemaFactory<TransactionStateSchema, TransactionState>
{
  create(entity: TransactionState): TransactionStateSchema {
    return {
      _id: new ObjectId(entity.id),
      state: {
        name: entity.name,
        color: entity.color,
        backgroundColor: entity.backgroundColor,
        displayName: entity.displayName,
        priority: entity.priority,
        metadata: entity.metadata,
      },
    };
  }

  createFromSchema(schema: TransactionStateSchema): TransactionState {
    const state = new TransactionState(schema._id.toHexString());

    state.name = schema.state.name;
    state.color = schema.state.color;
    state.backgroundColor = schema.state.backgroundColor;
    state.displayName = schema.state.displayName;
    state.priority = schema.state.priority;
    state.metadata = schema.state.metadata;

    return state;
  }

  update(entity: Partial<TransactionState>): Partial<TransactionStateSchema> {
    return {
      state: {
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
