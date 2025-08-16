import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosRequestConfig, AxiosResponse } from 'axios';
import { catchError, firstValueFrom, map } from 'rxjs';
import Stripe from 'stripe';
import { CreatePaymentRequestDto } from './dto/request';

@Injectable()
export class StripeApiService {
  private logger: Logger = new Logger(StripeApiService.name);
  private STRIPE_BASE_URL = `http://${process.env.STRIPE_SERVICE_HOSTNAME}:${process.env.STRIPE_PORT}`;

  constructor(private readonly httpService: HttpService) {}

  async createPayment(
    createPaymentData: CreatePaymentRequestDto,
  ): Promise<Stripe.PaymentIntent> {
    return this.stripeRequest<Stripe.PaymentIntent>({
      url: `${this.STRIPE_BASE_URL}/payment/create`,
      method: 'POST',
      data: createPaymentData,
    }).then((res) => res?.data);
  }

  async createCustomer(data): Promise<{ customerId: string }> {
    return this.stripeRequest<{ data: { customerId: string } }>({
      url: `${this.STRIPE_BASE_URL}/customer`,
      method: 'POST',
      data: data,
    }).then((res) => res?.data?.data);
  }

  private async stripeRequest<T>(
    config: AxiosRequestConfig,
  ): Promise<AxiosResponse<T, unknown>> {
    this.logger.log(`Request Config ${JSON.stringify(config)}`);

    const response = await firstValueFrom(
      this.httpService
        .request(config)
        .pipe(map((res) => res))
        .pipe(
          catchError((e) => {
            this.logger.log(`Error ${JSON.stringify(e.response?.data)}`);
            throw new BadRequestException(
              e.response?.data?.message || e.response?.data?.errorMessage,
            );
          }),
        ),
    );
    this.logger.log(`Response ${JSON.stringify(response?.data)}`);
    return response;
  }
}
