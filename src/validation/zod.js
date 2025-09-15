function validateSchema(schema) {
    return (req, res, next) => {
        try {
            schema.safeParse(req.body);
            next();
        } catch (error) {
            const parsedError = JSON.parse(error);
            const errorMessages = parsedError.map((issue) => ({
                message: `${issue.message}`
            }));
            res.status(422).json({ error: 'Invalid data', details: errorMessages });
        }
    }
}

module.exports = { validateSchema }