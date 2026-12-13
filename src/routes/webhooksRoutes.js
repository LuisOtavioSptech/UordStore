const express = require('express');
const pagamentoService = require('../services/pagamentoService');

const router = express.Router();

/**
 * POST /api/webhooks/mercadopago
 * Recebe notificação de pagamento, valida assinatura e processa uma única vez.
 */
router.post('/mercadopago', (req, res) => {
  const assinatura = req.headers['x-webhook-signature'];
  const { eventId, pagamentoId, status } = req.body || {};

  const resposta = pagamentoService.processarWebhook({
    eventId,
    pagamentoId,
    status,
    assinatura,
  });

  if (resposta.erro) {
    return res.status(resposta.statusCode).json({ erro: resposta.erro });
  }

  return res.status(resposta.statusCode).json(resposta.resultado);
});

module.exports = router;
