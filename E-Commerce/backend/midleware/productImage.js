const multer = require('multer')

const productImage = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null, 'images')
    },
    filename:(req, file, cb)=>{
        cb(null, file.originalname)
    }
})

const storage = multer({
    storage: productImage
})

module.exports = storage