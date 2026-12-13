const express = require('express');
const pedidosRepo = require('../repositories/pedidosRepo');
const pedidoService = require('../services/pedidoService');
const { autenticar, exigirAdmin } = require('../middlewares/auth');

const router = express.Router();

/**
 * POST /api/pedidos
 * Rota privada: cria um pedido calculando preço, frete (0) e total no servidor.
 */
router.post('/', autenticar, (req, res) => {
  const { itens, metodoPagamento, enderecoEntrega } = req.body || {};

  const resultado = pedidoService.criarPedido({
    usuario: req.usuario,
    itens,
    metodoPagamento,
    enderecoEntrega,
  });

  if (resultado.erro) {
    return res.status(resultado.statusCode).json({ erro: resultado.erro });
  }

  return res.status(201).json({ pedido: resultado.pedido });
});

/**
 * GET /api/pedidos/meus
 * Rota privada: lista os pedidos do usuário autenticado.
 */
router.get('/meus', autenticar, (req, res) => {
  const itens = pedidosRepo.listarPorUsuario(req.usuario.id);
  return res.json({ total: itens.length, pedidos: itens });
});

/**
 * GET /api/pedidos
 * Rota de admin: lista todos os pedidos da loja.
 */
router.get('/', autenticar, exigirAdmin, (req, res) => {
  const itens = pedidosRepo.listarTodos();
  return res.json({ total: itens.length, pedidos: itens });
});

module.exports = router;
