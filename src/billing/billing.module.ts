import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { ClientsModule } from '@nestjs/microservices';
import { BillingProcessCommandHandlers } from './commands';
import { PaymentHelperService } from './services';
import { BillingControllers } from './controllers';
import { RMQConfig } from '../common/configs/rmq.config';
import {
  OmsCoreService,
  OmsService,
  PosBackService,
  TableManagementService,
} from '../common/services';
import { ForwardAccountModule } from '../forward-account/forward-account.module';
import { PosConfigsModule } from '../pos-configs/pos-configs.module';
import { PaymentSystemModule } from '../payment-system/payment-system.module';
import { StripeAccountModule } from '../stripe-account/stripe-account.module';
import { ForwardPaymentModule } from '../forward-payment/forward-payment.module';
import { StripePaymentModule } from '../stripe-payment/stripe-payment.module';

@Module({
  imports: [
    CqrsModule,
    HttpModule,
    ForwardAccountModule,
    PosConfigsModule,
    PaymentSystemModule,
    StripeAccountModule,
    ForwardPaymentModule,
    StripePaymentModule,
    ClientsModule.registerAsync([
      {
        name: 'OMS_SERVICE',
        imports: [ConfigModule],
        useFactory: () => RMQConfig.RMQ_OMS_QUEUE,
        inject: [ConfigService],
      },
      {
        name: 'OMS_CORE_SERVICE',
        imports: [ConfigModule],
        useFactory: () => RMQConfig.RMQ_OMS_CORE_QUEUE,
        inject: [ConfigService],
      },
      {
        name: 'TABLE_MANAGEMENT_SERVICE',
        imports: [ConfigModule],
        useFactory: () => RMQConfig.RMQ_TABLE_MANAGEMENT_QUEUE,
        inject: [ConfigService],
      },
    ]),
  ],
  controllers: [...BillingControllers],
  providers: [
    ...BillingProcessCommandHandlers,
    OmsService,
    OmsCoreService,
    TableManagementService,
    PaymentHelperService,
    PosBackService,
  ],
})
export class BillingModule {}
