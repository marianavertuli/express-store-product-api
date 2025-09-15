const express = require('express');
const { validateSchema } = require('../validation/zod');
const { getAll, getById, create, update, deleteById } = require('../controllers/store.controller');
const { storeSchema } = require('../validation/schemas/storeSchema');

const storeRoute = express.Router();

storeRoute.route('/')
    .get(getAll)
    .post(validateSchema(storeSchema), create);

storeRoute.route('/:id')
    .get(getById)
    .put(validateSchema(storeSchema), update)
    .delete(deleteById);

module.exports = { storeRoute };