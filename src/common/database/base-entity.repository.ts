import { AggregateRoot } from '@nestjs/cqrs';
import { ObjectId } from 'mongodb';
import { FilterQuery, UpdateQuery } from 'mongoose';

import { IdentifiableEntitySchema } from './identifiable-entity.schema';
import { EntityRepository } from './entity.repository';

export abstract class BaseEntityRepository<
  TSchema extends IdentifiableEntitySchema,
  TEntity extends AggregateRoot,
> extends EntityRepository<TSchema, TEntity> {
  async findOneById(id: string): Promise<TEntity> {
    return this.findOne({ _id: new ObjectId(id) } as FilterQuery<TSchema>);
  }

  async findOneByParams(
    filterQuery: FilterQuery<TSchema>,
    projection = {},
  ): Promise<TEntity> {
    return this.findOne(filterQuery, projection, {
      lean: true,
    });
  }

  async findOneAndReplaceById(id: string, entity: TEntity): Promise<void> {
    await this.findOneAndReplace(
      { _id: new ObjectId(id) } as FilterQuery<TSchema>,
      entity,
    );
  }

  async deleteById(id: string): Promise<void> {
    await this.delete({ _id: new ObjectId(id) } as FilterQuery<TSchema>);
  }

  async findAll(): Promise<TEntity[]> {
    return this.find({});
  }

  async updateOneByParams(
    entityFilterQuery: FilterQuery<TSchema>,
    updateQuery: UpdateQuery<TSchema>,
    options,
  ): Promise<void> {
    await this.updateOne(entityFilterQuery, updateQuery, options);
  }
}
