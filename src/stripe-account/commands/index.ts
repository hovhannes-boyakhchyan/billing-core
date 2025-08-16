import { CreateStripeAccountHandler } from './create-stripe-account/create-stripe-account.handler';
import { UpdateStripeAccountHandler } from './update-stripe-account/update-stripe-account.handler';

export const StripeAccountCommandHandlers = [
  CreateStripeAccountHandler,
  UpdateStripeAccountHandler,
];
