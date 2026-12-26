const express = require('express');
const { default: mongoose } = require('mongoose');
const app = express();
const cors = require('cors')
const router = require('./routes/participants.route')

require('dotenv').config();
const port = process.env.PORT;
const uri = process.env.MONGODB_URI;

app.use(cors({
    origin: [
        'http://localhost:5173'
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded());

mongoose.connect(uri)
.then(()=>{
console.log(`Database is connected`);

})
.catch((error)=>{
    console.log(`There was a problem with connection`, error);
    
})

app.use("/whoisdart", router)



app.listen(port, ()=>{
    console.log(`server is running on port ${port}`); 
});