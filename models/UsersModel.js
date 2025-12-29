const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: { 
        type: String, 
        required: true,
        max: 50,
        min: 4
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    phoneNumber:{
        type: String,
        required: true,
    },
    age:{
        type: Number,
        required: true,
        min: 0
    },
    isActive:{
        type: Boolean,
        default: true,
    }

})

module.exports = mongoose.model('User', userSchema);