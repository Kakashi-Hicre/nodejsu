const Users = require('../models/users.model')



const getAllUsers = async (req, res)=>{
    try{
        const allUsers = await Users.find({});
        res.status(200).json(allUsers)
    }catch(error){
        res.status(500).json({message : error.message})
    }

}

const getOneUser = async (req, res) => {
     try{
        const {id} = req.params;
        const oneUser = await Users.findById(id)
        res.status(200).json(oneUser);
     }catch(error){
        res.status(500).json({message: error.message})
     }

}

const createUser = async (req, res) => {
   try {
    const newUser = await Users.create(req.body)
    res.status(200).json(newUser);
   } catch (error) {
    res.status(500).json({message: error.message})
   }
}

const updateUser = async (req, res) => {
    try {
        const {id} = req.params;
        const user = await Users.findByIdAndUpdate(id, req.body);
        if(!user){
            return res.status(404).json({message: "User not found ma nigga"});
        }
        const updateUser = await Users.findById(id);
        res.status(200).json(updateUser);
    }catch (error){
        res.status(500).json({message: error.message})
    }
}

const deleteUser = async (req, res) => {
    try {
        const {id} = req.params;
        const user = await Users.findByIdAndDelete(id);
        if(!user){
            return res.status(404).json({message: "User does not exist"})
        }
        res.status(200).json({message: "user successfuly deleted"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}




module.exports = {
    getAllUsers,
    getOneUser,
    createUser,
    updateUser,
    deleteUser
}