const { z } = require('zod');

const productSchema = z.object({
    name: z.string().trim().min(3, {error: 'The name must be at least 3 characters long'}),
    quantity: z.number(),
    price: z.number(),
    image: z.string(),
    store: z.string({error: "The store ID is required"})
});

module.exports = { productSchema }