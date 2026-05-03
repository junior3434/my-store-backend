import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProductsModule } from './products/products.module';
import { CounterpartiesModule } from './counterparties/counterparties.module';
import { DocumentsModule } from './documents/documents.module';
import { CsvModule } from './csv/csv.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    ProductsModule,
    CounterpartiesModule,
    DocumentsModule,
    CsvModule,
  ],
})
export class AppModule {}
