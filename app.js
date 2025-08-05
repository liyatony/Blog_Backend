const express=require('express')
require('dotenv').config
const PORT=process.env.PORT || 5100
const app=express()

const connectDB=require('./connection')
const user_models=require('./models/user_models');
const userRoutes=require('./routes/userRoutes');
const viewer_models=require('./models/viewer_models');
const viewerRoutes=require('./routes/viewerRoutes');

connectDB();
app.use(express.json());
app.use('/api',userRoutes);
app.use('/add',userRoutes);
app.use('/update',userRoutes);
app.use('/delete',userRoutes);

 app.use('/new',viewerRoutes);
 app.use('/new/add',viewerRoutes)


app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})