const express = require('express');
const { getProducts, getById, create, update, deleteById } = require('../controllers/product.controller');
const { productSchema } = require('../validation/schemas/productSchema');
const { validateSchema } = require('../validation/zod');

const productRoute = express.Router();

productRoute.route('/')
    .get(getProducts)
    .post(validateSchema(productSchema), create);

productRoute.route('/:id')
    .get(getById)
    .put(validateSchema(productSchema), update)
    .delete(deleteById);

module.exports = { productRoute };