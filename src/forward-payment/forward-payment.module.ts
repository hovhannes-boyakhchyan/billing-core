import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { HttpModule } from '@nestjs/axios';
import { ClientsModule } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ForwardCommandHandlers } from './commands';
import {
  ForwardApiService,
  ForwardPaymentEventsHandlerService,
} from './services';
import {
  CloudConsumerService,
  OmsCoreService,
  OmsService,
  PosBackService,
  TableManagementService,
} from '../common/services';
import { RMQConfig } from '../common/configs/rmq.config';
import { PaymentHelperService } from '../billing/services';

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
    ForwardApiService,
    ForwardPaymentEventsHandlerService,
    ...ForwardCommandHandlers,
    OmsCoreService,
    OmsService,
    PaymentHelperService,
    PosBackService,
    CloudConsumerService,
    TableManagementService,
  ],
  exports: [ForwardApiService, ForwardPaymentEventsHandlerService],
})
export class ForwardPaymentModule {}
