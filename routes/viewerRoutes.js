const express = require('express');
const router = express.Router();
const View=require('../models/viewer_models');
const viewer_models = require('../models/viewer_models');




router.get('/',async (req, res) => {
    const users=await View.find();
    res.json(users);
});

router.post('/add',async(req,res)=>{
    const newView= new viewer_models(req.body);
    await newView.save();
    res.json(newView);
});


module.exports = router;
