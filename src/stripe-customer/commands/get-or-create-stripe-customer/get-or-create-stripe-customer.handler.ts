import {
  CommandHandler,
  ICommandHandler,
  CommandBus,
  QueryBus,
} from '@nestjs/cqrs';
import { GetOrCreateStripeCustomerCommand } from './get-or-create-stripe-customer.command';
import { StripeCustomer } from '../../StripeCustomer';
import { StripeApiService } from '../../../stripe-payment/services';
import { CreateStripeCustomerCommand } from '../create-stripe-customer/create-stripe-customer.command';
import { StripeCustomerGetByParamsQuery } from '../../queries';

@CommandHandler(GetOrCreateStripeCustomerCommand)
export class GetOrCreateStripeCustomerHandler
  implements ICommandHandler<GetOrCreateStripeCustomerCommand>
{
  constructor(
    private readonly stripeApiService: StripeApiService,
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  async execute({
    getOrCreateStripeCustomerDto,
  }: GetOrCreateStripeCustomerCommand): Promise<StripeCustomer> {
    const { businessUuid, stripeAccount, customerInfo } =
      getOrCreateStripeCustomerDto;

    let stripeCustomer: StripeCustomer | null = null;

    if (customerInfo?.uuid) {
      stripeCustomer = await this.queryBus.execute<
        StripeCustomerGetByParamsQuery,
        StripeCustomer | null
      >(
        new StripeCustomerGetByParamsQuery({
          customerUuid: customerInfo.uuid,
          businessUuid,
        }),
      );
    }

    if (!stripeCustomer && customerInfo?.email) {
      stripeCustomer = await this.queryBus
        .execute<StripeCustomerGetByParamsQuery, StripeCustomer | null>(
          new StripeCustomerGetByParamsQuery({
            email: customerInfo.email,
            businessUuid,
          }),
        )
        .catch(() => null);
    }

    if (!stripeCustomer && customerInfo?.phone) {
      stripeCustomer = await this.queryBus
        .execute<StripeCustomerGetByParamsQuery, StripeCustomer | null>(
          new StripeCustomerGetByParamsQuery({
            phoneNumber: customerInfo.phone,
            businessUuid,
          }),
        )
        .catch(() => null);
    }

    if (stripeCustomer) {
      return stripeCustomer;
    }

    const newStripeCustomer = await this.stripeApiService.createCustomer({
      customerName: `${customerInfo?.firstName || ''} ${
        customerInfo?.lastName || ''
      }`.trim(),
      customerPhone: customerInfo?.phone,
      customerEmail: customerInfo?.email,
      description: 'POS Customer',
      stripeAccount,
    });

    return this.commandBus.execute<CreateStripeCustomerCommand, StripeCustomer>(
      new CreateStripeCustomerCommand({
        customerUuid: customerInfo?.uuid || '',
        businessUuid,
        stripeCustomerId: newStripeCustomer.customerId,
        initialStripeAccount: stripeAccount,
        firstName: customerInfo?.firstName,
        lastName: customerInfo?.lastName,
        email: customerInfo?.email,
        phoneNumber: customerInfo?.phone,
      }),
    );
  }
}
