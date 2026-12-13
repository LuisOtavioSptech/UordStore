const express = require('express');
const produtosRepo = require('../repositories/produtosRepo');
const { autenticar, exigirAdmin } = require('../middlewares/auth');

const router = express.Router();

const CATEGORIAS_VALIDAS = ['vestuario', 'suplementos', 'acessorios'];

/**
 * GET /api/produtos
 * Rota pública: lista produtos com filtros opcionais (?categoria=, ?promocao=true, ?busca=).
 */
router.get('/', (req, res) => {
  const { categoria, promocao, busca } = req.query;

  if (categoria && !CATEGORIAS_VALIDAS.includes(categoria)) {
    return res.status(400).json({
      erro: `Categoria inválida. Use: ${CATEGORIAS_VALIDAS.join(', ')}.`,
    });
  }

  const itens = produtosRepo.listar({
    categoria,
    promocao: promocao === 'true',
    busca,
  });

  return res.json({ total: itens.length, produtos: itens });
});

/**
 * GET /api/produtos/:id
 * Rota pública: retorna os detalhes de um produto pelo ID.
 */
router.get('/:id', (req, res) => {
  const produto = produtosRepo.buscarPorId(req.params.id);
  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado.' });
  }
  return res.json({ produto });
});

/**
 * POST /api/produtos
 * Rota de admin: cria um novo produto no catálogo em memória.
 */
router.post('/', autenticar, exigirAdmin, (req, res) => {
  const { nome, categoria, precoCentavos } = req.body || {};

  if (!nome || typeof nome !== 'string' || !nome.trim()) {
    return res.status(400).json({ erro: 'Nome do produto é obrigatório.' });
  }
  if (!CATEGORIAS_VALIDAS.includes(categoria)) {
    return res.status(400).json({
      erro: `Categoria inválida. Use: ${CATEGORIAS_VALIDAS.join(', ')}.`,
    });
  }
  if (!Number.isInteger(precoCentavos) || precoCentavos <= 0) {
    return res.status(400).json({ erro: 'precoCentavos deve ser um número inteiro maior que zero.' });
  }

  const produto = produtosRepo.criar({ ...req.body, nome: nome.trim() });
  return res.status(201).json({ produto });
});

/**
 * PATCH /api/produtos/:id
 * Rota de admin: atualiza dados de um produto existente.
 */
router.patch('/:id', autenticar, exigirAdmin, (req, res) => {
  const { categoria, precoCentavos } = req.body || {};

  if (categoria !== undefined && !CATEGORIAS_VALIDAS.includes(categoria)) {
    return res.status(400).json({
      erro: `Categoria inválida. Use: ${CATEGORIAS_VALIDAS.join(', ')}.`,
    });
  }
  if (precoCentavos !== undefined && (!Number.isInteger(precoCentavos) || precoCentavos <= 0)) {
    return res.status(400).json({ erro: 'precoCentavos deve ser um número inteiro maior que zero.' });
  }

  const atualizado = produtosRepo.atualizar(req.params.id, req.body || {});
  if (!atualizado) {
    return res.status(404).json({ erro: 'Produto não encontrado.' });
  }
  return res.json({ produto: atualizado });
});

module.exports = router;
