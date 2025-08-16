import { OrderDto } from '@orders.co/order-sdk';
import { lastValueFrom } from 'rxjs';
import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { TipApplyRequestDto } from '../../billing/dto/request';

@Injectable()
export class OmsService implements OnModuleInit {
  constructor(@Inject('OMS_SERVICE') private readonly omsClient: ClientProxy) {}

  async onModuleInit(): Promise<void> {
    try {
      await this.omsClient.connect();
    } catch (e) {
      console.error(e);
    }
  }

  public async getById(orderId: string): Promise<OrderDto> {
    try {
      const response = await lastValueFrom(
        this.omsClient.send('pos.oms.order.get', {
          orderId,
        }),
      );

      if (!response || !response.data) {
        throw new Error('Invalid response from OMS service');
      }

      return response.data;
    } catch (error) {
      console.error('Error getting order by id:', error);
      throw new Error('Failed to getting order by id');
    }
  }

  public async applyTip(
    orderId: string,
    tipInfo: TipApplyRequestDto,
  ): Promise<OrderDto> {
    try {
      const response = await lastValueFrom(
        this.omsClient.send('pos.oms.order.tip-apply', {
          orderId,
          data: tipInfo,
        }),
      );

      if (!response || !response.data) {
        throw new Error('Invalid response from OMS service');
      }

      return response.data;
    } catch (error) {
      console.error('Error apply tip to order by id:', error);
      throw new Error(`Failed to apply tip to order ${orderId}`);
    }
  }
}
