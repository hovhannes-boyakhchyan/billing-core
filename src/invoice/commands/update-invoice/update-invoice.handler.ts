import { CommandHandler, ICommandHandler, EventPublisher } from '@nestjs/cqrs';
import { UpdateInvoiceCommand } from './update-invoice.command';
import { InvoiceEntityRepository } from '../../db/invoice-entity.repository';
import { plainToInstance } from 'class-transformer';
import { InvoiceDto } from '@orders.co/billing-sdk';
import { InvoiceFactory } from '../../invoice.factory';

@CommandHandler(UpdateInvoiceCommand)
export class UpdateInvoiceHandler
  implements ICommandHandler<UpdateInvoiceCommand>
{
  constructor(
    private readonly invoiceEntityRepository: InvoiceEntityRepository,
    private readonly eventPublisher: EventPublisher,
    private readonly invoiceFactory: InvoiceFactory,
  ) {}
  async execute({
    invoiceId,
    updateInvoiceRequestDto,
  }: UpdateInvoiceCommand): Promise<InvoiceDto> {
    const invoice = this.eventPublisher.mergeObjectContext(
      await this.invoiceEntityRepository.findOneById(invoiceId),
    );

    invoice.invoiceNumber =
      updateInvoiceRequestDto.invoiceNumber ?? invoice.invoiceNumber;
    invoice.invoiceType =
      updateInvoiceRequestDto.invoiceType ?? invoice.invoiceType;
    invoice.externalId =
      updateInvoiceRequestDto.externalId ?? invoice.externalId;
    invoice.businessUuid =
      updateInvoiceRequestDto.businessUuid ?? invoice.businessUuid;
    invoice.customerInfo = updateInvoiceRequestDto.customerInfo
      ? this.invoiceFactory.createCustomerInfo(
          updateInvoiceRequestDto.customerInfo,
        )
      : invoice.customerInfo;
    invoice.items = updateInvoiceRequestDto.items
      ? this.invoiceFactory.createItems(updateInvoiceRequestDto.items)
      : invoice.items;
    invoice.charges = updateInvoiceRequestDto.charges
      ? this.invoiceFactory.createCharges(updateInvoiceRequestDto.charges)
      : invoice.charges;
    invoice.state = updateInvoiceRequestDto.state
      ? this.invoiceFactory.createState(updateInvoiceRequestDto.state)
      : invoice.state;
    invoice.status = updateInvoiceRequestDto.status
      ? this.invoiceFactory.createStatus(updateInvoiceRequestDto.status)
      : invoice.status;
    invoice.orderDetails = updateInvoiceRequestDto.orderDetails
      ? this.invoiceFactory.createOrderDetails(
          updateInvoiceRequestDto.orderDetails,
        )
      : invoice.orderDetails;
    invoice.metadata = updateInvoiceRequestDto.metadata ?? invoice.metadata;

    await this.invoiceEntityRepository.findOneAndReplaceById(
      invoiceId,
      invoice,
    );
    invoice.commit();

    return plainToInstance(InvoiceDto, invoice, {
      excludeExtraneousValues: true,
    });
  }
}
