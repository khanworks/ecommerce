const express = require('express');
const app=express();
const dotenv=require('dotenv');
const path=require('path');
const cors=require('cors');
const connectDatabse = require('./config/connectDatabase');
dotenv.config({path:path.join(__dirname,'config','config.env')});

connectDatabse();

const products = require('./routes/product');
const orders = require('./routes/order');

app.use(cors());
app.use(express.json());
app.use('/api/v1',products);
app.use('/api/v1',orders);

app.listen(8000,()=>{
    console.log(`server running to port 8000`);
})