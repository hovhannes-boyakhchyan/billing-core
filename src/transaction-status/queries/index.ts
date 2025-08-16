import { TransactionStatusGetHandler } from './transaction-status-get/transaction-status-get.handler';
import { TransactionStatusGetByIdHandler } from './transaction-status-get-by-id/transaction-status-get-by-id.handler';

export const StatusQueryHandlers = [
  TransactionStatusGetHandler,
  TransactionStatusGetByIdHandler,
];
