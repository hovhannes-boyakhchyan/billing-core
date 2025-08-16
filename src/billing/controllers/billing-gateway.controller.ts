import { Controller, UseFilters, UseInterceptors } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TransformInterceptor } from '../../common/interceptors/transform.interceptor';
import {
  PaymentIntentResponseDto,
  PaymentResponseDto,
} from '../../forward-payment/services/forward-api/dto/response';
import {
  CreatePaymentIntentRequestDto,
  CreatePaymentRequestDto,
  ProvisionRequestDto,
  UpdatePaymentIntentRequestDto,
  UpdatePaymentSystemRequestDto,
} from '../dto/request';
import {
  CreatePaymentIntentCommand,
  UpdatePaymentIntentCommand,
  CreatePaymentCommand,
  ProvisionCommand,
  UpdatePaymentSystemCommand,
} from '../commands';
import { TransformRpcExceptionFilter } from '../../common/filters';

@UseInterceptors(TransformInterceptor)
@UseFilters(TransformRpcExceptionFilter)
@Controller()
export class BillingGatewayController {
  constructor(private readonly commandBus: CommandBus) {}

  @MessagePattern('create-payment-intent')
  async createPaymentIntent(
    @Payload() createPaymentIntentData: CreatePaymentIntentRequestDto,
  ): Promise<any> {
    return this.commandBus.execute<
      CreatePaymentIntentCommand,
      PaymentIntentResponseDto | PaymentResponseDto
    >(new CreatePaymentIntentCommand(createPaymentIntentData));
  }

  @MessagePattern('update-payment-intent')
  async updatePaymentIntent(
    @Payload() updatePaymentIntentData: UpdatePaymentIntentRequestDto,
  ): Promise<any> {
    return this.commandBus.execute<
      UpdatePaymentIntentCommand,
      PaymentIntentResponseDto | PaymentResponseDto
    >(new UpdatePaymentIntentCommand(updatePaymentIntentData));
  }

  @MessagePattern('create-payment')
  async createPayment(
    @Payload() createPaymentData: CreatePaymentRequestDto,
  ): Promise<PaymentIntentResponseDto | PaymentResponseDto> {
    console.log('---createPaymentData---', JSON.stringify(createPaymentData));
    return this.commandBus.execute<
      CreatePaymentCommand,
      PaymentIntentResponseDto | PaymentResponseDto
    >(new CreatePaymentCommand(createPaymentData));
  }

  @MessagePattern('provision')
  async provision(
    @Payload() provisionData: ProvisionRequestDto,
  ): Promise<void> {
    return this.commandBus.execute<ProvisionCommand, void>(
      new ProvisionCommand(provisionData),
    );
  }

  @MessagePattern('payment-system.update')
  async updatePaymentSystem(
    @Payload() updatePaymentSystemRequestData: UpdatePaymentSystemRequestDto,
  ): Promise<void> {
    return this.commandBus.execute<UpdatePaymentSystemCommand, void>(
      new UpdatePaymentSystemCommand(updatePaymentSystemRequestData),
    );
  }
}
