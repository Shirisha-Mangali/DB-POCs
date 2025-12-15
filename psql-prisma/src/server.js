import express from 'express';
import { PrismaClient } from '@prisma/client';
//const { PrismaClient } = pkg;

import dotenv from "dotenv";
dotenv.config();

const app=express();
app.use(express.json());
const prisma =new PrismaClient();

app.get('/',(req,res)=>{
    res.send('project tracker API runnning.....');
})
app.listen(3000,()=>{
    console.log("server running on port 3000");
})
