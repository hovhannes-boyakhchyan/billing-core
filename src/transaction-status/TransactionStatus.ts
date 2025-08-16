import { BaseDomain } from '../common/domain/Base';

export class TransactionStatus extends BaseDomain {
  private _name: string;
  private _color: string;
  private _backgroundColor: string;
  private _displayName: string;
  private _priority: number;
  private _checkType: string;

  constructor(id: string) {
    super(id);
  }

  get name(): string {
    return this._name;
  }
  set name(name: string) {
    this._name = name;
  }

  get color(): string {
    return this._color;
  }
  set color(color: string) {
    this._color = color;
  }

  get backgroundColor(): string {
    return this._backgroundColor;
  }
  set backgroundColor(backgroundColor: string) {
    this._backgroundColor = backgroundColor;
  }

  get displayName(): string {
    return this._displayName;
  }
  set displayName(displayName: string) {
    this._displayName = displayName;
  }

  get priority(): number {
    return this._priority;
  }
  set priority(priority: number) {
    this._priority = priority;
  }

  get checkType(): string {
    return this._checkType;
  }
  set checkType(checkType: string) {
    this._checkType = checkType;
  }
}
