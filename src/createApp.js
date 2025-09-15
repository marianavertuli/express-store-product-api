const express = require('express');
const { productRoute } = require('./routes/product.route.js');
const { storeRoute } = require('./routes/store.route.js');

function createApp() {
    // Define express app
    const app = express();

    // Middlewares
    app.use(express.json());
    app.use(express.urlencoded({extended: false}));

    // Routes
    app.use("/api/products", productRoute);
    app.use("/api/stores", storeRoute);
    
    app.get('/', (req, res) => {
        res.send({status: "Express API is running!"})
    });

    return app;
}

module.exports = { createApp }