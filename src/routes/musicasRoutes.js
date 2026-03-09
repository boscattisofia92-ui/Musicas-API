
const express = require('express');
const router = express.Router();

const musicaController = require('../controllers/musicasControllers');

router.get('/', musicaController.listarTodos);

router.get('/musica/:nome', musicaController.buscarPorNome);

router.get('/:id', musicaController.buscarPorId);

router.post('/', musicaController.criar);

router.put('/:id', musicaController.atualizar);

router.delete('/:id', musicaController.deletar);

module.exports = router;