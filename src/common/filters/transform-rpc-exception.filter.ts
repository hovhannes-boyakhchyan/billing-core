import { ExceptionFilter, Catch } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch()
export class TransformRpcExceptionFilter implements ExceptionFilter {
  catch(exception: any) {
    if (exception instanceof RpcException) {
      throw exception;
    }

    throw new RpcException(exception?.message || 'Internal Server Error');
  }
}
