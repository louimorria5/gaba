import {
    Body,
    Controller,
    Get,
    Param,
    ParseUUIDPipe,
    Post,
} from '@nestjs/common';
import { PromoCodeService } from './promo-code.service';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreatePromoCodeDto } from 'src/dto/promo-code/create.dto';
import { PromoCode } from './promo-code.model';
import { ResponseBadRequest } from 'src/dto/utils/bad-request.response';
import { ResponseUnprocessableEntity } from 'src/dto/utils/unprocessable-entity.response';
import { ResponseNotFound } from 'src/dto/utils/not-found.response';

@Controller('promo-code')
export class PromoCodeController {
    constructor(private readonly promoCodeService: PromoCodeService) {}

    @ApiOperation({ summary: 'create' })
    @ApiResponse({ status: 201, type: PromoCode })
    @ApiResponse({ status: 400, type: ResponseBadRequest })
    @ApiResponse({ status: 422, type: ResponseUnprocessableEntity })
    @Post()
    async create(@Body() dto: CreatePromoCodeDto) {
        return await this.promoCodeService.create(dto);
    }

    @ApiOperation({ summary: 'get all' })
    @ApiResponse({ status: 200, type: [PromoCode] })
    @Get()
    async getAll() {
        return await this.promoCodeService.getAll();
    }

    @ApiOperation({ summary: 'get by id' })
    @ApiResponse({ status: 200, type: PromoCode })
    @ApiResponse({ status: 400, type: ResponseBadRequest })
    @ApiResponse({ status: 404, type: ResponseNotFound })
    @Get(':id')
    async getById(@Param('id', new ParseUUIDPipe()) id: string) {
        return await this.promoCodeService.getById(id);
    }
}
