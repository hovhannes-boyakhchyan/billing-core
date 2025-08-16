import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateForwardAccountCommand } from './create-forward-account.command';
import { ForwardAccountFactory } from '../../forward-account.factory';
import { ForwardAccount } from '../../ForwardAccount';

@CommandHandler(CreateForwardAccountCommand)
export class CreateForwardAccountHandler
  implements ICommandHandler<CreateForwardAccountCommand>
{
  constructor(private readonly forwardAccountFactory: ForwardAccountFactory) {}

  async execute({
    createForwardAccountData,
  }: CreateForwardAccountCommand): Promise<ForwardAccount> {
    return this.forwardAccountFactory.create(createForwardAccountData);
  }
}
