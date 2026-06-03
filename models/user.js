const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { encryptPassword } = require('../utils/helper');

const schema = new mongoose.Schema({ 
    name: {
        type: String,
        required: true
    }, 
    email: {
        type: String,
        required: true,
        unique: true
    }, 
    password: {
        type: String,
        required: true
    } 
}, {
    timestamps: true
});

schema.pre('save', async function(next) {
    const user = this;
    user.password = await encryptPassword(user.password);
});

const User = mongoose.model('User', schema, 'users');

module.exports = User;