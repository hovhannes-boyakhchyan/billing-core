import { Prop } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';

export abstract class IdentifiableEntitySchema {
  @Prop()
  readonly _id: ObjectId;

  @Prop({ type: String, required: false })
  readonly businessUuid?: string;

  @Prop({ type: Object, default: {} })
  readonly metadata?: Record<string, any>;
}
