import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { StripeCustomerGetByParamsQuery } from './stripe-customer-get-by-params.query';
import { StripeCustomerEntityRepository } from '../../db/stripe-customer';
import { StripeCustomer } from '../../StripeCustomer';

@QueryHandler(StripeCustomerGetByParamsQuery)
export class StripeCustomerGetByParamsHandler
  implements IQueryHandler<StripeCustomerGetByParamsQuery>
{
  constructor(
    private readonly stripeCustomerEntityRepository: StripeCustomerEntityRepository,
  ) {}

  async execute({
    params,
    projection,
  }: StripeCustomerGetByParamsQuery): Promise<StripeCustomer | null> {
    try {
      const stripeCustomerParams = {
        ...params,
      };

      Object.keys(stripeCustomerParams).forEach((key) => {
        if (!key.includes('.')) {
          stripeCustomerParams[`stripeCustomerDetails.${key}`] =
            stripeCustomerParams[key];
          delete stripeCustomerParams[key];
        }
      });

      return this.stripeCustomerEntityRepository.findOneByParams(
        stripeCustomerParams,
        projection,
      );
    } catch (error) {
      return null;
    }
  }
}
