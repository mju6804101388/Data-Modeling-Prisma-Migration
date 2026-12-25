import { z } from 'zod';

export const CreateMenuSchema = z.object({
  name: z.string().trim().min(1, 'name ต้องไม่เป็นข้อความว่าง').max(120, 'name ต้องยาวไม่เกิน 120 อักขระ'),
  sku: z.string().trim().min(1).max(20, 'sku ต้องยาวไม่เกิน 20 อักขระ'),
  category: z.string().trim().min(1).max(30, 'category ต้องยาวไม่เกิน 30 อักขระ'),
  price: z.number().finite().min(0, 'price ต้องไม่ติดลบ').max(99_999_999.99),
  spicyLevel: z.number().int().min(0).max(5, 'spicyLevel ต้องอยู่ระหว่าง 0 ถึง 5'),
}).strict();
export const UpdateMenuSchema = CreateMenuSchema.partial().refine((value) => Object.keys(value).length > 0, 'ต้องส่งข้อมูลอย่างน้อยหนึ่งฟิลด์');
export const MenuIdSchema = z.object({ id: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().positive()) });
export const MenuQuerySchema = z.object({ page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(100).default(10) }).strict();
export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type MenuIdDto = z.infer<typeof MenuIdSchema>;
export type MenuQueryDto = z.infer<typeof MenuQuerySchema>;
