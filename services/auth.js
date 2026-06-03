const User = require("../models/user");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const { newConfig } = require('../config');
const { comparePassword } = require("../utils/helper");

exports.registerUser = async ({ name, email, password }) => {
    try {
        const checkExistingUser = await User.findOne({ email });
        if (checkExistingUser) throw new Error('User is already exists with the given email.');

        const user = await User.create({ name, email, password });

        return user;
    } catch (error) {
        console.log(error);
        throw new Error(error.message || 'Something went wrong while registering the user.')
    }
}

exports.loginUser = async ({ email, password }) => {
    try {
        const user = await User.findOne({ email });
        if (!user) throw new Error('Invalid username or password.');

        const decyptPassword = await comparePassword(password, user.password);
        if (!decyptPassword) throw new Error('Invalid username or password.');

        const token = jwt.sign({ email: user.email, name: user.name }, newConfig.TOKEN_SECRET, { expiresIn: '7d' });

        return token;
    } 
    catch (error) {
        console.log(error);
        throw new Error(error.message || 'Something went wrong while logging in the user.')
    }
};