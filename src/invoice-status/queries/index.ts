import { InvoiceStatusGetHandler } from './invoice-status-get/invoice-status-get.handler';
import { InvoiceStatusGetByIdHandler } from './invoice-status-get-by-id/invoice-status-get-by-id.handler';

export const StatusQueryHandlers = [
  InvoiceStatusGetHandler,
  InvoiceStatusGetByIdHandler,
];
