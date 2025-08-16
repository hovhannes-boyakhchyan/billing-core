import { KafkaOptions, Transport } from '@nestjs/microservices';
import { Partitioners } from 'kafkajs';
import * as process from 'node:process';

export const kafkaConfig: KafkaOptions = {
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['172.20.20.222:9095'],
      clientId: 'test-pos-client-service',
    },
    // client: {
    //   brokers: [`${process.env.KAFKA_HOST}:${process.env.KAFKA_PORT}`],
    //   clientId: process.env.KAFKA_CLIENT_ID,
    //   ssl: true,
    //   sasl: {
    //     mechanism: 'plain',
    //     username: process.env.KAFKA_USERNAME,
    //     password: process.env.KAFKA_PASSWORD,
    //   },
    // },
    producer: {
      createPartitioner: Partitioners.LegacyPartitioner, // Use legacy partitioner
    },
    consumer: {
      groupId: process.env.KAFKA_GROUP_ID,
    },
  },
};
