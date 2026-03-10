const express = require('express');
const app = express();
app.use(express.json());

let produtos = [
{ id: 1, categoria: "Medicamentos", nome: "Bravecto – Antipulgas e Carrapatos", descricao: "Medicamento parasiticida que protege cães contra pulgas e carrapatos por 3 meses com uma única dose.", preco: 179.90},
{ id: 2, categoria: "Medicamentos", nome: "Prediderm 5 mg", descricao: "Anti‑inflamatório para cães, usado para aliviar dor e inflamação em músculos e articulações.", preco: 19.90},
{ id: 3, categoria: "Medicamentos", nome: "Furolisin 10 Comprimidos", descricao: "Diurético usado em alguns casos veterinários para auxiliar no controle de retenção de líquidos conforme prescrição.", preco: 16.90},
{ id: 4, categoria: "Medicamentos", nome: "Suplemento Beneflora Vet Avert", descricao: "Suplemento probiótico para saúde intestinal de cães e gatos (não é medicamento curativo, mas auxilia no equilíbrio da microbiota).", preco: 89.90},

{ id: 5, categoria: "Cirurgias", nome: "Castração", descricao: "Pacote Cirúrgico: Avaliação pré‑anestésica, Anestesia geral, Antibióticos e analgésicos pós‑operatórios", preco: 450.00},
{ id: 6, categoria: "Cirurgias", nome: "Cesárea", descricao: "Exames pré‑anestésicos, Anestesia geral, Cuidados com os filhotes (primeiros exames) e Medicamentos pós‑op", preco: 750.00},
{ id: 7, categoria: "Cirurgias", nome: "Cirurgia de Obstrução", descricao: "Exames de imagem, Avaliação e preparo anestésico, Anestesia geral, Antibióticos e analgésicos", preco: 850.00},

{ id: 8, categoria: "Petiscos", nome: " Vet Snack Weight Control 85g", descricao: "Petisco de baixa caloria desenhado especialmente para controle de peso, ideal para cães com tendência à obesidade ou em dieta.",  preco: 26.90},
{ id: 9, categoria: "Petiscos", nome: "Dog Treat Naturals Superfood Sticks", descricao: "Petiscos naturais com superfoods (ex.: batata‑doce, quinoa), ricos em nutrientes e antioxidantes — boa escolha para petisco fit e saudável.", preco: 69.90},
]

// GET todos
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

//POST
app.post('/produtos', (req, res) => {
    const { nome, preco } = req.body;
    const novoProduto = {id: produtos.length + 1, nome, preco};
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});

app.listen(3000, () => console.log("http://localhost:3000"))

//PUT
app.put('/produtos/:id', (req, res) => {
    const { id } = req.params;
    const { nome, preco } = req.body;

    const produto = produtos.find(p => p.id === parseInt(id));

    if (!produto) {
        return res.status(404).json({ mensagem: "Produto não encontrado" });
    }

    if (nome !== undefined) {
        produto.nome = nome;
    }

    if (preco !== undefined) {
        produto.preco = preco;
    }

    res.json(produto);
});

//DELETE
app.delete('/produtos/:id', (req, res) => {
    const { id } = req.params;

    const index = produtos.findIndex(p => p.id === parseInt(id));

    if (index === -1) {
        return res.status(404).json({ mensagem: "Produto não encontrado" });
    }

    const produtoRemovido = produtos.splice(index, 1);

    res.json({
        mensagem: "Produto removido com sucesso",
        produto: produtoRemovido[0]
    });
});