import express from 'express';
const app = express();
const PORT = 48238;
app
    .get('/',(req,res)=>{
        res.send("hello world");

    } )
    .post('/',(req,res)=>{
        res.send("przeslano dane prez post")
    })
    .listen(PORT, ()=>{
        console.log(`server hodzi na https://localhost:${PORT}`)
    })
