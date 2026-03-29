import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
    IsInt,
    IsNotEmpty,
    IsNumber,
    IsString,
    Length,
    Matches,
    Max,
    Min,
} from 'class-validator';

export class CreatePromoCodeDto {
    @ApiProperty()
    @IsString({ message: 'code must be string' })
    @IsNotEmpty({ message: 'code must be not empty' })
    @Length(10, 10, {
        message: 'code must be 10 characters',
    })
    @Matches(/^[0-9a-zA-Z]+$/i)
    @Transform(({ value }) => (typeof value == 'string' ? value.trim() : value))
    readonly code: string;

    @ApiProperty({ description: '%' })
    @IsNumber({}, { message: 'discount must be number' })
    @IsNotEmpty({ message: 'discount must be not empty' })
    @Min(1)
    @Max(99)
    readonly discount: number;

    @ApiProperty()
    @IsNumber({}, { message: 'activation limit must be number' })
    @IsNotEmpty({ message: 'activation limit must be not empty' })
    @IsInt({ message: 'activation limit must be integer' })
    @Min(1)
    readonly activationLimit: number;

    @ApiProperty()
    @IsNumber({}, { message: 'validity period in hours hours must be number' })
    @IsNotEmpty({ message: 'validity period in hours hours must be not empty' })
    @IsInt({ message: 'validity period in hours must be integer' })
    @Min(1)
    readonly validityPeriodInHours: number;
}
