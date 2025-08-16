import { Transport, RmqOptions } from '@nestjs/microservices';

const createRMQConfig = (queueName: string): RmqOptions => ({
  transport: Transport.RMQ,
  options: {
    urls: [
      `amqp://${process.env.RMQ_USER}:${process.env.RMQ_PASS}@${process.env.RMQ_SERVICE_HOSTNAME}:${process.env.RMQ_PORT}`,
    ],
    queue: queueName,
    queueOptions: {
      durable: false,
    },
    prefetchCount: 10,
  },
});

export const RMQConfig: { [key: string]: RmqOptions } = {
  RMQ_QUEUE: createRMQConfig(`${process.env.RMQ_QUEUE_NAME}`),
  RMQ_OMS_QUEUE: createRMQConfig(`${process.env.RMQ_OMS_QUEUE_NAME}`),
  RMQ_OMS_CORE_QUEUE: createRMQConfig(`${process.env.RMQ_OMS_CORE_QUEUE_NAME}`),
  RMQ_TABLE_MANAGEMENT_QUEUE: createRMQConfig(
    `${process.env.RMQ_TABLE_MANAGEMENT_QUEUE_NAME}`,
  ),
};
