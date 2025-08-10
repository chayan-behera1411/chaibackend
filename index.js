require('dotenv').config();
// console.log(process.env);
const express = require("express");
// import express from "express";
const app = express();
const port = 4000;

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(function(req,res,next){
    console.log("Server Working");
    next();
})

app.get("/",function(req,res){ //get-> a type of request
    console.log("Hello World");
    res.send("Hello World");
})

app.get("/twitter",function(req,res){
    res.send("<h2> Hey, Twitter </h2>");
})

app.listen(process.env.PORT,()=>{
    console.log(`Example app working on port ${port}`);
})

//server is made