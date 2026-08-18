import z = require("zod")

export const orderSchema = z.object({
    productId : z.string().min(1,'Id is required'),
    quantity : z.number().positive('quantity must be postive '),
})
export type Order = z.infer<typeof orderSchema> 