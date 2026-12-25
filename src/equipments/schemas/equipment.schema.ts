import { z } from 'zod';

export const CreateEquipmentSchema = z.object({
  name: z.string().trim().min(1, 'name ต้องไม่เป็นข้อความว่าง').max(120, 'name ต้องยาวไม่เกิน 120 อักขระ'),
  assetCode: z.string().trim().min(1).max(20, 'assetCode ต้องยาวไม่เกิน 20 อักขระ'),
  category: z.string().trim().min(1).max(30, 'category ต้องยาวไม่เกิน 30 อักขระ'),
  pricePerDay: z.number().finite().min(0, 'pricePerDay ต้องไม่ติดลบ').max(99_999_999.99),
  stock: z.number().int().min(0, 'stock ต้องไม่ติดลบ').max(2_147_483_647),
}).strict();
export const UpdateEquipmentSchema = CreateEquipmentSchema.partial().refine((value) => Object.keys(value).length > 0, 'ต้องส่งข้อมูลอย่างน้อยหนึ่งฟิลด์');
export const EquipmentIdSchema = z.object({ id: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().positive()) });
export const EquipmentQuerySchema = z.object({ page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(100).default(10) }).strict();
export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type EquipmentIdDto = z.infer<typeof EquipmentIdSchema>;
export type EquipmentQueryDto = z.infer<typeof EquipmentQuerySchema>;
