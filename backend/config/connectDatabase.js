const mongoose=require('mongoose');
const connectDb = ()=>{
     mongoose.connect(process.env.DB_URL).then(()=>{
        console.log('mongodb connected to host');
     })
}

module.exports = connectDb;