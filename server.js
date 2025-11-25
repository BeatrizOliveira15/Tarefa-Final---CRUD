const express = require("express");
const app = express();

app.use(express.json()); // permite receber JSON

// Rota de teste
app.get("/", (req, res) => {
    res.send("🎯 Tarefa Final concluída!");
});

// Simulaçãp de banco de dados
let ferramentas = [
    { id: 1, nome: "Martelo", preco: 25, disponivel: true },
    { id: 2, nome: "Chave de Fenda", preco: 15, disponivel: true },
    { id: 3, nome: "Alicate", preco: 32, disponivel: false },
    { id: 4, nome: "Serrote", preco: 54, disponivel: true }
];

// GET - Listar todas
app.get("/ferramentas",  (req, res) => {
    res.json(ferramentas);
});

// GET - Buscar uma
app.get("/ferramentas/:id",  (req, res) => {
    const id = Number(req.params.id);
    const ferramenta = ferramentas.find(f => f.id === id);

    res.json(ferramenta);
});

// POST - Criar nova
app.post("/ferramentas", (req, res) => {
    const novo = {
        id: ferramentas.length + 1,
        nome: req.body.nome,
        preco: req.body.preco,
        disponivel: req.body.disponivel
    };
    ferramentas.push(novo);
    res.status(201).json(novo);
});

// PUT - Editar uma
app.put("/ferramentas/:id", (req, res) => {
    const id = Number(req.params.id);
    const ferramenta = ferramentas.find(f => f.id === id);

    if (!ferramentas) {
        return res.status(404).json({erro: "Ferramenta não encontrada"});
    }

    ferramenta.nome = req.body.nome;
    res.json(ferramenta);
});

// DELETE - Excluir uma
app.delete("/ferramentas/:id", (req, res) => {
    const id = Number(req.params.id);
    ferramentas = ferramentas.filter(f => f.id !== id);
    res.json({ mensagem: "Ferramenta removida com sucesso"});
});

// Subir servidor
app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});