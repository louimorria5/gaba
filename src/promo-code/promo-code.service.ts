import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PromoCode } from './promo-code.model';
import { InjectModel } from '@nestjs/sequelize';
import { CreatePromoCodeDto } from 'src/dto/promo-code/create.dto';

@Injectable()
export class PromoCodeService {
    constructor(
        @InjectModel(PromoCode) private promoCodeRepository: typeof PromoCode,
    ) {}

    async create(dto: CreatePromoCodeDto): Promise<PromoCode> {
        try {
            const isCodeExists = await this.checkUniqueCode(dto.code);
            if (isCodeExists) {
                throw new HttpException(
                    'code is not unique',
                    HttpStatus.BAD_REQUEST,
                );
            }

            const expiresAt = new Date(
                Date.now() + dto.validityPeriodInHours * 60 * 60 * 1000,
            );

            return await this.promoCodeRepository.create({ expiresAt, ...dto });
        } catch (e) {
            throw e;
        }
    }

    async getAll(): Promise<PromoCode[]> {
        try {
            return await this.promoCodeRepository.findAll();
        } catch (e) {
            throw e;
        }
    }

    private async checkUniqueCode(code: string): Promise<boolean> {
        const promoCode = await this.promoCodeRepository.findOne({
            where: { code },
        });

        return !!promoCode;
    }

    async getById(id: string): Promise<PromoCode> {
        const promoCode = await this.promoCodeRepository.findByPk(id);

        if (!promoCode) {
            throw new HttpException(
                'promo code is not exists',
                HttpStatus.NOT_FOUND,
            );
        }

        return promoCode;
    }
}
