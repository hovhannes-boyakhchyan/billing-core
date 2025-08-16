import { CommandHandler, ICommandHandler, EventPublisher } from '@nestjs/cqrs';
import { CreateInvoiceCommand } from './create-invoice.command';
import { InvoiceFactory } from '../../invoice.factory';
import { plainToInstance } from 'class-transformer';
import { InvoiceDto } from '@orders.co/billing-sdk';

@CommandHandler(CreateInvoiceCommand)
export class CreateInvoiceHandler
  implements ICommandHandler<CreateInvoiceCommand>
{
  constructor(
    private readonly invoiceFactory: InvoiceFactory,
    private readonly eventPublisher: EventPublisher,
  ) {}
  async execute({
    createInvoiceRequestDto,
  }: CreateInvoiceCommand): Promise<InvoiceDto> {
    const invoice = this.eventPublisher.mergeObjectContext(
      await this.invoiceFactory.create(createInvoiceRequestDto),
    );
    invoice.commit();

    return plainToInstance(InvoiceDto, invoice, {
      excludeExtraneousValues: true,
    });
  }
}
