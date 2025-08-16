import {
  EPaymentMethod,
  ETransactionType,
  TransactionDto,
} from '@orders.co/billing-sdk';

// Mock data for TransactionPaymentInfoRequestDto
const mockTransactionPaymentInfo = {};

// Mock data for TransactionDto
export const mockTransactionDto: TransactionDto = {
  _id: 'transaction789',
  transactionType: ETransactionType.PURCHASE,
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
  paymentInfo: mockTransactionPaymentInfo,
  tender: {
    method: EPaymentMethod.LAN,
    enabled: true,
    visible: true,
    instructions: 'Use card to complete the transaction',
  },
  metadata: { key: 'value' },
};
