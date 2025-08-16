import { RpcException } from '@nestjs/microservices';

export class RPCNotFoundException extends RpcException {
  constructor(errorDescription: string) {
    super({
      message: errorDescription,
      error: 'Not Found',
      statusCode: 404,
    });
  }
}
