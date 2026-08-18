import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  price: z.number().positive('Price must be positive'),
  stock: z.number().int('Stock must be a whole number').nonnegative('Stock cannot be negative'),
});

export type Product = z.infer<typeof productSchema>;