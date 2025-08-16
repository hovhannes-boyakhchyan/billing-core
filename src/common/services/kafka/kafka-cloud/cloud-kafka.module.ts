import { Module } from '@nestjs/common';
import { CloudConsumerService } from './cloud-consumer.service';
import { ProducerCloudService } from './producer.cloud-service';

@Module({
  imports: [],
  providers: [ProducerCloudService, CloudConsumerService],
  exports: [ProducerCloudService, CloudConsumerService],
})
export class CloudKafkaModule {}
