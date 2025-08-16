import { RpcException } from '@nestjs/microservices';

export class RPCBadRequestException extends RpcException {
  constructor(errorDescription: string[] | string) {
    super({
      message: errorDescription,
      error: 'Bad Request',
      statusCode: 400,
    });
  }
}
