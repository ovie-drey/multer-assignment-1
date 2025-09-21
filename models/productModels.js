
const mongoose = require('mongoose');
const productModels = require('./userModels');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
        unique: true
    },
    price: {
        type: String,
        required: true
    },
    images: {
        type: String,
        required: true
    },
    publicid: {
        type: String,
        required: true
    },


}, {Timestamps: true});

const productModels = mongoose.model('product',productSchema)


module.exports = productModels