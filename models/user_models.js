const mongoose=require('mongoose');



const blogSchema= new mongoose.Schema({
    title:{type:String,required:true},
    author : String,
    content : String,
    image : String
});

module.exports = mongoose.model('blogs',blogSchema);  