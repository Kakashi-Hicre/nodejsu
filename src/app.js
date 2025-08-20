      //imports
const express = require('express');
const path = require('path')
const mongoose = require('mongoose');
const Users = require('./models/users.model.js');
const usersRoute = require('./router/users.route.js');
const app = express();

      //  Middlewares
app.use(express.json());
app.use(express.urlencoded({extended: true}));
mongoose.set('strictQuery', false);

      //routes
app.use('/api/users', usersRoute);

    //integrate with front end
app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
    res.send('WHAT A BEAUTIFUL DAY THE LORD HAS BROUGHT Today')
})


      // port and connection settings
if(process.env.NODE_ENV !== 'production'){
    require('dotenv').config();
}      
const PORT = process.env.PORT || 5000;
const CONNECTION = process.env.CONNECTION;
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





//     // reading api // retrieving
// app.get('/api/users', async (req, res)=>{
// //    console.log(await mongoose.connection.db.listCollections().toArray());

//     try{
//          const results = await Users.find();
//          res.json({"users": results}); 
         
//     }
//     catch(e){
//          res.status(500).json({error :e.message});
//     }
// });

//     // writing data // sending data
// app.post('/api/users', async (req, res) =>{
//    console.log(req.body);
//    const users = new Users(users2);
//         try{
//             await users.save();
//         res.status(201).json({users});}
//         catch(e){
//             res.status(400).json({error: e.message});
//         }
// })