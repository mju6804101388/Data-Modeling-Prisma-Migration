import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, type Booking } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateBookingDto, BookingQueryDto, UpdateBookingDto } from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}
  async findAll({ page, limit }: BookingQueryDto) {
    const [total, rows] = await this.prisma.$transaction([this.prisma.booking.count(), this.prisma.booking.findMany({ skip: (page - 1) * limit, take: limit, orderBy: { id: 'asc' } })]);
    return { data: rows, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }
  async findOne(id: number) {
    const row = await this.prisma.booking.findUnique({ where: { id } });
    if (!row) throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    return row;
  }
  async create(data: CreateBookingDto) {
    try { return await this.prisma.booking.create({ data }); }
    catch (error) { throw this.mapError(error, 'bookingCode'); }
  }
  async update(id: number, data: UpdateBookingDto) {
    const current = await this.prisma.booking.findUnique({ where: { id } });
    if (!current) throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    const startHour = data.startHour ?? current.startHour;
    const hours = data.hours ?? current.hours;
    if (startHour + hours > 20) throw new BadRequestException({ statusCode: 400, message: 'เวลาเลิกประชุมต้องไม่เกิน 20:00', errors: [{ field: 'hours', message: 'startHour + hours ต้องไม่เกิน 20' }] });
    try { return await this.prisma.booking.update({ where: { id }, data }); }
    catch (error) { throw this.mapError(error, 'bookingCode', id); }
  }
  async remove(id: number) {
    try { await this.prisma.booking.delete({ where: { id } }); }
    catch (error) { throw this.mapError(error, 'bookingCode', id); }
  }
  private mapError(error: unknown, field: string, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return error;
    if (error.code === 'P2025' && id !== undefined) return new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    if (error.code === 'P2002') return new ConflictException({ statusCode: 409, message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว', errors: [{ field, message: `${field} นี้ถูกใช้ไปแล้ว` }] });
    return error;
  }
}
