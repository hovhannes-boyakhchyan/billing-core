import { BaseDomain } from '../common/domain/Base';
import {
  IInvoiceOrderDetails,
  IInvoiceState,
  IInvoiceStatus,
} from '@orders.co/billing-sdk';
import {
  IOrderCharges,
  IOrderCustomerInfo,
  IOrderItem,
} from '@orders.co/order-sdk';

export class Invoice extends BaseDomain {
  private _invoiceNumber: string;
  private _invoiceType: string;
  private _externalId: string;
  private _businessUuid: string;
  private _customerInfo: IOrderCustomerInfo;
  private _items: IOrderItem[];
  private _charges: IOrderCharges;
  private _status: IInvoiceStatus;
  private _state: IInvoiceState;
  private _orderDetails: IInvoiceOrderDetails;

  constructor(id: string) {
    super(id);
  }

  get invoiceNumber(): string {
    return this._invoiceNumber;
  }

  set invoiceNumber(invoiceNumber: string) {
    this._invoiceNumber = invoiceNumber;
  }

  get invoiceType(): string {
    return this._invoiceType;
  }

  set invoiceType(invoiceType: string) {
    this._invoiceType = invoiceType;
  }

  get externalId(): string {
    return this._externalId;
  }

  set externalId(externalId: string) {
    this._externalId = externalId;
  }

  get businessUuid(): string {
    return this._businessUuid;
  }

  set businessUuid(businessUuid: string) {
    this._businessUuid = businessUuid;
  }

  get customerInfo(): IOrderCustomerInfo {
    return this._customerInfo;
  }

  set customerInfo(customerInfo: IOrderCustomerInfo) {
    this._customerInfo = customerInfo;
  }

  get items(): IOrderItem[] {
    return this._items;
  }

  set items(items: IOrderItem[]) {
    this._items = items;
  }

  get charges(): IOrderCharges {
    return this._charges;
  }

  set charges(charges: IOrderCharges) {
    this._charges = charges;
  }

  get status(): IInvoiceStatus {
    return this._status;
  }

  set status(status: IInvoiceStatus) {
    this._status = status;
  }

  get state(): IInvoiceState {
    return this._state;
  }

  set state(state: IInvoiceState) {
    this._state = state;
  }

  get orderDetails(): IInvoiceOrderDetails {
    return this._orderDetails;
  }

  set orderDetails(orderDetails: IInvoiceOrderDetails) {
    this._orderDetails = orderDetails;
  }
}
