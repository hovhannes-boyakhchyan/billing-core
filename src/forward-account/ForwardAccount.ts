import { AggregateRoot } from '@nestjs/cqrs';
import { CaptureModeEnum } from './enum';

export class ForwardAccountDetails {
  private _businessId: string;
  private _businessUuid: string;
  private _accountId: string;
  private _captureMode: CaptureModeEnum;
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

  public get captureMode(): CaptureModeEnum {
    return this._captureMode;
  }

  public set captureMode(value: CaptureModeEnum) {
    this._captureMode = value;
  }

  public get metadata(): Record<string, any> {
    return this._metadata;
  }

  public set metadata(value: Record<string, any>) {
    this._metadata = value;
  }
}

export class ForwardAccount extends AggregateRoot {
  constructor(
    private readonly _id: string,
    private _forwardAccountDetails: ForwardAccountDetails,
  ) {
    super();
  }

  public get id(): string {
    return this._id;
  }

  public get forwardAccountDetails(): ForwardAccountDetails {
    return this._forwardAccountDetails;
  }
  public set forwardAccountDetails(value: ForwardAccountDetails) {
    this._forwardAccountDetails = value;
  }
}
