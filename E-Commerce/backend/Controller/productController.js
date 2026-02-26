const Product = require('../model/Product');

// Get all products (READ)
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error - Products soo qaadan kari maayo',
            error: error.message
        });
    }
};

// Get single product by ID (READ)
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product lama helin'
            });
        }
        
        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// Create new product (CREATE)
const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
        
        // Check if image was uploaded
        const image = req.file ? `/images/${req.file.filename}` : null;
        
        const product = await Product.create({
            name,
            description,
            price,
            category,
            stock,
            image
        });
        
        res.status(201).json({
            success: true,
            message: 'Product si guul leh ayaa loo abuuray',
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Product abuurid kari maayo',
            error: error.message
        });
    }
};

// Update product (UPDATE)
const updateProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
        
        let updateData = { name, description, price, category, stock };
        
        // If new image uploaded, add to update data
        if (req.file) {
            updateData.image = `/images/${req.file.filename}`;
        }
        
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );
        
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product lama helin'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Product si guul leh ayaa loo cusboonaysiiyay',
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Product cusbooneysiin kari maayo',
            error: error.message
        });
    }
};

// Delete product (DELETE)
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product lama helin'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Product si guul leh ayaa loo tirtiray',
            data: {}
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Product tirtiri kari maayo',
            error: error.message
        });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
