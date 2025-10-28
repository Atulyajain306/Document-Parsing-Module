import express from "express"
import dotenv from "dotenv";
import dbconnection from "./db/db.js";
dotenv.config();
const app=express();
const PORT=process.env.PORT;
app.get("/",(req,res)=>{
    res.send("Connection established");
});
app.listen(PORT,()=>{
    dbconnection();
    console.log("server is running on 3000")
})