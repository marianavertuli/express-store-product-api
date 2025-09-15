const mongoose = require('mongoose');

const schema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "The store name is required"]
        },
        email: {
            type: String,
            required: [true, "The store email is required"],
        },
        phone: {
            type: String,
            required: false,
            default: "No phone provided"
        },
        address: {
            type: String,
            required: false,
            default: "No address provided"
        },
        image: {
            type: String,
            required: false
        }
    }, 
    {
        timestamps: true
    }
);

const Store = mongoose.model("Store", schema);

module.exports = Store;