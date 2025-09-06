import 'dotenv/config';
import express from 'express';
import expressEjsLayouts from 'express-ejs-layouts';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import indexRouter from './routes/index.js';
// import dotenv from 'dotenv';
// dotenv.config();
import mongoose from 'mongoose';


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log(`Current directory is: ${__dirname}`);

const app = express();
const PORT = process.env.SERVER_PORT || 3000;

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.use(expressEjsLayouts);
app.set('layout', 'layouts/layout'); // Default layout



// console.log('Database URL:', process.env.DATABASE_URL);
const databaseUrl = process.env.DATABASE_URL || 'mongodb://localhost:27017/mydatabase';

// Middleware to serve static files
app.use(express.static('public'));
// console.log('process env:', process.env);

console.log('databaseUrl:', databaseUrl);
// Connect to MongoDB
mongoose.connect(databaseUrl);

const db = mongoose.connection;

// console.log('db:', db);

db.on('error', (error) => console.error('Connection error:', error));
db.once('open', () => console.log('Connected to Database'));

app.use('/', indexRouter);

// Start the server

app.listen(PORT);
console.log(`Server is running on http://localhost:${PORT}`);