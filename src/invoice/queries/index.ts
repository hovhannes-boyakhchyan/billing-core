import { InvoiceGetHandler } from './invoice-get/invoice-get.handler';
import { InvoiceGetByIdHandler } from './invoice-get-by-id/invoice-get-by-id.handler';

export const InvoiceQueryHandlers = [InvoiceGetHandler, InvoiceGetByIdHandler];
