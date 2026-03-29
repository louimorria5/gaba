import { ApiProperty } from '@nestjs/swagger';

export class ResponseNotFound {
    @ApiProperty({ example: 404 })
    readonly statusCode: number;

    @ApiProperty()
    readonly message: string;
}
