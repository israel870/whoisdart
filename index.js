const express = require('express');
const { default: mongoose } = require('mongoose');
const app = express();

require('dotenv').config();
const port = process.env.PORT;
const uri = process.env.MONGODB_URI

mongoose.connect(uri)
.then(()=>{
console.log(`Database is connected`);

})
.catch((error)=>{
    console.log(`There was a problem with connection`, error);
    
})





app.listen(port, ()=>{
    console.log(`server is running on port ${port}`); 
});