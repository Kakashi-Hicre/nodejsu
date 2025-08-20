const { default: mongoose } = require('mongoose');
const moongose = require('mongoose');

const usersSchema =new mongoose.Schema({
    name:{
        type: String,
        required: [true, "please enter name"]
    },
    age:Number,
    role:String

});
module.exports = moongose.model('Users', usersSchema);