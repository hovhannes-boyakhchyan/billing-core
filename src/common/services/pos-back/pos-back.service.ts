import { Injectable, Logger } from '@nestjs/common';
import { catchError, firstValueFrom, map, of } from 'rxjs';
import { HttpService } from '@nestjs/axios';
import { CreateDeliveryRequestDto } from './dto/request';

@Injectable()
export class PosBackService {
  private logger: Logger = new Logger(PosBackService.name);

  constructor(private readonly httpService: HttpService) {}

  async redemptionCreate(data: {
    businessUuid: string;
    orderNumber: string;
    rewardAmount: number;
    customerUuid: string;
  }) {
    return firstValueFrom(
      this.httpService
        .post(
          `http://${process.env.POS_BACK_SERVICE_HOSTNAME}:${process.env.POS_BACK_PORT}/reward/redemption-create`,
          data,
          { timeout: 5000 },
        )
        .pipe(
          map((response) => {
            return response.data;
          }),
          catchError((e) => {
            e = e.response?.data?.message || e;
            this.logger.error(JSON.stringify(e));
            return of(null);
          }),
        ),
    );
  }

  async rewardCreate(data: {
    businessUuid: string;
    orderNumber: string;
    totalPrice: number;
    customerUuid: string;
  }) {
    return firstValueFrom(
      this.httpService
        .post(
          `http://${process.env.POS_BACK_SERVICE_HOSTNAME}:${process.env.POS_BACK_PORT}/reward/point-create`,
          data,
          { timeout: 5000 },
        )
        .pipe(
          map((response) => {
            return response.data;
          }),
          catchError((e) => {
            e = e.response?.data?.message || e;
            this.logger.error(JSON.stringify(e));
            return of(null);
          }),
        ),
    );
  }

  async convertAmountToPoints(data: { amount: number; businessUuid: string }) {
    return firstValueFrom(
      this.httpService
        .post(
          `http://${process.env.POS_BACK_SERVICE_HOSTNAME}:${process.env.POS_BACK_PORT}/reward/convert-amount-to-points`,
          data,
          { timeout: 3000 },
        )
        .pipe(
          map((response) => {
            return response?.data?.data;
          }),
          catchError((e) => {
            e = e.response?.data?.message || e;
            this.logger.error(JSON.stringify(e));
            return of(0);
          }),
        ),
    );
  }

  async convertEarnedAmountToPoints(data: {
    amount: number;
    businessUuid: string;
  }) {
    return firstValueFrom(
      this.httpService
        .post(
          `http://${process.env.POS_BACK_SERVICE_HOSTNAME}:${process.env.POS_BACK_PORT}/reward/convert-earned-amount-to-points`,
          data,
          { timeout: 3000 },
        )
        .pipe(
          map((response) => {
            return response?.data?.data;
          }),
          catchError((e) => {
            e = e.response?.data?.message || e;
            this.logger.error(JSON.stringify(e));
            return of(0);
          }),
        ),
    );
  }

  async convertRewardPointsToUsd(data: {
    rewardPoints: number;
    businessUuid: string;
  }) {
    return firstValueFrom(
      this.httpService
        .post(
          `http://${process.env.POS_BACK_SERVICE_HOSTNAME}:${process.env.POS_BACK_PORT}/reward/convert-points-to-usd`,
          data,
          { timeout: 3000 },
        )
        .pipe(
          map((response) => {
            return response?.data?.data;
          }),
          catchError((e) => {
            e = e.response?.data?.message || e;
            this.logger.error(JSON.stringify(e));
            return of(0);
          }),
        ),
    );
  }

  async createDelivery(data: CreateDeliveryRequestDto, businessUuid: string) {
    return firstValueFrom(
      this.httpService
        .post(
          `http://${process.env.POS_BACK_SERVICE_HOSTNAME}:${process.env.POS_BACK_PORT}/delivery/${businessUuid}`,
          data,
          { timeout: 5000 },
        )
        .pipe(
          map((response) => {
            return response?.data?.data;
          }),
          catchError((e) => {
            e = e.response?.data?.message || e;
            this.logger.error(JSON.stringify(e));
            return null;
          }),
        ),
    );
  }
}
