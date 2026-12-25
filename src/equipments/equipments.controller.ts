import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentSchema, EquipmentIdSchema, EquipmentQuerySchema, UpdateEquipmentSchema, type CreateEquipmentDto, type EquipmentIdDto, type EquipmentQueryDto, type UpdateEquipmentDto } from './schemas/equipment.schema.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly service: EquipmentsService) {}
  @Get() findAll(@Query(new ZodValidationPipe(EquipmentQuerySchema)) query: EquipmentQueryDto) { return this.service.findAll(query); }
  @Get(':id') findOne(@Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto) { return this.service.findOne(id); }
  @Post() create(@Body(new ZodValidationPipe(CreateEquipmentSchema)) dto: CreateEquipmentDto) { return this.service.create(dto); }
  @Post(':id/borrow') borrow(@Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto) { return this.service.borrow(id); }
  @Patch(':id') update(@Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto, @Body(new ZodValidationPipe(UpdateEquipmentSchema)) dto: UpdateEquipmentDto) { return this.service.update(id, dto); }
  @Delete(':id') @HttpCode(204) async remove(@Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto) { await this.service.remove(id); }
}
