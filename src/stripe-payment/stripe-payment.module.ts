import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { HttpModule } from '@nestjs/axios';
import { StripeCommandHandlers } from './commands';
import {
  StripeApiService,
  StripePaymentEventsHandlerService,
} from './services';
import {
  LocalConsumerService,
  OmsCoreService,
  OmsService,
  PosBackService,
  TableManagementService,
} from '../common/services';
import { PaymentHelperService } from '../billing/services';
import { ClientsModule } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RMQConfig } from '../common/configs/rmq.config';

@Module({
  imports: [
    CqrsModule,
    HttpModule,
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
  controllers: [],
  providers: [
    StripeApiService,
    StripePaymentEventsHandlerService,
    ...StripeCommandHandlers,
    OmsCoreService,
    TableManagementService,
    OmsService,
    PaymentHelperService,
    LocalConsumerService,
    PosBackService,
  ],
  exports: [StripeApiService, StripePaymentEventsHandlerService],
})
export class StripePaymentModule {}
