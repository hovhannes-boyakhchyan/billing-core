import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosRequestConfig, AxiosResponse } from 'axios';
import { catchError, firstValueFrom, map } from 'rxjs';
import {
  ConfirmPaymentRequestDto,
  CreateForwardPaymentIntentsRequestDto,
  GetPaymentIntentByIdRequestDto,
  UpdatePaymentIntentRequestDto,
} from './dto/request';
import { PaymentIntentResponseDto, PaymentResponseDto } from './dto/response';

@Injectable()
export class ForwardApiService {
  private logger: Logger = new Logger(ForwardApiService.name);
  private FORWARD_BASE_URL = `http://${process.env.FORWARD_SERVICE_HOSTNAME}:${process.env.FORWARD_PORT}`;

  constructor(private readonly httpService: HttpService) {}

  async createPaymentIntent(
    createPaymentIntentData: CreateForwardPaymentIntentsRequestDto,
  ): Promise<PaymentIntentResponseDto | PaymentResponseDto> {
    return this.forwardRequest<PaymentIntentResponseDto | PaymentResponseDto>({
      url: `${this.FORWARD_BASE_URL}/payment-intent`,
      method: 'POST',
      data: createPaymentIntentData,
    }).then((res) => res?.data);
  }

  async updatePaymentIntent(
    updatePaymentIntentData: UpdatePaymentIntentRequestDto,
  ): Promise<PaymentIntentResponseDto> {
    return this.forwardRequest<PaymentIntentResponseDto>({
      url: `${this.FORWARD_BASE_URL}/payment-intent`,
      method: 'PATCH',
      data: updatePaymentIntentData,
    }).then((res) => res?.data);
  }

  async confirmPayment(
    confirmPaymentData: ConfirmPaymentRequestDto,
  ): Promise<PaymentResponseDto> {
    return this.forwardRequest<PaymentResponseDto>({
      url: `${this.FORWARD_BASE_URL}/payment/confirm`,
      method: 'POST',
      data: confirmPaymentData,
    }).then((res) => res?.data);
  }

  async getPaymentIntentById(
    getPaymentIntentByIdData: GetPaymentIntentByIdRequestDto,
  ): Promise<PaymentResponseDto> {
    return this.forwardRequest<PaymentResponseDto>({
      url: `${this.FORWARD_BASE_URL}/payment-intent/get-by-id`,
      method: 'POST',
      data: getPaymentIntentByIdData,
    })
      .then((res) => res?.data)
      .catch(() => null);
  }

  private async forwardRequest<T>(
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
