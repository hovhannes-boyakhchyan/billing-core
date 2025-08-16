import { Module } from '@nestjs/common';
import { LocalConsumerService } from './local-consumer.service';
import { ProducerLocalService } from './producer.local-service';

@Module({
  imports: [],
  providers: [ProducerLocalService, LocalConsumerService],
  exports: [ProducerLocalService, LocalConsumerService],
})
export class LocalKafkaModule {}
