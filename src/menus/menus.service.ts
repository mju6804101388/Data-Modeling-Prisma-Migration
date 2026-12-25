import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, type Menu } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateMenuDto, MenuQueryDto, UpdateMenuDto } from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
  constructor(private readonly prisma: PrismaService) {}
  async findAll({ page, limit }: MenuQueryDto) {
    const [total, rows] = await this.prisma.$transaction([this.prisma.menu.count(), this.prisma.menu.findMany({ skip: (page - 1) * limit, take: limit, orderBy: { id: 'asc' } })]);
    return { data: rows.map((row) => this.toResponse(row)), meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }
  async findOne(id: number) {
    const row = await this.prisma.menu.findUnique({ where: { id } });
    if (!row) throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    return this.toResponse(row);
  }
  async create(data: CreateMenuDto) {
    try { return this.toResponse(await this.prisma.menu.create({ data })); }
    catch (error) { throw this.mapError(error, 'sku'); }
  }
  async update(id: number, data: UpdateMenuDto) {
    try { return this.toResponse(await this.prisma.menu.update({ where: { id }, data })); }
    catch (error) { throw this.mapError(error, 'sku', id); }
  }
  async remove(id: number) {
    try { await this.prisma.menu.delete({ where: { id } }); }
    catch (error) { throw this.mapError(error, 'sku', id); }
  }
  private toResponse(row: Menu) { return { ...row, price: row.price.toNumber() }; }
  private mapError(error: unknown, field: string, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return error;
    if (error.code === 'P2025' && id !== undefined) return new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    if (error.code === 'P2002') return new ConflictException({ statusCode: 409, message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว', errors: [{ field, message: `${field} นี้ถูกใช้ไปแล้ว` }] });
    return error;
  }
}
