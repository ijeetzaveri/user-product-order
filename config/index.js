require('dotenv').config();

exports.newConfig = {
    DB_CONNECTION_STRING: process.env.DB_CONNECTION_STRING || '',
    TOKEN_SECRET: process.env.TOKEN_SECRET || 'random-secret'
}