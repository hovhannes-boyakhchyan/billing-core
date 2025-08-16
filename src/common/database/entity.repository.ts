import { Logger, NotFoundException } from '@nestjs/common';
import { AggregateRoot } from '@nestjs/cqrs';
import { FilterQuery, Model, UpdateQuery } from 'mongoose';

import { EntitySchemaFactory } from './entity-schema.factory';
import { IdentifiableEntitySchema } from './identifiable-entity.schema';

export abstract class EntityRepository<
  TSchema extends IdentifiableEntitySchema,
  TEntity extends AggregateRoot,
> {
  protected abstract readonly logger: Logger;

  constructor(
    protected readonly entityModel: Model<TSchema>,
    protected readonly entitySchemaFactory: EntitySchemaFactory<
      TSchema,
      TEntity
    >,
  ) {}

  protected async findOne(
    entityFilterQuery?: FilterQuery<TSchema>,
    projection = {},
    options = {},
  ): Promise<TEntity> {
    const entityDocument = await this.entityModel.findOne(
      entityFilterQuery,
      projection,
      options,
    );

    if (!entityDocument) {
      this.logger.warn(
        `document not found with filterQuery: ${JSON.stringify(entityFilterQuery)}`,
      );
      throw new NotFoundException(
        `${this.entityModel.collection.name} document not found.`,
      );
    }

    return this.entitySchemaFactory.createFromSchema(entityDocument);
  }

  protected async find(
    entityFilterQuery?: FilterQuery<TSchema>,
  ): Promise<TEntity[]> {
    return (await this.entityModel.find(entityFilterQuery, {})).map(
      (entityDocument) =>
        this.entitySchemaFactory.createFromSchema(entityDocument),
    );
  }

  async create(entity: TEntity): Promise<void> {
    const transactions = await new this.entityModel(
      this.entitySchemaFactory.create(entity),
    ).save();
    console.log('transactions', JSON.stringify(transactions));
  }

  protected async findOneAndReplace(
    entityFilterQuery: FilterQuery<TSchema>,
    entity: TEntity,
  ): Promise<void> {
    const updatedEntityDocument = await this.entityModel.findOneAndReplace(
      entityFilterQuery,
      this.entitySchemaFactory.create(entity) as unknown,
      {
        new: true,
        useFindAndModify: false,
        lean: true,
      },
    );

    if (!updatedEntityDocument) {
      throw new NotFoundException('Unable to find the entity to replace.');
    }
  }

  protected async updateOne(
    entityFilterQuery: FilterQuery<TSchema>,
    updateQuery: UpdateQuery<TSchema>,
    options = { upsert: false },
  ): Promise<void> {
    const updatedEntityDocument = await this.entityModel.updateOne(
      entityFilterQuery,
      updateQuery,
      options,
    );

    if (!updatedEntityDocument.modifiedCount && !options.upsert) {
      throw new NotFoundException(
        `${this.entityModel.collection.name} document not updated.`,
      );
    }
  }

  async delete(entityFilterQuery: FilterQuery<TSchema>): Promise<void> {
    await this.entityModel.deleteOne(entityFilterQuery);
  }
}
