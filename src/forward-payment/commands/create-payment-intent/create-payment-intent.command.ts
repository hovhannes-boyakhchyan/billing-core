export class CreatePaymentIntentCommand {
  constructor(public readonly orderId: string) {}
}
