import { AggregateRoot } from '@nestjs/cqrs';

export class StripeAccountDetails {
  private _businessId: string;
  private _businessUuid: string;
  private _accountId: string;
  private _metadata: Record<string, any>;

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

  public get accountId(): string {
    return this._accountId;
  }

  public set accountId(value: string) {
    this._accountId = value;
  }

  public get metadata(): Record<string, any> {
    return this._metadata;
  }

  public set metadata(value: Record<string, any>) {
    this._metadata = value;
  }
}

export class StripeAccount extends AggregateRoot {
  constructor(
    private readonly _id: string,
    private _stripeAccountDetails: StripeAccountDetails,
  ) {
    super();
  }

  public get id(): string {
    return this._id;
  }

  public get stripeAccountDetails(): StripeAccountDetails {
    return this._stripeAccountDetails;
  }
  public set stripeAccountDetails(value: StripeAccountDetails) {
    this._stripeAccountDetails = value;
  }
} 