import { BadRequestException, Logger } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateForwardAccountCommand } from './update-forward-account.command';
import { ForwardAccountEntityRepository } from '../../../forward-account/db/forward-account';

@CommandHandler(UpdateForwardAccountCommand)
export class UpdateForwardAccountHandler
  implements ICommandHandler<UpdateForwardAccountCommand>
{
  private readonly logger = new Logger(UpdateForwardAccountHandler.name);
  constructor(
    private readonly forwardAccountEntityRepository: ForwardAccountEntityRepository,
  ) {}

  async execute({
    updateForwardAccountRequestData,
  }: UpdateForwardAccountCommand): Promise<void> {
    try {
      const { businessId, businessUuid, accountId } =
        updateForwardAccountRequestData;

      await this.forwardAccountEntityRepository.updateOneByParams(
        {
          'forwardAccountDetails.businessId': businessId,
        },
        {
          $set: {
            'forwardAccountDetails.accountId': accountId,
            'forwardAccountDetails.businessUuid': businessUuid,
            'forwardAccountDetails.businessId': businessId,
          },
        },
        { upsert: true },
      );
    } catch (e) {
      this.logger.error(e);
      throw new BadRequestException(e);
    }
  }
}
