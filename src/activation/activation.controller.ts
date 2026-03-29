import {
    Body,
    Controller,
    Post,
} from '@nestjs/common';
import { ActivationService } from './activation.service';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateActivationDto } from 'src/dto/activation/create.dto';
import { ResponseNotFound } from 'src/dto/utils/not-found.response';
import { Activation } from './activation.model';
import { ResponseBadRequest } from 'src/dto/utils/bad-request.response';

@Controller('activation')
export class ActivationController {
    constructor(private readonly activationService: ActivationService) {}

    @ApiOperation({ summary: 'activation promo code by id' })
    @ApiResponse({ status: 201, type: Activation })
    @ApiResponse({ status: 400, type: ResponseBadRequest })
    @ApiResponse({ status: 404, type: ResponseNotFound })
    @Post()
    async activate(@Body() dto: CreateActivationDto) {
        return await this.activationService.activate(dto);
    }
}
