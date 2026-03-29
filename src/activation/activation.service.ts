import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Activation } from './activation.model';
import { InjectModel } from '@nestjs/sequelize';
import { CreateActivationDto } from 'src/dto/activation/create.dto';
import { PromoCodeService } from 'src/promo-code/promo-code.service';

@Injectable()
export class ActivationService {
    constructor(
        @InjectModel(Activation)
        private activationRepository: typeof Activation,
        private promoCodeService: PromoCodeService,
    ) {}

    async activate(dto: CreateActivationDto): Promise<Activation> {
        try {
            const promoCode = await this.promoCodeService.getById(
                dto.promoCodeId,
            );

            const usedLimit = await this.checkLimitActivate(dto.promoCodeId);

            if (promoCode.expiresAt < new Date()) {
                throw new HttpException(
                    'promo code has expired',
                    HttpStatus.BAD_REQUEST,
                );
            }

            if (promoCode.activationLimit == usedLimit) {
                throw new HttpException(
                    'activation limit reached',
                    HttpStatus.BAD_REQUEST,
                );
            }

            const checkExistsActivation = await this.checkExists(
                dto.promoCodeId,
                dto.email,
            );
            if (checkExistsActivation) {
                throw new HttpException(
                    'activation already exists',
                    HttpStatus.BAD_REQUEST,
                );
            }

            return await this.activationRepository.create(dto);
        } catch (e) {
            throw e;
        }
    }

    private async checkExists(
        promoCodeId: string,
        email: string,
    ): Promise<boolean> {
        const activation = await this.activationRepository.findOne({
            where: { promoCodeId: promoCodeId, email: email },
        });

        return !!activation;
    }

    private async checkLimitActivate(promoCodeId: string): Promise<number> {
        return await this.activationRepository.count({
            where: { promoCodeId },
        });
    }
}
