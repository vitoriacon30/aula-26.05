const express = require('express')
const app = express();

app.use(express.json())

//let estoque = "Lapis"
let estoque = [
    {nome: "Lapis", valor: 1.50, quantidade: 25},
    {nome: "Caderno", valor: 30.99, quantidade: 30},
    {nome: "Borracha", valor: 4.59, quantdade: 50}

]


const porta = 3000;

app.get('/produtos', (req, res) => {
    res.json(estoque)
})

app.post('/produtos', (req, res) => {
    const novoProduto = req.body;
    
    estoque.push(novoProduto)

    res.send("Produto: "+ novoProduto.nome + " cadastrado!" )
});

app.listen(porta, () => {
    console.log("Servidor rodando na porta: " + porta)
})
