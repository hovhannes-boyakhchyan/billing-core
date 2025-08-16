import { Injectable } from '@nestjs/common';
import { Invoice } from './Invoice';
import { EntityFactory } from '../common/database/entity.factory';
import { InvoiceCreatedEvent } from './events/invoice-created.event';
import { InvoiceEntityRepository } from './db/invoice-entity.repository';
import { ObjectId } from 'mongodb';
import {
  IOrderCharges,
  IOrderCustomerInfo,
  IOrderDiscountDetails,
  IOrderEmployeeInfo,
  IOrderItem,
  IOrderItemState,
  IOrderItemStatus,
  IOrderModifierGroup,
  OrderChargesRequest,
  OrderCustomerInfoRequest,
  OrderEmployeeInfoRequest,
  OrderItemRequest,
  OrderItemStateRequest,
  OrderItemStatusRequest,
  OrderModifierGroupRequest,
} from '@orders.co/order-sdk';
import {
  CreateInvoiceRequestDto,
  IInvoiceOrderDetails,
  IInvoiceState,
  IInvoiceStatus,
  InvoiceOrderDetailsRequestDto,
  InvoiceStateRequestDto,
  InvoiceStatusRequestDto,
} from '@orders.co/billing-sdk';

@Injectable()
export class InvoiceFactory implements EntityFactory<Invoice> {
  constructor(
    private readonly invoiceEntityRepository: InvoiceEntityRepository,
  ) {}

  async create(invoiceCreationData: CreateInvoiceRequestDto): Promise<Invoice> {
    const invoice = new Invoice(new ObjectId().toHexString());

    invoice.businessUuid = invoiceCreationData.businessUuid ?? null;
    invoice.invoiceNumber = invoiceCreationData.invoiceNumber;
    invoice.invoiceType = invoiceCreationData.invoiceType ?? null;
    invoice.externalId = invoiceCreationData.externalId ?? null;
    invoice.businessUuid = invoiceCreationData.businessUuid ?? null;
    invoice.customerInfo = invoiceCreationData.customerInfo
      ? this.createCustomerInfo(invoiceCreationData.customerInfo)
      : null;
    invoice.items = this.createItems(invoiceCreationData.items);
    invoice.charges = this.createCharges(invoiceCreationData.charges);
    invoice.state = invoiceCreationData.state
      ? this.createState(invoiceCreationData.state)
      : null;
    invoice.status = invoiceCreationData.status
      ? this.createStatus(invoiceCreationData.status)
      : null;
    invoice.orderDetails = invoiceCreationData.orderDetails
      ? this.createOrderDetails(invoiceCreationData.orderDetails)
      : null;
    invoice.metadata = invoiceCreationData.metadata;

    await this.invoiceEntityRepository.create(invoice);
    invoice.apply(new InvoiceCreatedEvent(invoice.id));
    return invoice;
  }

  createOrderDetails(
    orderDetails: InvoiceOrderDetailsRequestDto,
  ): IInvoiceOrderDetails {
    return {
      orderUuid: orderDetails.orderUuid ?? null,
      orderNumber: orderDetails.orderNumber ?? null,
      orderType: orderDetails.orderType ?? null,
      provider: orderDetails.provider ?? null,
      providerBrand: orderDetails.providerBrand,
      placedAt: orderDetails.placedAt ?? null,
      state: null,
      status: null,
      beReadyTime: orderDetails.beReadyTime,
      deliveryInfo: orderDetails.deliveryInfo ?? null,
      isScheduled: orderDetails.isScheduled ?? null,
      specialInstructions: orderDetails.specialInstructions ?? null,
    };
  }

  createCustomerInfo(
    customerInfoRequest: OrderCustomerInfoRequest,
  ): IOrderCustomerInfo {
    return {
      uuid: customerInfoRequest?.uuid || null,
      firstName: customerInfoRequest?.firstName || null,
      lastName: customerInfoRequest?.lastName || null,
      phoneNumber: customerInfoRequest?.phoneNumber || null,
      email: customerInfoRequest?.email || null,
      addressInfo:
        customerInfoRequest?.addressInfo?.map((addressInfo) => ({
          fullAddress: addressInfo.fullAddress ?? null,
          address: addressInfo.address ?? null,
          address1: addressInfo.address1 ?? null,
          address2: addressInfo.address2 ?? null,
          city: addressInfo.city ?? null,
          state: addressInfo.state ?? null,
          country: addressInfo.country ?? null,
          zipCode: addressInfo.zipCode ?? null,
          geoLocation: {
            lng: addressInfo.geoLocation?.lng ?? null,
            lat: addressInfo.geoLocation?.lat ?? null,
            debug: addressInfo.geoLocation?.debug ?? null,
          },
          isDefault: addressInfo.isDefault ?? false,
        })) ?? [],
    };
  }

