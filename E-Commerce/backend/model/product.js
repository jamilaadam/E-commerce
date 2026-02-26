const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Fadlan magaca product-ka geli'],
        trim: true,
        maxlength: [100, 'Magaca product-ka waa in uu ka yar yahay 100 xaraf']
    },
    description: {
        type: String,
        required: [true, 'Fadlan sharaxaada product-ka geli'],
        maxlength: [500, 'Sharaxaada waa in ay ka yar tahay 500 xaraf']
    },
    price: {
        type: Number,
        required: [true, 'Fadlan qiimaha product-ka geli'],
        min: [0, 'Qiimaha ma noqon karo tiro xun']
    },
    category: {
        type: String,
        required: [true, 'Fadlan category-ga product-ka geli'],
        enum: {
            values: ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Other'],
            message: 'Fadlan dooro category sax ah'
        }
    },
    stock: {
        type: Number,
        required: [true, 'Fadlan tirada badeecada geli'],
        min: [0, 'Stock ma noqon karo tiro xun'],
        default: 0
    },
    image: {
        type: String,
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Product', productSchema);