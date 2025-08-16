import { InvoiceStateGetHandler } from './invoice-state-get/invoice-state-get.handler';
import { InvoiceStateGetByIdHandler } from './invoice-state-get-by-id/invoice-state-get-by-id.handler';

export const StateQueryHandlers = [
  InvoiceStateGetHandler,
  InvoiceStateGetByIdHandler,
];
