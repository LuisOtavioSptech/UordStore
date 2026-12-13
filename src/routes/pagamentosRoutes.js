const express = require('express');
const pagamentosRepo = require('../repositories/pagamentosRepo');
const pagamentoService = require('../services/pagamentoService');
const { autenticar } = require('../middlewares/auth');

const router = express.Router();

/**
 * POST /api/pagamentos/simular
 * Rota privada: gera pagamento de teste (Pix ou Cartão) para um pedido ou mensalidade.
 */
router.post('/simular', autenticar, (req, res) => {
  const { tipo, referenciaId, metodoPagamento } = req.body || {};

  const resultado = pagamentoService.simularPagamento({
    usuario: req.usuario,
    tipo,
    referenciaId,
    metodoPagamento,
  });

  if (resultado.erro) {
    return res.status(resultado.statusCode).json({ erro: resultado.erro });
  }

  return res.status(201).json({ pagamento: resultado.pagamento });
});

/**
 * GET /api/pagamentos/:id
 * Rota privada: consulta o status de um pagamento do usuário (ou qualquer um se admin).
 */
router.get('/:id', autenticar, (req, res) => {
  const pagamento = pagamentosRepo.buscarPorId(req.params.id);
  if (!pagamento) {
    return res.status(404).json({ erro: 'Pagamento não encontrado.' });
  }
  if (pagamento.usuarioId !== req.usuario.id && req.usuario.papel !== 'admin') {
    return res.status(403).json({ erro: 'Acesso negado a este pagamento.' });
  }
  return res.json({ pagamento });
});

module.exports = router;
