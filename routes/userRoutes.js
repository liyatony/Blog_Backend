const express = require('express');
const router = express.Router();
const Blog=require('../models/user_models');
const user_models = require('../models/user_models');




router.get('/',async (req, res) => {
    const blogs=await Blog.find();
    res.json(blogs);
});

router.post('/add',async(req,res)=>{
    const newBlog= new user_models(req.body);
    await newBlog.save();
    res.json(newBlog);
});


router.put('/update/:id', async (req, res) => {
  const updatedBlog = await Blog.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedBlog);
});


router.delete('/delete/:id', async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: 'Blog deleted successfully' });
});




module.exports = router;