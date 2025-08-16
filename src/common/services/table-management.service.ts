import { OrderDto } from '@orders.co/order-sdk';
import { lastValueFrom } from 'rxjs';
import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class TableManagementService implements OnModuleInit {
  constructor(
    @Inject('TABLE_MANAGEMENT_SERVICE')
    private readonly tableManagementClient: ClientProxy,
  ) {}

  async onModuleInit(): Promise<void> {
    try {
      await this.tableManagementClient.connect();
    } catch (e) {
      console.error(e);
    }
  }

  public async setTableStateAndStatusFromOrder(
    orderUuid: string,
  ): Promise<OrderDto> {
    try {
      const response = await lastValueFrom(
        this.tableManagementClient.send(
          'pos.table-order.set-state-and-status-from-order',
          {
            orderUuid,
          },
        ),
      );

      if (!response || !response.data) {
        throw new Error('Invalid response from Table Management service');
      }

      return response.data;
    } catch (error) {
      console.error('Error setting table state and status from order:', error);
      throw new Error('Failed to set table state and status from order');
    }
  }
}