  createCharges(orderChargesRequest: OrderChargesRequest): IOrderCharges {
    return {
      refundAmount: orderChargesRequest.rewardAmount ?? 0,
      rewardAmount: orderChargesRequest.rewardAmount ?? 0,
      rewardPoints: orderChargesRequest.rewardPoints ?? 0,
      earnedRewardAmount: orderChargesRequest.earnedRewardAmount ?? 0,
      earnedRewardPoints: orderChargesRequest.earnedRewardPoints ?? 0,
      servicingFee: orderChargesRequest.servicingFee
        ? {
            ordersCoFee: orderChargesRequest.servicingFee.ordersCoFee ?? 0,
            processingFee: orderChargesRequest.servicingFee.processingFee ?? 0,
            marketplaceFee:
              orderChargesRequest.servicingFee.marketplaceFee ?? 0,
          }
        : null,
      balanceDue: orderChargesRequest?.balanceDue ?? 0,
      taxAmount: orderChargesRequest?.taxAmount ?? 0,
      tip: orderChargesRequest?.tip ?? 0,
      subTotal: orderChargesRequest?.subTotal ?? 0,
      deliveryFee: orderChargesRequest?.deliveryFee ?? 0,
      total: orderChargesRequest?.total ?? 0,
      discount: orderChargesRequest?.discount ?? 0,
      discountDetails: (orderChargesRequest?.discountDetails ?? []).map(
        (discount): IOrderDiscountDetails => ({
          uuid: discount?.uuid ?? null,
          itemUuid: discount?.itemUuid ?? null,
          priority: discount?.priority ?? null,
          discountType: discount?.discountType ?? null,
          appliesTo: discount?.appliesTo ?? null,
          discountValue: discount?.discountValue ?? 0,
          discountAfterTax: discount?.discountAfterTax ?? null,
          discountCode: discount?.discountCode ?? null,
          description: discount?.description ?? null,
          discountAmount: discount?.discountAmount ?? null,
          couponCode: discount?.couponCode ?? null,
          couponId: discount?.couponId ?? null,
          couponName: discount?.couponName ?? null,
          couponTitle: discount?.couponTitle ?? null,
          freeDelivery: discount?.freeDelivery ?? null,
        }),
      ),
      tipInfo: {
        driver: orderChargesRequest?.tipInfo?.driver ?? 0,
        kitchen: orderChargesRequest?.tipInfo?.kitchen ?? 0,
      },
      couponAmount: orderChargesRequest?.couponAmount ?? 0,
      compAmount: orderChargesRequest?.compAmount ?? 0,
    };
  }

  createState(invoiceStateRequestDto: InvoiceStateRequestDto): IInvoiceState {
    return {
      _id: invoiceStateRequestDto._id ?? null,
      name: invoiceStateRequestDto.name ?? null,
      displayName: invoiceStateRequestDto.displayName ?? null,
      stateHistory:
        invoiceStateRequestDto.stateHistory?.map(this.createState.bind(this)) ??
        [],
    };
  }

  createStatus(
    invoiceStateRequestDto: InvoiceStatusRequestDto,
  ): IInvoiceStatus {
    return {
      _id: invoiceStateRequestDto._id ?? null,
      name: invoiceStateRequestDto.name ?? null,
      displayName: invoiceStateRequestDto.displayName ?? null,
      statusHistory:
        invoiceStateRequestDto.statusHistory?.map(
          this.createStatus.bind(this),
        ) ?? [],
    };
  }

  createItemState(
    orderItemStateRequest: OrderItemStateRequest,
  ): IOrderItemState {
    return {
      _id: orderItemStateRequest._id ?? null,
      name: orderItemStateRequest.name ?? null,
      displayName: orderItemStateRequest.displayName ?? null,
      createdBy: orderItemStateRequest.createdBy ?? null,
      note: orderItemStateRequest.note ?? null,
      reason: orderItemStateRequest.reason ?? null,
      employeeInfo: orderItemStateRequest.employeeInfo
        ? this.createEmployeeInfo(orderItemStateRequest.employeeInfo)
        : null,
      stateHistory:
        orderItemStateRequest.stateHistory?.map(
          this.createItemState.bind(this),
        ) ?? [],
    };
  }

