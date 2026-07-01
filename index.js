/*
Instale as bibliotecas e o cliente de API:
npm init
npm i express
Procure pela extensão RapidAPI Client no VSCode.
*/
// Para executar a API no terminal: node index.js
// Link para testar a API: http://localhost:3000/rota
const express = require("express")
const app = express()
const port = 3000
app.use(express.json()) // configura API para usar JSON.
const fs = require('fs') // importa leitura e escrita de arquivos.

//GET /filmes
app.get("/filmes", (req, res) => {
    try{
        const filmes = JSON.parse(readFileSync('filmes.json', 'utf-8'))
        res.status(200).json(filmes)
    } catch (error){
        res.status(500).json({resposta: error.message})
    }
})
//GET /filmes/:id
app.get("/filmes/:id", (req, res) => {
    const id = req.params.id
    try{
        const filmes = JSON.parse(readFileSync('filmes.json', 'utf-8'))
        const filme_encontrado = filmes.find((filme) => filme.id == id)
        if (!filme_encontrado){
            res.status(404).json({erro: "Não existe esse id"})
        }
        res.status(500).json(filme_encontrado)
    } catch (error){
        res.status(500).json({reposta: error.message})
    }
})
//POST /filmes
app.post("/filmess", (req, res) => {
    const filme = req.body
    if (!filme || Object.keys(filme).length === 0){
        res.status(400).json({resposta:"Body não preechido"})
    } else {
        try{
            const bd = JSON.parse(readFileSync('filmes.json', 'utf-8'))
            bd.push(filme)
            writeFileSync('filmes.json', JSON.stringify(bd), 'utf-8')
            res.status(201).json({resposta: "filme adicionado"})
        } catch(error){
            res.status(500).json({resposta: error.message})
        }
    }
})
//DELETE /ilmes/:id
app.delete("/filmes/:id", (req, res) => {
    const id = req.params.id
    const dados = req.body
    try{
        const filmes = JSON.parse(readFileSync('filmew.json', 'utf-8'))
        const indice_filme = filmes.findIndex((filme) => filme.id == id)
        if (indice_filme == -1){
            return res.status(404).json({resposta: "Filme não encontrado"})
        }
        filmes.splice(indice_filme, 1)
        writeFileSync('filmes.json', JSON.stringify(filmes), 'utf-8')
        res.status(200).json({resposta: "Filme deletado!"})
    } catch{
        res.status(500).json({resposta: error.message})
    }
})

//GET /filmes/genero/:genero
app.get("/filmes/genero/:genero", (req, res) => {
    const genero = req.params.genero
    try{
        const filmes = JSON.parse(readFileSync('filmes.json', 'utf-8'))
        const filme_encontrado = filmes.filter((filme) => filme.genero == genero)
        if (!filme_encontrado){
            res.status(404).json({erro: "Não existe esse genero"})
        }
        res.status(500).json(filme_encontrado)
    } catch{
        res.status(500).json({reposta: error.message})
    }
})


// Execução da API:
app.listen(port, ()=>{
   console.log("API rodando na porta " + port)
})


