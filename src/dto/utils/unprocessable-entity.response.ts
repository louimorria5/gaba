import { ApiProperty } from '@nestjs/swagger';

export class ResponseUnprocessableEntity {
    @ApiProperty({ example: 422 })
    readonly statusCode: number;

    @ApiProperty({
        type: 'object',
        additionalProperties: { type: 'string' },
        example: {
            email: 'email must be an email',
        },
    })
    readonly message: Record<string, string>;
}