  createItemStatus(
    orderItemStatusRequest: OrderItemStatusRequest,
  ): IOrderItemStatus {
    return {
      backgroundColor: orderItemStatusRequest.backgroundColor ?? null,
      color: orderItemStatusRequest.color ?? null,
      headerBackgroundColor:
        orderItemStatusRequest.headerBackgroundColor ?? null,
      headerTextColor: orderItemStatusRequest.headerTextColor ?? null,
      textColor: orderItemStatusRequest.textColor ?? null,
      _id: orderItemStatusRequest._id ?? null,
      name: orderItemStatusRequest.name ?? null,
      displayName: orderItemStatusRequest.displayName ?? null,
      createdBy: orderItemStatusRequest.createdBy ?? null,
      note: orderItemStatusRequest.note ?? null,
      reason: orderItemStatusRequest.reason ?? null,
      employeeInfo: orderItemStatusRequest.employeeInfo
        ? this.createEmployeeInfo(orderItemStatusRequest.employeeInfo)
        : null,
      statusHistory:
        orderItemStatusRequest.statusHistory?.map(
          this.createItemStatus.bind(this),
        ) ?? [],
    };
  }

  createEmployeeInfo(
    employeeInfoRequest: OrderEmployeeInfoRequest,
  ): IOrderEmployeeInfo {
    return {
      uuid: employeeInfoRequest?.uuid || null,
      firstName: employeeInfoRequest?.firstName || null,
      lastName: employeeInfoRequest?.lastName || null,
      initials: employeeInfoRequest?.initials || null,
    };
  }

  createItems(orderItemRequest: OrderItemRequest[]): IOrderItem[] {
    return (
      orderItemRequest?.map((item) => ({
        uuid: item.uuid ?? null,
        count: item.count ?? 0,
        itemId: item.itemId ?? null,
        externalId: item.externalId ?? null,
        name: item.name ?? null,
        categoryId: item.categoryId ?? null,
        categoryName: item.categoryName ?? null,
        singlePriceWithoutModifier: item.singlePriceWithoutModifier ?? 0,
        priceWithoutModifier: item.priceWithoutModifier ?? 0,
        singlePrice: item.singlePrice ?? 0,
        price: item.price ?? 0,
        totalPrice: item.totalPrice ?? 0,
        tax: item.tax ?? 0,
        taxAmount: item.taxAmount ?? 0,
        discount: item.discount ?? 0,
        instructions: item.instructions ?? null,
        kitchenInstruction: item.kitchenInstruction ?? null,
        notes: item.notes ?? null,
        customerInfo: item.customerInfo
          ? this.createCustomerInfo(item.customerInfo)
          : null,
        employeeInfo: item.employeeInfo
          ? this.createEmployeeInfo(item.employeeInfo)
          : null,
        modifierGroup: this.createModifierGroups(item.modifierGroup),
        state: item.state ? this.createItemState(item.state) : null,
        status: item.status ? this.createItemStatus(item.status) : null,
        metadata: item.metadata,
        barcodeNumbers: item.barcodeNumbers ?? [],
        inventory: item.inventory ?? null,
        useInventory: item.useInventory ?? false,
      })) || []
    );
  }

  createModifierGroups(
    orderModifierGroupRequest: OrderModifierGroupRequest[],
  ): IOrderModifierGroup[] {
    return (
      orderModifierGroupRequest?.map((modGroup) => ({
        _id: modGroup._id ?? null,
        externalId: modGroup.externalId ?? null,
        name: modGroup.name ?? null,
        modifierOptions: modGroup.modifierOptions
          ? modGroup.modifierOptions?.map((opt) => ({
              _id: opt._id ?? null,
              externalId: opt.externalId ?? null,
              name: opt.name ?? null,
              singlePrice: opt.singlePrice ?? 0,
              totalPrice: opt.totalPrice ?? 0,
              count: opt.count ?? 0,
              freeCount: opt.freeCount ?? 0,
              isSizeOption: opt.isSizeOption ?? false,
            }))
          : [],
      })) || []
    );
  }
}
