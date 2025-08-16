import { Test, TestingModule } from '@nestjs/testing';
import { CommandBus, QueryBus } from '@nestjs/cqrs';

import { InvoiceController } from './controllers/invoice.controller';
import { InvoiceGetQuery } from './queries/invoice-get/invoice-get.query';
import { CreateInvoiceCommand } from './commands/create-invoice/create-invoice.command';
import { UpdateInvoiceCommand } from './commands/update-invoice/update-invoice.command';
import { DeleteInvoiceCommand } from './commands/delete-invoice/delete-invoice.command';
import { InvoiceGetByIdQuery } from './queries/invoice-get-by-id/invoice-get-by-id.query';
import {
  mockCreateInvoiceRequest,
  mockInvoiceDto,
  mockInvoiceId,
  mockUpdateInvoiceRequest,
} from '../../test/mocks/invoice';

describe('InvoiceController', () => {
  let controller: InvoiceController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InvoiceController],
      providers: [
        {
          provide: CommandBus,
          useValue: {
            execute: jest.fn(),
          },
        },
        {
          provide: QueryBus,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<InvoiceController>(InvoiceController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should execute CreateInvoiceCommand and return InvoiceDto', async () => {
      jest.spyOn(commandBus, 'execute').mockResolvedValue(mockInvoiceDto);

      expect(await controller.create(mockCreateInvoiceRequest)).toBe(
        mockInvoiceDto,
      );
      expect(commandBus.execute).toHaveBeenCalledWith(
        new CreateInvoiceCommand(mockCreateInvoiceRequest),
      );
    });
  });

  describe('update', () => {
    it('should execute UpdateInvoiceCommand and return InvoiceDto', async () => {
      jest.spyOn(commandBus, 'execute').mockResolvedValue(mockInvoiceDto);

      expect(
        await controller.update(mockInvoiceId, mockUpdateInvoiceRequest),
      ).toBe(mockInvoiceDto);
      expect(commandBus.execute).toHaveBeenCalledWith(
        new UpdateInvoiceCommand(mockInvoiceId, mockUpdateInvoiceRequest),
      );
    });
  });

  describe('findAll', () => {
    it('should execute InvoiceGetQuery and return array of InvoiceDto', async () => {
      const invoices = [mockInvoiceDto];
      jest.spyOn(queryBus, 'execute').mockResolvedValue(invoices);
      expect(await controller.findAll()).toBe(invoices);
      expect(queryBus.execute).toHaveBeenCalledWith(new InvoiceGetQuery());
    });
  });

  describe('findOne', () => {
    it('should execute InvoiceGetByIdQuery and return InvoiceDto', async () => {
      jest.spyOn(queryBus, 'execute').mockResolvedValue(mockInvoiceDto);

      expect(await controller.findOne(mockInvoiceId)).toBe(mockInvoiceDto);
      expect(queryBus.execute).toHaveBeenCalledWith(
        new InvoiceGetByIdQuery(mockInvoiceId),
      );
    });
  });

  describe('remove', () => {
    it('should execute DeleteInvoiceCommand and return InvoiceDto', async () => {
      jest.spyOn(commandBus, 'execute').mockResolvedValue(mockInvoiceDto);

      expect(await controller.remove(mockInvoiceId)).toBe(mockInvoiceDto);
      expect(commandBus.execute).toHaveBeenCalledWith(
        new DeleteInvoiceCommand(mockInvoiceId),
      );
    });
  });
});
