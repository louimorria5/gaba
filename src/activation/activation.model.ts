import { ApiProperty } from '@nestjs/swagger';
import {
    BelongsTo,
    Column,
    DataType,
    ForeignKey,
    Model,
    Table,
} from 'sequelize-typescript';
import { PromoCode } from 'src/promo-code/promo-code.model';

interface ActivationCreationAttrs {
    email: string;
    promoCodeId: string;
}

@Table({ tableName: 'activations' })
export class Activation extends Model<Activation, ActivationCreationAttrs> {
    @ApiProperty({
        example: '564bf212-08ff-4ec5-be18-74163d913216',
        description: 'activation id',
    })
    @Column({
        type: DataType.UUID,
        primaryKey: true,
        defaultValue: DataType.UUIDV4,
    })
    declare id: string;

    @ApiProperty({ example: 'email@gmail.com' })
    @Column({ type: DataType.STRING, allowNull: false })
    declare email: string;

    @ApiProperty({ example: 'promo code id' })
    @ForeignKey(() => PromoCode)
    @Column({ type: DataType.UUID, allowNull: false, field: 'promo_code_id' })
    declare promoCodeId: string;

    @BelongsTo(() => PromoCode)
    declare promoCode: PromoCode;

    @ApiProperty()
    @Column({
        type: DataType.DATE,
        allowNull: false,
        field: 'created_at',
    })
    declare createdAt: string;

    @ApiProperty()
    @Column({
        type: DataType.DATE,
        allowNull: false,
        field: 'updated_at',
    })
    declare updatedAt: string;
}
