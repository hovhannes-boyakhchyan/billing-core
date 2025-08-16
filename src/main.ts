import * as dotenv from 'dotenv';
dotenv.config();
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ClassRequestAndResponseLogger } from './common/interceptors/global.interceptor';
import * as bodyParser from 'body-parser';
import { ConfigService } from '@nestjs/config';
import { RMQConfig } from './common/configs/rmq.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'error', 'warn', 'debug', 'verbose'],
  });
  const configs: ConfigService = app.get(ConfigService);
  const microservice = await NestFactory.createMicroservice(
    AppModule,
    RMQConfig.RMQ_QUEUE,
    // kafkaConfig,
  );
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strips properties that don't have decorators
      forbidNonWhitelisted: true, // Throws an error if a non-whitelisted property is provided
      transform: true, // Transforms the query params into the expected types (e.g., string to number)
    }),
  );
  app.useGlobalInterceptors(new ClassRequestAndResponseLogger());
  app.use(bodyParser.json({ limit: '550mb' }));
  app.use(bodyParser.urlencoded({ limit: '550mb', extended: true }));

  const port = configs.get<number>('PORT');
  const NODE_ENV = configs.get<number>('NODE_ENV');
  const logger = new Logger('POS BILLING');

  await Promise.all([
    microservice.listen(), // Start listening for microservice messages
    app.listen(port, () => {
      logger.log(`http://...:${port}`);
      logger.log(`${NODE_ENV}`);
    }), // Start the HTTP server
  ]);
}
bootstrap();
