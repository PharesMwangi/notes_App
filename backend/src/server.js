const {connectDB} = require('./config/db');
const noteRouter = require('./routes/notes');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

//connect to db
connectDB();

//middleware
app.use(cors({
    origin: process.env.ALLOWED_ORIGINS,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(express.json());

//routes
app.use('/api/notes', noteRouter);

app.get('/', (req, res) =>{
    res.send("Notes API up and running");
});

app.listen(PORT, () => console.log(`API is on http://localhost:${PORT}`));