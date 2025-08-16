import { ObjectId } from 'mongodb';
import { Injectable } from '@nestjs/common';

import { InvoiceStatus } from '../InvoiceStatus';
import { InvoiceStatusSchema } from './invoice-status.schema';
import { EntitySchemaFactory } from '../../common/database/entity-schema.factory';

@Injectable()
export class InvoiceStatusSchemaFactory
  implements EntitySchemaFactory<InvoiceStatusSchema, InvoiceStatus>
{
  create(entity: InvoiceStatus): InvoiceStatusSchema {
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

  createFromSchema(schema: InvoiceStatusSchema): InvoiceStatus {
    const status = new InvoiceStatus(schema._id.toHexString());

    status.name = schema.status.name;
    status.color = schema.status.color;
    status.backgroundColor = schema.status.backgroundColor;
    status.displayName = schema.status.displayName;
    status.priority = schema.status.priority;
    status.metadata = schema.status.metadata;

    return status;
  }

  update(entity: Partial<InvoiceStatus>): Partial<InvoiceStatusSchema> {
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
