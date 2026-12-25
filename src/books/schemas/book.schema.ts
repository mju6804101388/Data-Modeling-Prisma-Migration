import { z } from 'zod';

const optionalIsbn = z.string().trim()
  .min(1, 'isbn ต้องไม่เป็นข้อความว่าง')
  .max(17, 'isbn ต้องยาวไม่เกิน 17 อักขระ')
  .optional();

const optionalStock = z.number()
  .int('stock ต้องเป็นจำนวนเต็ม')
  .min(0, 'stock ต้องไม่ติดลบ')
  .max(2_147_483_647, 'stock เกินค่าสูงสุดของชนิด INT')
  .optional();

export const CreateBookSchema = z.object({
  title: z.string().trim().min(1, 'title ต้องไม่เป็นข้อความว่าง').max(150, 'title ต้องยาวไม่เกิน 150 อักขระ'),
  author: z.string().trim().min(1, 'author ต้องไม่เป็นข้อความว่าง').max(100, 'author ต้องยาวไม่เกิน 100 อักขระ'),
  category: z.string().trim().min(1, 'category ต้องไม่เป็นข้อความว่าง').max(30, 'category ต้องยาวไม่เกิน 30 อักขระ'),
  price: z.number().finite('price ต้องเป็นตัวเลข').min(0, 'price ต้องไม่ติดลบ').max(99_999_999.99, 'price เกินขอบเขตที่เก็บได้'),
  year: z.number().int('year ต้องเป็นจำนวนเต็ม').min(0, 'year ต้องไม่ติดลบ').max(2_147_483_647, 'year เกินค่าสูงสุดของชนิด INT'),
  isbn: optionalIsbn,
  stock: optionalStock,
}).strict();

export const UpdateBookSchema = CreateBookSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  'ต้องส่งข้อมูลอย่างน้อยหนึ่งฟิลด์',
);

export const QueryBooksSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  category: z.string().trim().min(1).max(30).optional(),
}).strict();

export const SearchBooksSchema = z.object({
  q: z.string().trim().min(1, 'q ต้องไม่เป็นข้อความว่าง').max(100, 'q ต้องยาวไม่เกิน 100 อักขระ'),
}).strict();

export const BookIdSchema = z.object({
  id: z.string()
    .regex(/^-?\d+$/, 'id ต้องเป็นจำนวนเต็ม')
    .transform(Number)
    .pipe(z.number().int().min(-2_147_483_648, 'id อยู่นอกช่วงของชนิด INT').max(2_147_483_647, 'id อยู่นอกช่วงของชนิด INT')),
});

export type CreateBookDto = z.infer<typeof CreateBookSchema>;
export type UpdateBookDto = z.infer<typeof UpdateBookSchema>;
export type QueryBooksDto = z.infer<typeof QueryBooksSchema>;
export type SearchBooksDto = z.infer<typeof SearchBooksSchema>;
export type BookIdDto = z.infer<typeof BookIdSchema>;
