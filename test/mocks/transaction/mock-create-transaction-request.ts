import {
  CreateTransactionRequestDto,
  EPaymentMethod,
  ETransactionType,
  TransactionTenderRequestDto,
} from '@orders.co/billing-sdk';

// Mock data for TransactionPaymentInfoRequestDto
const mockTransactionPaymentInfoRequestDto: object = {};

// Mock data for TransactionTenderRequestDto
const mockTransactionTenderRequestDto: TransactionTenderRequestDto = {
  method: EPaymentMethod.LAN,
  enabled: true,
  visible: true,
  instructions: 'Swipe card to complete the transaction',
};

// Mock data for CreateTransactionRequestDto
export const mockCreateTransactionRequestDto: CreateTransactionRequestDto = {
  transactionType: ETransactionType.PURCHASE,
  tender: mockTransactionTenderRequestDto,
  amount: 10000,
  status: {
    _id: 'id',
    name: 'SUCCESS',
    displayName: 'Success',
  },
  state: {
    _id: 'id',
    name: 'SUCCESS',
    displayName: 'Success',
  },
  paymentInfo: mockTransactionPaymentInfoRequestDto,
  metadata: { key: 'value' },
};
