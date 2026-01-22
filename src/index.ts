// create http server
import express from "express";
import { connectDB } from "./config/database.js";

const app=express();
const port=Number(process.env.API_PORT) || 8888;
app.get("/live",(req,res)=>{res.json({ok:true,msg:"live",date:new Date()})});
app.get("/testdb",async (req,res)=>{
    try {
        await connectDB()
    } catch (error) {
        console.log(error);
    }
    res.json({ok:true,msg:"live",date:new Date()})});

app.listen(port,()=>console.log(`server run on port at http://localhost:${port}`))