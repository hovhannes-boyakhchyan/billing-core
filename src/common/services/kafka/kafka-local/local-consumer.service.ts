import { Injectable, OnApplicationShutdown } from '@nestjs/common';
import { IConsumer, IKafkajsConsumerOptions } from '../interfaces';
import { KafkajsLocalConsumer } from './kafkajs.local-consumer';

@Injectable()
export class LocalConsumerService implements OnApplicationShutdown {
  private readonly consumers: IConsumer[] = [];

  async consume({
    topics,
    config,
    onMessage,
  }: IKafkajsConsumerOptions): Promise<void> {
    const consumer = new KafkajsLocalConsumer(topics, config);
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
