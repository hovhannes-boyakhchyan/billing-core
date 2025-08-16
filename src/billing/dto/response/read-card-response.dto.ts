import CardpointeTerminal from '@orders.co/cardpointe-terminal-sdk';

export class ReadCardResponseDto implements CardpointeTerminal.ReadCard {
  token: string;
  expiry: number;
  signature: object;
  name?: string;
  singleUseToken?: boolean;
}
