import { CreateForwardAccountHandler } from './create-forward-account/create-forward-account.handler';
import { UpdateForwardAccountHandler } from './update-forward-account/update-forward-account.handler';

export const ForwardAccountCommandHandlers = [
  CreateForwardAccountHandler,
  UpdateForwardAccountHandler,
];
