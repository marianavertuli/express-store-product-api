const Store = require('../models/store.model');

const getAll = async (req, res) => {
    try {
        const stores = await Store.find({});
        res.status(200).json(stores);
    } catch (err) {
        res.status(500).json({message: err.message})
    }    
}

const getById = async (req, res) => {
    try {
        const { id } = req.params;
        const stores = await Store.findById(id);
        res.status(200).json(stores);
    } catch (err) {
        res.status(500).json({message: err.message})
    }
}

const create = async (req, res) => {
    try {
        const store = await Store.create(req.body);
        res.status(200).json(store);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

const update = async (req, res) => {
    try {
        const { id } = req.params;
        const store = await Store.findByIdAndUpdate(id, req.body);
        if (!store)
            return res.status(404).json({message: 'Store not found'});

        const updatedStore = await Store.findById(id);

        res.status(200).json(updatedStore);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

const deleteById = async (req, res) => {
    try {
        const { id } = req.params;
        const store = await Store.findByIdAndDelete(id);
        if (!store)
            return res.status(404).json({message: 'Store not found'});
            
        res.status(200).json({message: 'Store deleted!'});   
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    deleteById
}
