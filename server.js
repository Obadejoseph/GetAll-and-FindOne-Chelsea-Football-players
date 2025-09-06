require ('dotenv').config();

require('./model/model')


const express = require('express')

const PORT = process.env.PORT ||2121;

const app = express();
const mongoose = require('mongoose')
const router = require('./router/teamRouter')

app.use(express.json());
app.use(router)
mongoose.connect(process.env.db).then
(()=>{
    console.log("db connection is established");
    


app.listen(PORT, ()=>{
    console.log(`server is running on PORT ${PORT}`);
    
})
}).catch((err)=>{
    console.log("unable to connect tothe db" + err);
    
})