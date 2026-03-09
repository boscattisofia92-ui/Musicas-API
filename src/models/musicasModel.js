
const produtos = [
    { id: 1, nome: 'The Police Every Breath You Take', autor: 'the Police', preco: 100 },
    { id: 2, nome: 'Wonderwall', autor: 'Oasis', preco: 40 },
    { id: 3, nome: 'Back in Black', autor: 'AC/DC', preco: 80 }
];

let proximoId = 4;

function listarTodos() {
return produtos;
}

function buscarPorId(id) {
return produtos.find(p => p.id === id);
}

function buscarPorNome(nome) {
return produtos.filter(p => p.nome.toLowerCase() === nome);
}

function criar(dados) {
const novoProduto = {
id: proximoId++,
nome: dados.nome,
autor: dados.autor,
preco: parseFloat(dados.preco)
};
produtos.push(novoProduto);
return novoProduto;
}

function atualizar(id, dados) {
const indice = produtos.findIndex(p => p.id === id);
if (indice === -1) {
return null;
}
produtos[indice] = {
id,
nome: dados.nome,
autor: dados.autor,
preco: parseFloat(dados.preco)
};
return produtos[indice];
}

function deletar(id) {
const indice = produtos.findIndex(p => p.id === id);
if (indice === -1) {
return false;
}
produtos.splice(indice, 1);
return true;
}

module.exports = {
listarTodos,
buscarPorId,
criar,
atualizar,
deletar,
buscarPorNome
};