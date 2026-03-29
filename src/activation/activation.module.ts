import { Module } from '@nestjs/common';
import { ActivationService } from './activation.service';
import { ActivationController } from './activation.controller';
import { Activation } from './activation.model';
import { SequelizeModule } from '@nestjs/sequelize';
import { PromoCodeModule } from 'src/promo-code/promo-code.module';

@Module({
    imports: [SequelizeModule.forFeature([Activation]), PromoCodeModule],
    controllers: [ActivationController],
    providers: [ActivationService],
})
export class ActivationModule {}
