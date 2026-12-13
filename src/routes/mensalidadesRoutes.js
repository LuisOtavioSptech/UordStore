const express = require('express');
const mensalidadesRepo = require('../repositories/mensalidadesRepo');
const { autenticar, exigirAdmin } = require('../middlewares/auth');

const router = express.Router();

const METODOS_VALIDOS = ['pix', 'cartao'];

/**
 * GET /api/mensalidades/planos
 * Rota pública: lista os 3 planos do Fut (Avulso, Mensal e Mensaleiro Fixo).
 */
router.get('/planos', (req, res) => {
  const planos = mensalidadesRepo.listarPlanos();
  return res.json({ planos });
});

/**
 * POST /api/mensalidades
 * Rota privada: gera cobrança de mensalidade com valor calculado no servidor.
 */
router.post('/', autenticar, (req, res) => {
  const { plano, metodoPagamento = 'pix', competencia } = req.body || {};

  const planoEncontrado = mensalidadesRepo.buscarPlanoPorId(plano);
  if (!planoEncontrado) {
    return res.status(400).json({
      erro: 'Plano inválido. Escolha: avulso, mensal ou mensaleiro_fixo.',
    });
  }

  if (!METODOS_VALIDOS.includes(metodoPagamento)) {
    return res.status(400).json({
      erro: 'Método de pagamento inválido. Use: pix ou cartao.',
    });
  }

  const competenciaAtual = competencia || new Date().toISOString().slice(0, 7);

  const mensalidade = mensalidadesRepo.criar({
    usuarioId: req.usuario.id,
    usuarioNome: req.usuario.nome,
    plano: planoEncontrado.id,
    competencia: competenciaAtual,
    valorCentavos: planoEncontrado.valorCentavos,
    metodoPagamento,
  });

  return res.status(201).json({ mensalidade });
});

/**
 * GET /api/mensalidades/minhas
 * Rota privada: lista as mensalidades do usuário autenticado.
 */
router.get('/minhas', autenticar, (req, res) => {
  const itens = mensalidadesRepo.listarPorUsuario(req.usuario.id);
  return res.json({ total: itens.length, mensalidades: itens });
});

/**
 * GET /api/mensalidades
 * Rota de admin: lista todas as mensalidades registradas.
 */
router.get('/', autenticar, exigirAdmin, (req, res) => {
  const itens = mensalidadesRepo.listarTodas();
  return res.json({ total: itens.length, mensalidades: itens });
});

module.exports = router;
