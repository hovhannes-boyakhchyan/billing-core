import { BaseDomain } from '../common/domain/Base';
import {
  ETransactionType,
  ITransactionTender,
  ITransactionState,
  ITransactionStatus,
  ITransactionPaymentInfo,
  ITransactionEmployeeInfo,
} from '@orders.co/billing-sdk';
import { IOrderCustomerInfo } from '@orders.co/order-sdk';

export class Transaction extends BaseDomain {
  private _transactionType: ETransactionType;
  private _tender: ITransactionTender;
  private _amount: number;
  private _surchargeAmount: number;
  private _tendered: number;
  private _changed: number;
  private _status: ITransactionStatus;
  private _state: ITransactionState;
  private _paymentInfo: ITransactionPaymentInfo;
  private _employeeInfo: ITransactionEmployeeInfo;
  private _customerInfo: IOrderCustomerInfo;
  private _businessUuid: string;
  private _orderNumber: string;
  private _orderUuid: string;
  private _invoiceId: string;
  private _internalNote: string;
  private _provider: string;
  private _skipInBalanceCalculation: boolean;

  constructor(id: string) {
    super(id);
  }

  get transactionType(): ETransactionType {
    return this._transactionType;
  }

  set transactionType(transactionType: ETransactionType) {
    this._transactionType = transactionType;
  }

  get tender(): ITransactionTender {
    return this._tender;
  }

  set tender(tender: ITransactionTender) {
    this._tender = tender;
  }

  get amount(): number {
    return this._amount;
  }

  set amount(amount: number) {
    this._amount = amount;
  }

  get surchargeAmount(): number {
    return this._surchargeAmount;
  }

  set surchargeAmount(surchargeAmount: number) {
    this._surchargeAmount = surchargeAmount;
  }

  get tendered(): number {
    return this._tendered;
  }

  set tendered(tendered: number) {
    this._tendered = tendered;
  }

  get changed(): number {
    return this._changed;
  }

  set changed(changed: number) {
    this._changed = changed;
  }

  get status(): ITransactionStatus {
    return this._status;
  }

  set status(status: ITransactionStatus) {
    this._status = status;
  }

  get state(): ITransactionState {
    return this._state;
  }

  set state(state: ITransactionState) {
    this._state = state;
  }

  get paymentInfo(): ITransactionPaymentInfo {
    return this._paymentInfo;
  }

  set paymentInfo(paymentInfo: ITransactionPaymentInfo) {
    this._paymentInfo = paymentInfo;
  }

  get employeeInfo(): ITransactionEmployeeInfo {
    return this._employeeInfo;
  }

  set employeeInfo(employeeInfo: ITransactionEmployeeInfo) {
    this._employeeInfo = employeeInfo;
  }

  get customerInfo(): IOrderCustomerInfo {
    return this._customerInfo;
  }

  set customerInfo(customerInfo: IOrderCustomerInfo) {
    this._customerInfo = customerInfo;
  }

  get businessUuid(): string {
    return this._businessUuid;
  }

  set businessUuid(businessUuid: string) {
    this._businessUuid = businessUuid;
  }

  get orderNumber(): string {
    return this._orderNumber;
  }

  set orderNumber(orderNumber: string) {
    this._orderNumber = orderNumber;
  }

  get orderUuid(): string {
    return this._orderUuid;
  }

  set orderUuid(orderUuid: string) {
    this._orderUuid = orderUuid;
  }

  get invoiceId(): string {
    return this._invoiceId;
  }

  set invoiceId(invoiceId: string) {
    this._invoiceId = invoiceId;
  }

  get internalNote(): string {
    return this._internalNote;
  }

  set internalNote(internalNote: string) {
    this._internalNote = internalNote;
  }

  get provider(): string {
    return this._provider;
  }

  set provider(provider: string) {
    this._provider = provider;
  }

  get skipInBalanceCalculation(): boolean {
    return this._skipInBalanceCalculation;
  }

  set skipInBalanceCalculation(skipInBalanceCalculation: boolean) {
    this._skipInBalanceCalculation = skipInBalanceCalculation;
  }
}
