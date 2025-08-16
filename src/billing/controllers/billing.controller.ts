import { Body, Controller, Patch, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import {
  CreatePaymentIntentRequestDto,
  UpdatePaymentIntentRequestDto,
  CreatePaymentRequestDto,
  ProvisionRequestDto,
  UpdatePaymentSystemRequestDto,
} from '../dto/request';
import {
  PaymentIntentResponseDto,
  PaymentResponseDto,
} from '../../forward-payment/services/forward-api/dto/response';
import {
  CreatePaymentIntentCommand,
  UpdatePaymentIntentCommand,
  CreatePaymentCommand,
  ProvisionCommand,
  UpdatePaymentSystemCommand,
} from '../commands';

@Controller('billing')
export class BillingController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post('/payment-intent/create')
  async createPaymentIntent(
    @Body() createPaymentIntentData: CreatePaymentIntentRequestDto,
  ): Promise<PaymentIntentResponseDto | PaymentResponseDto> {
    return this.commandBus.execute<
      CreatePaymentIntentCommand,
      PaymentIntentResponseDto | PaymentResponseDto
    >(new CreatePaymentIntentCommand(createPaymentIntentData));
  }

  @Patch('/payment-intent/update')
  async updatePaymentIntent(
    @Body() updatePaymentIntentData: UpdatePaymentIntentRequestDto,
  ): Promise<PaymentIntentResponseDto | PaymentResponseDto> {
    return this.commandBus.execute<
      UpdatePaymentIntentCommand,
      PaymentIntentResponseDto | PaymentResponseDto
    >(new UpdatePaymentIntentCommand(updatePaymentIntentData));
  }

  @Post('/payment/create')
  async createPayment(
    @Body() createPaymentData: CreatePaymentRequestDto,
  ): Promise<PaymentIntentResponseDto | PaymentResponseDto> {
    return this.commandBus.execute<
      CreatePaymentCommand,
      PaymentIntentResponseDto | PaymentResponseDto
    >(new CreatePaymentCommand(createPaymentData));
  }

  @Post('/provision')
  async provision(
    @Body()
    provisionData: ProvisionRequestDto,
  ): Promise<void> {
    return this.commandBus.execute<ProvisionCommand, void>(
      new ProvisionCommand(provisionData),
    );
  }

  @Patch('/payment-system')
  async updatePaymentSystem(
    @Body()
    updatePaymentSystemRequestData: UpdatePaymentSystemRequestDto,
  ): Promise<void> {
    return this.commandBus.execute<UpdatePaymentSystemCommand, void>(
      new UpdatePaymentSystemCommand(updatePaymentSystemRequestData),
    );
  }
}
