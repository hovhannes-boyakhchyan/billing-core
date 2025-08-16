import CardpointeTerminal from '@orders.co/cardpointe-terminal-sdk';
import { Expose } from 'class-transformer';

export class AuthCardResponseDto implements CardpointeTerminal.AuthCard {
  @Expose()
  id: string;

  @Expose()
  amount: number;

  @Expose()
  orderId: string;

  @Expose()
  token: string;

  @Expose()
  expiry: string;

  @Expose()
  retRef: string;

  @Expose()
  currencyUnit: CardpointeTerminal.CurrencyUnit;

  @Expose()
  terminalDetails: CardpointeTerminal.Terminal;

  @Expose()
  metadata: CardpointeTerminal.Metadata;
}
