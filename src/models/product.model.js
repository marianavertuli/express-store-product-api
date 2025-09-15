const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const schema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required"]
        },
        quantity: {
            type: Number,
            required: true,
            default: 0
        },
        price: {
            type: Number,
            required: true,
            default: 0
        },
        image: {
            type: String,
            required: false
        },
        store: {
            type: Schema.Types.ObjectId,
            ref: 'Store',
            required: true
        }
    }, 
    {
        timestamps: true
    }
);

const Product = mongoose.model("Product", schema);

module.exports = Product;