import { Module } from '@nestjs/common';
import { DatabaseModule } from './common/database/database.module';
import { ConfigModule } from '@nestjs/config';
import { InvoiceModule } from './invoice/invoice.module';
import { TransactionModule } from './transaction/transaction.module';
import { InvoiceStateModule } from './invoice-state/invoice-state.module';
import { InvoiceStatusModule } from './invoice-status/invoice-status.module';
import { TransactionStateModule } from './transaction-state/transaction-state.module';
import { TransactionStatusModule } from './transaction-status/transaction-status.module';
import { BillingModule } from './billing/billing.module';
import { PaymentSystemModule } from './payment-system/payment-system.module';
import { StripeAccountModule } from './stripe-account/stripe-account.module';
import { StripeCustomerModule } from './stripe-customer/stripe-customer.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: [
        process.env.NODE_ENV ? `.env.${process.env.NODE_ENV.trim()}` : '.env',
      ],
      isGlobal: true,
    }),
    DatabaseModule,
    InvoiceModule,
    InvoiceStatusModule,
    InvoiceStateModule,
    TransactionModule,
    TransactionStateModule,
    TransactionStatusModule,
    BillingModule,
    PaymentSystemModule,
    StripeAccountModule,
    StripeCustomerModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
