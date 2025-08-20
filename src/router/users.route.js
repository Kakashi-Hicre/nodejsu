const express = require('express');
const Users = require("../models/users.model.js")
const router = express.Router();  //our routing file
const {getAllUsers, getOneUser, createUser, updateUser, deleteUser} = require('../controllers/users.controller.js') //our apis to rout

    // remove the paths
router.get('/', getAllUsers);
router.get('/:id', getOneUser); 
router.post('/', createUser);   
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);


module.exports = router;
