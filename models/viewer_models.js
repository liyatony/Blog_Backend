const mongoose=require('mongoose');



const viewSchema= new mongoose.Schema({
    name:{type:String,required:true},
    age :Number,
    location : String
});

module.exports = mongoose.model('users',viewSchema);  