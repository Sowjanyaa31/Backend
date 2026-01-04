import express from 'express';
import mongoConnection from './Db.js';
import expenseRoute from './routes/expenseRoute.js';
import cors from'cors'
const app=express();
mongoConnection();
app.use(express.json())
app.use(cors())
app.get('/test',(req,res)=>{
 res.send("Hi i am backend")
})
const Port=7000;
app.use('/expense',expenseRoute);
app.listen(Port,()=>{
    console.log("backend is runnig on port"+Port)
})
