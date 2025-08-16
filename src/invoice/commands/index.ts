import { CreateInvoiceHandler } from './create-invoice/create-invoice.handler';
import { UpdateInvoiceHandler } from './update-invoice/update-invoice.handler';
import { DeleteInvoiceHandler } from './delete-invoice/delete-invoice.handler';
import { CreateInvoiceWithOrderHandler } from './create-invoice-with-order/create-invoice-with-order.handler';

export const InvoiceCommandHandlers = [
  CreateInvoiceHandler,
  UpdateInvoiceHandler,
  DeleteInvoiceHandler,
  CreateInvoiceWithOrderHandler,
];
