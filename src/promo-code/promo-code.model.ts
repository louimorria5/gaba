import { ApiProperty } from '@nestjs/swagger';
import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import { Activation } from 'src/activation/activation.model';

interface PromoCodeCreationAttrs {
    code: string;
    discount: number;
    activationLimit: number;
    expiresAt: Date;
}

@Table({ tableName: 'promo_codes' })
export class PromoCode extends Model<PromoCode, PromoCodeCreationAttrs> {
    @ApiProperty({
        example: '564bf212-08ff-4ec5-be18-74163d913216',
        description: 'promo code id',
    })
    @Column({
        type: DataType.UUID,
        primaryKey: true,
        defaultValue: DataType.UUIDV4,
    })
    declare id: string;

    @ApiProperty({ example: 'QweHFn542D' })
    @Column({ type: DataType.STRING(10), allowNull: false, unique: true })
    declare code: string;

    @ApiProperty({ example: 25 })
    @Column({ type: DataType.INTEGER, allowNull: false })
    declare discount: number;

    @ApiProperty({ example: 3 })
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        field: 'activation_limit',
    })
    declare activationLimit: number;

    @ApiProperty()
    @Column({
        type: DataType.DATE,
        allowNull: false,
        field: 'expires_at',
    })
    declare expiresAt: Date;

    @ApiProperty()
    @Column({
        type: DataType.DATE,
        allowNull: false,
        field: 'created_at',
    })
    declare createdAt: Date;

    @ApiProperty()
    @Column({
        type: DataType.DATE,
        allowNull: false,
        field: 'updated_at',
    })
    declare updatedAt: Date;

    @HasMany(() => Activation, { onDelete: 'cascade', hooks: true })
    declare activations: Activation[];
}
