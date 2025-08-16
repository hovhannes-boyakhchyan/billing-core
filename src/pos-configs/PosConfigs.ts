import { AggregateRoot } from '@nestjs/cqrs';

export class PosConfigsDetails {
  private _ordersCoAccountId: string;
  private _posName: string;

  public get ordersCoAccountId(): string {
    return this._ordersCoAccountId;
  }

  public set ordersCoAccountId(value: string) {
    this._ordersCoAccountId = value;
  }

  public get posName(): string {
    return this._posName;
  }

  public set posName(value: string) {
    this._posName = value;
  }
}

export class PosConfigs extends AggregateRoot {
  constructor(
    private readonly _id: string,
    private _posConfigsDetails: PosConfigsDetails,
  ) {
    super();
  }

  public get id(): string {
    return this._id;
  }

  public get posConfigsDetails(): PosConfigsDetails {
    return this._posConfigsDetails;
  }
  public set posConfigsDetails(value: PosConfigsDetails) {
    this._posConfigsDetails = value;
  }
}
