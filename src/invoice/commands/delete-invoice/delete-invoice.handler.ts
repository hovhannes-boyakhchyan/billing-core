import { CommandHandler, ICommandHandler, EventPublisher } from '@nestjs/cqrs';
import { DeleteInvoiceCommand } from './delete-invoice.command';
import { InvoiceEntityRepository } from '../../db/invoice-entity.repository';
import { NotFoundException } from '@nestjs/common';
import { ErrorMessages } from '../../../common/constants/error.messages';
import { plainToInstance } from 'class-transformer';
import { InvoiceDto } from '@orders.co/billing-sdk';

@CommandHandler(DeleteInvoiceCommand)
export class DeleteInvoiceHandler
  implements ICommandHandler<DeleteInvoiceCommand>
{
  constructor(
    private readonly invoiceEntityRepository: InvoiceEntityRepository,
    private readonly eventPublisher: EventPublisher,
  ) {}
  async execute({ invoiceId }: DeleteInvoiceCommand): Promise<InvoiceDto> {
    const invoice = this.eventPublisher.mergeObjectContext(
      await this.invoiceEntityRepository.findOneById(invoiceId),
    );
    if (!invoice) {
      throw new NotFoundException(ErrorMessages.ORDER_NOT_FOUND);
    }
    await this.invoiceEntityRepository.deleteById(invoice.id);
    invoice.commit();

    return plainToInstance(InvoiceDto, invoice, {
      excludeExtraneousValues: true,
    });
  }
}
