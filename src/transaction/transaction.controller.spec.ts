import { Test, TestingModule } from '@nestjs/testing';
import { TransactionController } from './controllers/transaction.controller';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateTransactionCommand } from './commands/create-transaction/create-transaction.command';
import { TransactionGetByIdQuery } from './queries/transaction-get-by-id/transaction-get-by-id.query';
import {
  mockCreateTransactionRequestDto,
  mockTransactionDto,
  mockTransactionId,
} from '../../test/mocks/transaction';

describe('TransactionController', () => {
  let controller: TransactionController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TransactionController],
      providers: [
        {
          provide: CommandBus,
          useValue: {
            execute: jest.fn(), // Mock commandBus.execute
          },
        },
        {
          provide: QueryBus,
          useValue: {
            execute: jest.fn(), // Mock queryBus.execute
          },
        },
      ],
    }).compile();

    controller = module.get<TransactionController>(TransactionController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call CommandBus.execute with CreateTransactionCommand', async () => {
      jest.spyOn(commandBus, 'execute').mockResolvedValue(mockTransactionDto);

      const result = await controller.create(mockCreateTransactionRequestDto);

      expect(commandBus.execute).toHaveBeenCalledWith(
        new CreateTransactionCommand(mockCreateTransactionRequestDto),
      );
      expect(result).toEqual(mockTransactionDto);
    });
  });

  describe('findOne', () => {
    it('should call QueryBus.execute with TransactionGetByIdQuery', async () => {
      jest.spyOn(queryBus, 'execute').mockResolvedValue(mockTransactionDto);

      const result = await controller.findOne(mockTransactionId);

      expect(queryBus.execute).toHaveBeenCalledWith(
        new TransactionGetByIdQuery(mockTransactionId),
      );
      expect(result).toEqual(mockTransactionDto);
    });
  });
});
