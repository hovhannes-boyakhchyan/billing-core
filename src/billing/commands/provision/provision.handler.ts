import { BadRequestException, Logger } from '@nestjs/common';
import { CommandBus, CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { ProvisionCommand } from './provision.command';
import { UpdatePaymentSystemCommand } from '../../../payment-system/commands';

@CommandHandler(ProvisionCommand)
export class ProvisionHandler implements ICommandHandler<ProvisionCommand> {
  private readonly logger = new Logger(ProvisionHandler.name);
  constructor(private readonly commandBus: CommandBus) {}

  async execute({ provisionData }: ProvisionCommand): Promise<void> {
    try {
      await this.commandBus.execute<UpdatePaymentSystemCommand, void>(
        new UpdatePaymentSystemCommand(provisionData.paymentSystemInfo),
      );
    } catch (e) {
      this.logger.error(e);
      throw new BadRequestException(e);
    }
  }
}
