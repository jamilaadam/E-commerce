const express = require('express')

const router = express.Router()

const productController = require('../Controller/productController')

const productImage = require('../midleware/productImage')

router.post("/", productImage.single('image'), productController.create)

router.get("/", productController.read)

router.delete("/:id", productController.deleteProduct)

router.get("/:id", productController.SingleProduct)

router.put("/:id", productImage.single('image'), productController.update)






module.exports = router