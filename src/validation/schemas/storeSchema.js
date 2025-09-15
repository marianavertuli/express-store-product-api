const { z } = require('zod');

const storeSchema = z.object({
    name: z.string().trim().min(3, {error: 'The name must be at least 3 characters long'}),
    email: z.email(),
    address: z.string(),
    phone: z.string().min(9),
    image: z.string()
});

module.exports = { storeSchema }