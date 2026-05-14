import express from "express";
const app=express();
const port=3000;
app.listen(port,()=>{


console.log( `good with${port}`)})

app.get("/",(req,res)=>{ 
const data={
title:"fruits",
seconds : new Date().getSeconds(),
   
items:["banana","apple","mango"],
htmlContent:"<em>this is me</em>"
};
    res.render('d:/myPojectsFromOnward/git/backend/ejsTags/views/index.ejs',data)
})