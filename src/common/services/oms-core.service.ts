import {
  BadRequestException,
  Inject,
  Injectable,
  OnModuleInit,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError, firstValueFrom, map } from 'rxjs';
import {
  CreateOrderRequestDto,
  OrderDto,
  StateDto,
  StatusDto,
} from '@orders.co/order-sdk';

@Injectable()
export class OmsCoreService implements OnModuleInit {
  constructor(
    @Inject('OMS_CORE_SERVICE') private readonly omsCoreClient: ClientProxy,
  ) {}

  async onModuleInit(): Promise<void> {
    try {
      await this.omsCoreClient.connect();
    } catch (e) {
      console.error(e);
    }
  }

  async findOne(orderId: string): Promise<OrderDto> {
    return firstValueFrom(
      this.omsCoreClient
        .send('pos.order.findOne', { id: orderId })
        .pipe(
          map((response) => {
            return response?.data;
          }),
        )
        .pipe(
          catchError((e) => {
            e = e?.response?.data || e;
            throw new BadRequestException(e);
          }),
        ),
    );
  }

  async create(orderDto: CreateOrderRequestDto): Promise<OrderDto> {
    return firstValueFrom(
      this.omsCoreClient
        .send('pos.order.create', { data: orderDto })
        .pipe(
          map((response) => {
            return response?.data;
          }),
        )
        .pipe(
          catchError((e) => {
            e = e?.response?.data || e;
            throw new BadRequestException(e);
          }),
        ),
    );
  }

  async update(orderId: string, orderDto: OrderDto): Promise<OrderDto> {
    return firstValueFrom(
      this.omsCoreClient
        .send('pos.order.update', { id: orderId, data: orderDto })
        .pipe(
          map((response) => {
            return response?.data;
          }),
        )
        .pipe(
          catchError((e) => {
            e = e?.response?.data || e;
            throw new BadRequestException(e);
          }),
        ),
    );
  }

  async getStates(): Promise<StateDto[]> {
    return firstValueFrom(
      this.omsCoreClient
        .send('pos.state.findAll', {})
        .pipe(
          map((response) => {
            return response?.data;
          }),
        )
        .pipe(
          catchError((e) => {
            e = e?.response?.data || e;
            throw new BadRequestException(e);
          }),
        ),
    );
  }

  async getStatuses(): Promise<StatusDto[]> {
    return firstValueFrom(
      this.omsCoreClient
        .send('pos.status.findAll', {})
        .pipe(
          map((response) => {
            return response?.data;
          }),
        )
        .pipe(
          catchError((e) => {
            e = e?.response?.data || e;
            throw new BadRequestException(e);
          }),
        ),
    );
  }
}
