import {
  ArgumentMetadata,
  Injectable,
  PipeTransform,
  ValidationError,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { RPCBadRequestException } from '../exceptions/bad-request.exception';

@Injectable()
export class RmqMessageValidationPipe implements PipeTransform {
  private readonly nonValidatedTypes: object[] = [
    String,
    Boolean,
    Number,
    Array,
    Object,
  ];

  async transform(value: any, { metatype }: ArgumentMetadata): Promise<any> {
    if (!this.shouldValidate(metatype)) {
      return value;
    }

    const object = plainToInstance(metatype, value);
    const errors = await validate(object, {
      whitelist: false,
      forbidUnknownValues: false,
    });

    if (errors.length > 0) {
      const messages = this.flattenValidationErrors(errors);
      throw new RPCBadRequestException(messages);
    }

    return object;
  }

  private flattenValidationErrors(
    errors: ValidationError[],
    parentPath = '',
  ): string[] {
    const messages: string[] = [];

    for (const error of errors) {
      const currentPath = parentPath
        ? `${parentPath}.${error.property}`
        : error.property;

      if (error.constraints) {
        // Add constraints at the current level
        messages.push(
          ...Object.values(error.constraints).map(
            (constraint) => `${currentPath} ${constraint}`,
          ),
        );
      }

      if (error.children && error.children.length > 0) {
        // Recursively handle children
        messages.push(
          ...this.flattenValidationErrors(error.children, currentPath),
        );
      }
    }

    return messages;
  }

  private shouldValidate(metatype?: object): boolean {
    return !!metatype && !this.nonValidatedTypes.includes(metatype);
  }
}
