import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { MenusService } from './menus.service.js';
import { CreateMenuSchema, MenuIdSchema, MenuQuerySchema, UpdateMenuSchema, type CreateMenuDto, type MenuIdDto, type MenuQueryDto, type UpdateMenuDto } from './schemas/menu.schema.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly service: MenusService) {}
  @Get() findAll(@Query(new ZodValidationPipe(MenuQuerySchema)) query: MenuQueryDto) { return this.service.findAll(query); }
  @Get(':id') findOne(@Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto) { return this.service.findOne(id); }
  @Post() create(@Body(new ZodValidationPipe(CreateMenuSchema)) dto: CreateMenuDto) { return this.service.create(dto); }
  @Patch(':id') update(@Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto, @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuDto) { return this.service.update(id, dto); }
  @Delete(':id') @HttpCode(204) async remove(@Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto) { await this.service.remove(id); }
}
