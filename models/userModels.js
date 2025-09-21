
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    profilePicture: {
        url :{
            type: String,
            required: true
        },
        publicid: {
            type : String,
            required: true
        }
    },
    
        

}, {Timestamps: true});

const userModels = mongoose.model('user',userSchema)


module.exports = userModels