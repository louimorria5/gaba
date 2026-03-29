import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { PromoCodeModule } from './promo-code/promo-code.module';
import { ActivationModule } from './activation/activation.module';
import { PromoCode } from './promo-code/promo-code.model';
import { Activation } from './activation/activation.model';

@Module({
    imports: [
        ConfigModule.forRoot({
            envFilePath: '.env',
        }),
        SequelizeModule.forRoot({
            dialect: 'postgres',
            host: process.env.POSTGRES_HOST,
            port: +(process.env.POSTGRES_PORT || 5432),
            username: process.env.POSTGRES_USER,
            password: process.env.POSTGRES_PASSWORD,
            database: process.env.POSTGRES_DB,
            models: [PromoCode, Activation],
        }),
        PromoCodeModule,
        ActivationModule,
    ],
    controllers: [],
    providers: [],
})
export class AppModule {}
