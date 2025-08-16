import {
  OrderChargesDto,
  OrderCustomerInfoDto,
  OrderItemDto,
} from '@orders.co/order-sdk';
import {
  InvoiceOrderDetailsRequestDto,
  InvoiceStateRequestDto,
  InvoiceStatusRequestDto,
  UpdateInvoiceRequestDto,
} from '@orders.co/billing-sdk';

// Mock data for OrderChargesRequest
const mockOrderChargesRequest: OrderChargesDto = {
  subTotal: 60.0,
  taxAmount: 6.0,
  tip: 10.0,
  deliveryFee: 4.0,
  total: 80.0,
  discount: 3.0,
  tipInfo: {
    driver: 6.0,
    kitchen: 4.0,
  },
  couponAmount: 2.0,
  balanceDue: 75.0,
  refundAmount: 0,
  rewardAmount: 0,
  discountDetails: null,
  servicingFee: {
    processingFee: 1,
    ordersCoFee: 1,
    marketplaceFee: 1,
  },
};

// Mock data for OrderCustomerInfoRequest
const mockOrderCustomerInfoRequest: OrderCustomerInfoDto = {
  id: 'cust-002',
  uuid: 'ext-cust-002',
  firstName: 'Jane',
  lastName: 'Smith',
  phone: '+987654321',
  email: 'jane.smith@example.com',
};

// Mock data for OrderItemRequest
const mockOrderItemRequest: OrderItemDto[] = [
  {
    uuid: 'item-002',
    count: 1,
    externalId: 'ext-item-002',
    name: { en: 'Burger' },
    itemId: 'item-002',
    categoryId: 'cat-002',
    categoryName: { en: 'Main Course' },
    singlePriceWithoutModifier: 15.0,
    priceWithoutModifier: 15.0,
    singlePrice: 16.0,
    price: 16.0,
    instructions: 'Medium rare',
    kitchenInstruction: 'No pickles',
    notes: 'Deliver on time',
    customerInfo: mockOrderCustomerInfoRequest,
    employeeId: 'emp-002',
    status: null,
    state: null,
    tax: 0,
    taxAmount: 0,
    discountDetails: null,
    discount: 0,
    orderDiscount: 0,
    modifierGroup: [
      {
        _id: 'modifier-group-002',
        externalId: 'ext-mod-group-002',
        name: { en: 'Extra Sauce' },
        modifierOptions: [
          {
            _id: 'modifier-option-002',
            externalId: 'ext-mod-option-002',
            name: { en: 'Ketchup' },
            singlePrice: 0.5,
            totalPrice: 1.0,
            count: 2,
            freeCount: 0,
          },
        ],
      },
    ],
    metadata: {
      specialRequest: 'organic ingredients',
    },
  },
];

// Mock data for OrderStatusRequest
const mockInvoiceStatusRequest: InvoiceStatusRequestDto = {
  _id: 'transaction-status-002',
  name: 'Cooking',
  displayName: 'Cooking',
  statusHistory: [],
};

// Mock data for OrderStateRequest
const mockInvoiceStateRequest: InvoiceStateRequestDto = {
  _id: 'transaction-state-002',
  name: 'In progress',
  displayName: 'employee-002',
  stateHistory: [],
};

// Mock data for CreateOrderRequestDto
const mockOrderDetailsRequestDto: InvoiceOrderDetailsRequestDto = {
  orderUuid: 'order-uuid-002',
  orderNumber: 'ORD-2024-002',
  orderType: 'Delivery',
  provider: 'GrubHub',
  providerBrand: 'GrubHub',
  placedAt: new Date(),
  status: null,
  state: null,
  beReadyTime: '2024-10-07T13:00:00Z',
  deliveryInfo: {
    addressInfo: {
      fullAddress: '456 Elm St, Townsville',
      formattedAddress: '456 Elm St, Townsville, ST 12345',
      address1: '456 Elm St',
      address2: '',
      state: 'ST',
      zipCode: '12345',
      country: 'USA',
      city: 'Townsville',
      isDefault: true,
      isValid: true,
    },
    deliveryInstructions: 'Ring the bell',
    leaveAtDoor: false,
    meetAtDoor: true,
  },
  isScheduled: true,
  specialInstructions: 'Gluten-free buns',
};

// Mock data for UpdateInvoiceRequestDto
export const mockUpdateInvoiceRequest: UpdateInvoiceRequestDto = {
  invoiceNumber: 'INV-2024-002',
  invoiceType: 'Grocery',
  externalId: 'ext-002',
  businessUuid: 'business-uuid',
  customerInfo: mockOrderCustomerInfoRequest,
  items: mockOrderItemRequest,
  charges: mockOrderChargesRequest,
  status: mockInvoiceStatusRequest,
  state: mockInvoiceStateRequest,
  orderDetails: mockOrderDetailsRequestDto,
  transaction: ['txn-003', 'txn-004'],
  metadata: {
    source: 'mobile',
    paymentMethod: 'PayPal',
  },
};
