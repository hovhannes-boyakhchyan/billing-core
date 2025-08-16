export class ApplicationFeeCalculatorDto {
  amount: number;
  details: ApplicationFeeDetailsDto;
}

export class ApplicationFeeDetailsDto {
  deliveryFee: number;
  driverTip: number;
}
