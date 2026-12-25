import { z } from 'zod';

const BookingFieldsSchema = z.object({
  room: z.string().trim().min(1, 'room ต้องไม่เป็นข้อความว่าง').max(20, 'room ต้องยาวไม่เกิน 20 อักขระ'),
  bookingCode: z.string().trim().min(1).max(20, 'bookingCode ต้องยาวไม่เกิน 20 อักขระ'),
  bookedBy: z.string().trim().min(1).max(100, 'bookedBy ต้องยาวไม่เกิน 100 อักขระ'),
  startHour: z.number().int().min(8).max(20, 'startHour ต้องอยู่ระหว่าง 8 ถึง 20'),
  hours: z.number().int().min(1).max(4, 'hours ต้องอยู่ระหว่าง 1 ถึง 4'),
}).strict();
export const CreateBookingSchema = BookingFieldsSchema.refine((value) => value.startHour + value.hours <= 20, {
  path: ['hours'], message: 'เวลาเลิกประชุมต้องไม่เกิน 20:00',
});
export const UpdateBookingSchema = BookingFieldsSchema.partial().refine((value) => Object.keys(value).length > 0, 'ต้องส่งข้อมูลอย่างน้อยหนึ่งฟิลด์');
export const BookingIdSchema = z.object({ id: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().positive()) });
export const BookingQuerySchema = z.object({ page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(100).default(10) }).strict();
export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type BookingIdDto = z.infer<typeof BookingIdSchema>;
export type BookingQueryDto = z.infer<typeof BookingQuerySchema>;
