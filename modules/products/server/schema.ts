import z from "zod"

 
export const productSchema = z.object({
  storeId: z.string(),
  name: z.string().min(3).max(200),
  description: z.string().optional(),
  price: z.string().min(1),
  stock: z.string().optional(),
  widgetEnabled: z.boolean().default(false),
  isActive: z.boolean().default(true),
  images: z.array(z.string().url()).max(5).default([]),
})