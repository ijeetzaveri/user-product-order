const mongoose = require('mongoose');
const { newConfig: { DB_CONNECTION_STRING } } = require('./index');


exports.connectDB = async () => {
    try {
        await mongoose.connect(DB_CONNECTION_STRING);
        console.log('Connected to database successfully');
    } catch (error) {
        console.log(error);
        throw new Error(error.message || 'Something went wrong while connecting to database.');
    }
}