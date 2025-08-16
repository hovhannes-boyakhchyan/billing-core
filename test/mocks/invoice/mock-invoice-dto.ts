import {
  OrderChargesDto,
  OrderCustomerInfoDto,
  OrderItemDto,
} from '@orders.co/order-sdk';
import {
  InvoiceDto,
  InvoiceOrderDetailsDto,
  InvoiceStateInfoDto,
  InvoiceStatusInfoDto,
} from '@orders.co/billing-sdk';

// Mock data for OrderChargesDto
const mockOrderChargesDto: OrderChargesDto = {
  subTotal: 50.0,
  taxAmount: 5.0,
  tip: 8.0,
  deliveryFee: 3.5,
  total: 66.5,
  discount: 2.0,
  tipInfo: {
    driver: 5.0,
    kitchen: 3.0,
  },
  couponAmount: 2.0,
  servicingFee: {
    processingFee: 1,
    ordersCoFee: 1,
    marketplaceFee: 1,
  },
  balanceDue: 64.0,
  rewardAmount: 2.0,
  discountDetails: null,
  refundAmount: 2.0,
};

// Mock data for OrderCustomerInfoDto
const mockOrderCustomerInfoDto: OrderCustomerInfoDto = {
  id: 'cust-001',
  uuid: 'ext-cust-001',
  firstName: 'John',
  lastName: 'Doe',
  phone: '+123456789',
  email: 'john.doe@example.com',
};

// Mock data for mockOrderItemDto
const mockOrderItemDto: OrderItemDto[] = [
  {
    uuid: 'item-001',
    count: 2,
    externalId: 'ext-item-001',
    name: { en: 'Pizza' },
    itemId: 'item-001',
    categoryId: 'cat-001',
    categoryName: { en: 'Main Course' },
    singlePriceWithoutModifier: 12.0,
    priceWithoutModifier: 24.0,
    singlePrice: 14.0,
    price: 28.0,
    instructions: 'Extra spicy',
    kitchenInstruction: 'No onions',
    notes: 'Deliver fast',
    customerInfo: mockOrderCustomerInfoDto,
    employeeId: 'emp-001',
    status: {
      _id: 'transaction-status-001',
      name: 'Ordered',
      createdBy: 'employee-001',
      note: 'Item has been ordered',
      reason: null,
      employeeId: null,
      statusHistory: [],
    },
    state: {
      _id: 'transaction-state-001',
      name: 'Ready for pickup',
      createdBy: 'employee-002',
      note: 'Item is ready for pickup',
      reason: null,
      employeeId: null,
      stateHistory: [],
    },
    modifierGroup: [
      {
        _id: 'modifier-group-001',
        externalId: 'ext-mod-group-001',
        name: { en: 'Extra Cheese' },
        modifierOptions: [
          {
            _id: 'modifier-option-001',
            externalId: 'ext-mod-option-001',
            name: { en: 'Cheddar' },
            singlePrice: 2.0,
            totalPrice: 4.0,
            count: 2,
            freeCount: 0,
          },
        ],
      },
    ],
    metadata: {
      specialRequest: 'gluten-free',
    },
    tax: 0,
    taxAmount: 0,
    discount: 0,
    orderDiscount: 0,
    discountDetails: null,
  },
];

// Mock data for InvoiceStatusInfoDto
const mockInvoiceStatusDto: InvoiceStatusInfoDto = {
  _id: 'transaction-status-001',
  name: 'Pending',
  displayName: 'Pending',
  statusHistory: [],
  updatedAt: new Date(),
};

// Mock data for InvoiceStateInfoDto
const mockInvoiceStateDto: InvoiceStateInfoDto = {
  _id: 'transaction-state-001',
  name: 'Confirmed',
  displayName: 'Confirmed',
  stateHistory: [],
  updatedAt: new Date(),
};

// Mock data for InvoiceOrderDetailsDto
const mockInvoiceOrderDetailsDto: InvoiceOrderDetailsDto = {
  orderUuid: 'order-uuid-001',
  orderNumber: 'ORD-2024-001',
  orderType: 'Takeout',
  provider: 'UberEats',
  providerBrand: 'UberEats',
  placedAt: new Date(),
  status: null,
  state: null,
  beReadyTime: '2024-10-07T12:00:00Z',
  deliveryInfo: {
    addressInfo: {
      fullAddress: '123 Main St, Cityville',
      formattedAddress: '123 Main St, Cityville, ST 12345',
      address1: '123 Main St',
      address2: '',
      state: 'ST',
      zipCode: '12345',
      country: 'USA',
      city: 'Cityville',
      isDefault: true,
      isValid: true,
    },
    deliveryInstructions: 'Leave at the front door',
    leaveAtDoor: true,
    meetAtDoor: false,
  },
  isScheduled: true,
  specialInstructions: 'No onions, please',
};

// Mock data for InvoiceDto
export const mockInvoiceDto: InvoiceDto = {
  _id: 'invoice789',
  invoiceNumber: 'INV-2024-001',
  invoiceType: 'Food',
  externalId: 'ext-001',
  businessUuid: 'business-uuid',
  customerInfo: mockOrderCustomerInfoDto,
  items: mockOrderItemDto,
  charges: mockOrderChargesDto,
  status: mockInvoiceStatusDto,
  state: mockInvoiceStateDto,
  orderDetails: mockInvoiceOrderDetailsDto,
  metadata: {
    source: 'online',
    paymentMethod: 'credit_card',
  },
};
