import { RpcException } from '@nestjs/microservices';

export class RPCInternalServerErrorException extends RpcException {
  constructor(errorDescription: string) {
    super({
      message: errorDescription,
      status: 'Internal Server Error',
    });
  }
}
