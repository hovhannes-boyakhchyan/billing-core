import { AggregateRoot } from '@nestjs/cqrs';
import { PaymentSystemEnum } from './enum';

export class PaymentSystemDetails {
  private _businessId: string;
  private _businessUuid: string;
  private _paymentSystem: PaymentSystemEnum;

  public get businessId(): string {
    return this._businessId;
  }

  public set businessId(value: string) {
    this._businessId = value;
  }

  public get businessUuid(): string {
    return this._businessUuid;
  }

  public set businessUuid(value: string) {
    this._businessUuid = value;
  }

  public get paymentSystem(): PaymentSystemEnum {
    return this._paymentSystem;
  }

  public set paymentSystem(value: PaymentSystemEnum) {
    this._paymentSystem = value;
  }
}

export class PaymentSystem extends AggregateRoot {
  constructor(
    private readonly _id: string,
    private _paymentSystemDetails?: PaymentSystemDetails,
  ) {
    super();
  }

  public get id(): string {
    return this._id;
  }

  public get paymentSystemDetails(): PaymentSystemDetails {
    return this._paymentSystemDetails;
  }
  public set paymentSystemDetails(value: PaymentSystemDetails) {
    this._paymentSystemDetails = value;
  }
}
