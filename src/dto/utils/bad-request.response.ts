import { ApiProperty } from '@nestjs/swagger';

export class ResponseBadRequest {
    @ApiProperty({ example: 400 })
    readonly statusCode: number;

    @ApiProperty()
    readonly message: string;
}
