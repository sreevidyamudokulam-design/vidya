const express =require("express");
const User=require("./src/models/user");
const { default: mongoose } = require("mongoose");
const app=express();

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("Created Successfully");
});

app.post("/user",async(res,req)=>{
    const data=req.body;
    const user=await User.create(data);
    res.json(user); 
})

app.listen(3000,()=>{
    mongoose.connect("mongodb://localhost:27017/Hemanth naik")
    
    .then(console.log("MongoDB Connected"))
    catch(err=>console.log(err));
    console.log("Server Started at 3000");
});