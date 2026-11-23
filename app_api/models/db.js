const mongoose = require('mongoose');
require('./travlr');
require('./user');

const dbURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/travlr';

const connect = () => mongoose.connect(dbURI, { serverSelectionTimeoutMS: 5000 });

mongoose.connection.on('connected', () => console.log('Mongoose connected to Travlr database'));
mongoose.connection.on('error', err => console.error('Mongoose connection error:', err.message));
mongoose.connection.on('disconnected', () => console.log('Mongoose disconnected'));

module.exports = { connect, dbURI };
