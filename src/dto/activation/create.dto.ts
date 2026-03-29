import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
    IsEmail,
    IsNotEmpty,
    IsString,
    IsUUID,
    Length,
    Matches,
} from 'class-validator';

export class CreateActivationDto {
    @ApiProperty()
    @IsString({ message: 'promo code id must be string' })
    @IsNotEmpty({ message: 'promo code id must be not empty' })
    @IsUUID(4)
    readonly promoCodeId: string;

    @ApiProperty()
    @IsString({ message: 'email must be string' })
    @IsNotEmpty({ message: 'email must be not empty' })
    @Length(1, 255, { message: 'email must be between 1 and 255 characters' })
    @Matches(/^[0-9a-zA-Zа-яА-ЯёЁ!#$%&'*+\-/=?^_`{|}~@.—]+$/i)
    @IsEmail()
    @Transform(({ value }) => (typeof value == 'string' ? value.trim() : value))
    readonly email: string;
}
