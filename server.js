import express from 'express'

const app= express()

app.get('/',(req,res)=>{
    res.send('rota inicial')
})


app.get('/usuario',(req,res)=>{
    res.send('rota usuarios')
})

app.listen(3000, ()=>{
    console.log("servidor rodando na porta 3000")
})