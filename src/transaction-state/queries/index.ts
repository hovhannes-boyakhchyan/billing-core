import { TransactionStateGetHandler } from './transaction-state-get/transaction-state-get.handler';
import { TransactionStateGetByIdHandler } from './transaction-state-get-by-id/transaction-state-get-by-id.handler';

export const StateQueryHandlers = [
  TransactionStateGetHandler,
  TransactionStateGetByIdHandler,
];
