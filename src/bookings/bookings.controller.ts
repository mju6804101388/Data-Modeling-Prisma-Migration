import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { BookingsService } from './bookings.service.js';
import { BookingIdSchema, BookingQuerySchema, CreateBookingSchema, UpdateBookingSchema, type BookingIdDto, type BookingQueryDto, type CreateBookingDto, type UpdateBookingDto } from './schemas/booking.schema.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly service: BookingsService) {}
  @Get() findAll(@Query(new ZodValidationPipe(BookingQuerySchema)) query: BookingQueryDto) { return this.service.findAll(query); }
  @Get(':id') findOne(@Param(new ZodValidationPipe(BookingIdSchema)) { id }: BookingIdDto) { return this.service.findOne(id); }
  @Post() create(@Body(new ZodValidationPipe(CreateBookingSchema)) dto: CreateBookingDto) { return this.service.create(dto); }
  @Patch(':id') update(@Param(new ZodValidationPipe(BookingIdSchema)) { id }: BookingIdDto, @Body(new ZodValidationPipe(UpdateBookingSchema)) dto: UpdateBookingDto) { return this.service.update(id, dto); }
  @Delete(':id') @HttpCode(204) async remove(@Param(new ZodValidationPipe(BookingIdSchema)) { id }: BookingIdDto) { await this.service.remove(id); }
}
