import { AggregateRoot } from '@nestjs/cqrs';

export abstract class BaseDomain extends AggregateRoot {
  private readonly _id: string;
  private _metadata: Record<string, any> = {};

  protected constructor(id: string) {
    super();
    this._id = id;
  }

  get id(): string {
    return this._id;
  }

  get metadata(): Record<string, any> {
    return this._metadata;
  }

  set metadata(metadata: Record<string, any>) {
    this._metadata = metadata;
  }
}
