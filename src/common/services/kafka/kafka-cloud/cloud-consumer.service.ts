import { Injectable, OnApplicationShutdown } from '@nestjs/common';
import { IConsumer, IKafkajsConsumerOptions } from '../interfaces';
import { KafkajsCloudConsumer } from './kafkajs.cloud-consumer';

@Injectable()
export class CloudConsumerService implements OnApplicationShutdown {
  private readonly consumers: IConsumer[] = [];

  async consume({
    topics,
    config,
    onMessage,
  }: IKafkajsConsumerOptions): Promise<void> {
    const consumer = new KafkajsCloudConsumer(topics, config);
    await consumer.connect();
    await consumer.consume(onMessage);
    this.consumers.push(consumer);
  }

  async onApplicationShutdown(): Promise<void> {
    for (const consumer of this.consumers) {
      consumer.disconnect;
    }
  }
}
