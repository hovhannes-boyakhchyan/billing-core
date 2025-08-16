import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { PaymentProcessEvent } from './payment-process.event';

@EventsHandler(PaymentProcessEvent)
export class PaymentProcessHandler
  implements IEventHandler<PaymentProcessEvent>
{
  async handle({ terminalId }: PaymentProcessEvent): Promise<void> {
    console.log('--------TerminalPaymentProcessEvent--------', terminalId);
  }
}
