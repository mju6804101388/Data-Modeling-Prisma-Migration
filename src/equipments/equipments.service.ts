import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, type Equipment } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateEquipmentDto, EquipmentQueryDto, UpdateEquipmentDto } from './schemas/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll({ page, limit }: EquipmentQueryDto) {
    const [total, rows] = await this.prisma.$transaction([
      this.prisma.equipment.count(),
      this.prisma.equipment.findMany({ skip: (page - 1) * limit, take: limit, orderBy: { id: 'asc' } }),
    ]);
    return { data: rows.map((row) => this.toResponse(row)), meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }

  async findOne(id: number) {
    const row = await this.prisma.equipment.findUnique({ where: { id } });
    if (!row) throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    return this.toResponse(row);
  }

  async create(data: CreateEquipmentDto) {
    try { return this.toResponse(await this.prisma.equipment.create({ data })); }
    catch (error) { throw this.mapError(error, 'assetCode'); }
  }

  async update(id: number, data: UpdateEquipmentDto) {
    try { return this.toResponse(await this.prisma.equipment.update({ where: { id }, data })); }
    catch (error) { throw this.mapError(error, 'assetCode', id); }
  }

  async remove(id: number) {
    try { await this.prisma.equipment.delete({ where: { id } }); }
    catch (error) { throw this.mapError(error, 'assetCode', id); }
  }

  async borrow(id: number) {
    const result = await this.prisma.equipment.updateMany({ where: { id, stock: { gt: 0 } }, data: { stock: { decrement: 1 } } });
    if (result.count === 1) return this.findOne(id);
    const existing = await this.prisma.equipment.findUnique({ where: { id }, select: { id: true } });
    if (!existing) throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    throw new BadRequestException({ statusCode: 400, message: 'ไม่สามารถยืมอุปกรณ์ได้', errors: [{ field: 'stock', message: 'อุปกรณ์หมด stock เป็นศูนย์' }] });
  }

  private toResponse(row: Equipment) { return { ...row, pricePerDay: row.pricePerDay.toNumber() }; }
  private mapError(error: unknown, field: string, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return error;
    if (error.code === 'P2025' && id !== undefined) return new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    if (error.code === 'P2002') return new ConflictException({ statusCode: 409, message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว', errors: [{ field, message: `${field} นี้ถูกใช้ไปแล้ว` }] });
    return error;
  }
}
