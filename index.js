const express = require('express');
const bodyParser = require('body-parser');
const env = require('dotenv');
const mongoose = require('mongoose');

env.config();
const app = express(); //Express appli object

//configuring body parser
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

app.get('/home', (req, res) => {
    console.log("Hitting /home");
    return res.json({
        sucess: true,
        message : 'Fetched home'
    });
});

// app.listen(process.env.PORT, () => {
//     //this callback gets execcuted, once we successfully start the server on the given port
//     console.log(`Server started on Port ${process.env.PORT} !!`);

//     mongoose.connect(process.env.DB_URL, () => {
//         console.log("Connected to mongo");
//     },
//     (err) => {
//         console.log("Not able to connect mongo", err);
//     });
//     //console.log("Successfully Connected to mongoose");
// });

app.listen(process.env.PORT, async () => {
    //this callback gets execcuted, once we successfully start the server on the given port
    console.log(`Server started on Port ${process.env.PORT} !!`);

    try{
       await mongoose.connect(process.env.DB_URL);//connect to yhe mongo server
        console.log("Successfully Connected to mongoose"); 
    }catch (err){
        console.log("Not able to connect mongo", err);
    }
    
});

app.listen(3000,()=>{
    console.log("server started on port 3000");
});