import { Module } from '@nestjs/common';
import { PromoCodeController } from './promo-code.controller';
import { PromoCodeService } from './promo-code.service';
import { PromoCode } from './promo-code.model';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
    imports: [SequelizeModule.forFeature([PromoCode])],
    controllers: [PromoCodeController],
    providers: [PromoCodeService],
    exports: [PromoCodeService],
})
export class PromoCodeModule {}
