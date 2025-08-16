import { ObjectId } from 'mongodb';
import { Injectable } from '@nestjs/common';

import { InvoiceState } from '../InvoiceState';
import { InvoiceStateSchema } from './invoice-state.schema';
import { EntitySchemaFactory } from '../../common/database/entity-schema.factory';

@Injectable()
export class InvoiceStateSchemaFactory
  implements EntitySchemaFactory<InvoiceStateSchema, InvoiceState>
{
  create(entity: InvoiceState): InvoiceStateSchema {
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

  createFromSchema(schema: InvoiceStateSchema): InvoiceState {
    const state = new InvoiceState(schema._id.toHexString());

    state.name = schema.state.name;
    state.color = schema.state.color;
    state.backgroundColor = schema.state.backgroundColor;
    state.displayName = schema.state.displayName;
    state.priority = schema.state.priority;
    state.metadata = schema.state.metadata;

    return state;
  }

  update(entity: Partial<InvoiceState>): Partial<InvoiceStateSchema> {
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
