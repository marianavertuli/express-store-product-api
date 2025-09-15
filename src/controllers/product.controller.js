const Product = require('../models/product.model');

const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error', detail: error.message})
    }    
}

const getById = async (req, res) => {
    try {
        const { id } = req.params;
        const products = await Product.findById(id);
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error', detail: error.message})
    }
}

const create = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error', detail: error.message});
    }
};

const update = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body);
        if (!product)
            return res.status(404).json({message: 'Product not found'});

        const updatedProduct = await Product.findById(id);

        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error', detail: error.message});
    }
};

const deleteById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);
        if (!product)
            return res.status(404).json({message: 'Product not found'});
            
        res.status(200).json({message: 'Product deleted!'});   
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error', detail: error.message});
    }
};

module.exports = {
    getProducts,
    getById,
    create,
    update,
    deleteById
}
