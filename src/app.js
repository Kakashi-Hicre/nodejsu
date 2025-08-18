      //imports
const express = require('express');
const mongoose = require('mongoose');
const Users = require('./models/users');

      //mongodb containable
mongoose.set('strictQuery', false);

      // app containables
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}));

      // port and connection settings

if(process.env.NODE_ENV !== 'production'){
    require('dotenv').config();
}      
const PORT = process.env.PORT || 5000;
const CONNECTION = process.env.CONNECTION;


      // database data
const users = new Users({
    name: "Hilarys Tembo",
    role: "Admin"
});
const users2 = new Users({
    name: "Kakashi Hicre",
    role: "Manager"
});

      // Apis
app.get('/', (req, res)=>{
    res.send(users);
});

    // reading api // retrieving
app.get('/api/users', async (req, res)=>{
//    console.log(await mongoose.connection.db.listCollections().toArray());
    try{
         const results = await Users.find();
         res.json({"users": results}); 
    }
    catch(e){
         res.status(500).json({error :e.message});
    }
});

    // writing data // sending data
app.post('/api/users', async (req, res) =>{
   console.log(req.body);
   const users = new Users(users2);
        try{
            await users.save();
        res.status(201).json({users});}
        catch(e){
            res.status(400).json({error: e.message});
        }
})



      //rendering result to the port gateway
const start = async()=>{
    try{
         await mongoose.connect(CONNECTION);

         app.listen(PORT, ()=>{
         console.log('My mongoose Connection is working well at port' + PORT);
    });
}catch(e){
console.log(e.message);
}
};
start();

