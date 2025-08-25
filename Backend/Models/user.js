const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required:true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    name: {
        type: String,
        required: false   // required only at register
    },
    email: {
        type: String,
        required: false,  // required only at register
        unique: true
    },
    savings: {
        type: Number,
        default: 0
}

});

module.exports = mongoose.model('User',userSchema)