const express = require('express');
const router = express.Router();
const upload = require('../midleware/upload');
const {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../Controller/productController');

// GET all products
router.get('/', getAllProducts);

// GET single product by ID
router.get('/:id', getProductById);

// POST create new product (with image upload)
router.post('/', upload.single('image'), createProduct);

// PUT update product (with optional image upload)
router.put('/:id', upload.single('image'), updateProduct);

// DELETE product
router.delete('/:id', deleteProduct);

module.exports = router;
