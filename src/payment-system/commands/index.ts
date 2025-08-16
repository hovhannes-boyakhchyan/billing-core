import { UpdatePaymentSystemHandler } from './update-payment-system/update-payment-system.handler';

export const PaymentSystemCommandHandlers = [UpdatePaymentSystemHandler];

export * from './update-payment-system/update-payment-system.command';
export * from './update-payment-system/update-payment-system.handler';
