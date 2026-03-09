const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const produtoRoutes = require('./src/routes/musicasRoutes');

app.use('/musicas', produtoRoutes);

app.listen(PORT, () => {
console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
console.log(`📦 API MVC implementada com sucesso!`);
});