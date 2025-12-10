import express from "express";

const app = express()

app.get("/", (req,res)=>{
    res.send('usuario logado')
})
app.get("/usuario", (req,res)=>{
    res.send('rota usuario')
})

app.listen(3000, ()=>{
    console.log("servidor rodando em http://localhost3000")
})