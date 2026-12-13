const express = require('express');
const jogosRepo = require('../repositories/jogosRepo');
const presencasRepo = require('../repositories/presencasRepo');
const rankingRepo = require('../repositories/rankingRepo');
const { autenticar, exigirAdmin } = require('../middlewares/auth');

const router = express.Router();

/**
 * GET /api/jogos/proximo
 * Rota pública: retorna o próximo sábado aberto e a lista de confirmados.
 */
router.get('/proximo', (req, res) => {
  const jogo = jogosRepo.buscarProximo();
  if (!jogo) {
    return res.status(404).json({ erro: 'Nenhum próximo jogo aberto.' });
  }

  const lista = presencasRepo.listarPorJogo(jogo.id);
  return res.json({
    jogo,
    totalConfirmados: lista.length,
    lista,
  });
});

/**
 * POST /api/jogos/:id/presenca
 * Rota privada: confirma o nome do usuário logado na lista do jogo.
 */
router.post('/:id/presenca', autenticar, (req, res) => {
  const jogo = jogosRepo.buscarPorId(req.params.id);
  if (!jogo) {
    return res.status(404).json({ erro: 'Jogo não encontrado.' });
  }
  if (jogo.status !== 'aberto') {
    return res.status(400).json({ erro: 'A lista deste jogo está encerrada.' });
  }

  const jaConfirmado = presencasRepo.buscarPorJogoEUsuario(jogo.id, req.usuario.id);
  if (jaConfirmado) {
    return res.status(409).json({ erro: 'Seu nome já está confirmado na lista.', presenca: jaConfirmado });
  }

  const tipo = req.usuario.papel === 'mensalista' ? 'mensalista' : 'avulso';
  const presenca = presencasRepo.confirmar({
    jogoId: jogo.id,
    usuarioId: req.usuario.id,
    nome: req.usuario.nome,
    tipo,
  });

  return res.status(201).json({ presenca });
});

/**
 * DELETE /api/jogos/:id/presenca
 * Rota privada: remove a confirmação do usuário logado da lista do jogo.
 */
router.delete('/:id/presenca', autenticar, (req, res) => {
  const jogo = jogosRepo.buscarPorId(req.params.id);
  if (!jogo) {
    return res.status(404).json({ erro: 'Jogo não encontrado.' });
  }

  const cancelada = presencasRepo.cancelar(jogo.id, req.usuario.id);
  if (!cancelada) {
    return res.status(404).json({ erro: 'Você não possui presença confirmada neste jogo.' });
  }

  return res.json({ presenca: cancelada });
});

/**
 * POST /api/jogos
 * Rota de admin: cria um novo sábado de jogo.
 */
router.post('/', autenticar, exigirAdmin, (req, res) => {
  const { data, horario, local, abreEm } = req.body || {};
  if (!data || typeof data !== 'string') {
    return res.status(400).json({ erro: 'Campo data (YYYY-MM-DD) é obrigatório.' });
  }
  if (jogosRepo.buscarPorId(`jogo-${data}`)) {
    return res.status(409).json({ erro: 'Já existe um jogo cadastrado para esta data.' });
  }

  const jogo = jogosRepo.criar({ data, horario, local, abreEm });
  return res.status(201).json({ jogo });
});

/**
 * PATCH /api/jogos/:id/estatisticas
 * Rota de admin: lança gols e assistências de um jogador após o sábado.
 */
router.patch('/:id/estatisticas', autenticar, exigirAdmin, (req, res) => {
  const jogo = jogosRepo.buscarPorId(req.params.id);
  if (!jogo) {
    return res.status(404).json({ erro: 'Jogo não encontrado.' });
  }

  const { usuarioId, nome, jogos, gols, assistencias, pontos } = req.body || {};
  if (!usuarioId || typeof usuarioId !== 'string') {
    return res.status(400).json({ erro: 'usuarioId é obrigatório.' });
  }

  const jogador = rankingRepo.registrarEstatisticas({
    usuarioId,
    nome,
    jogos: Number.isInteger(jogos) ? jogos : 1,
    gols: Number.isInteger(gols) ? gols : 0,
    assistencias: Number.isInteger(assistencias) ? assistencias : 0,
    pontos: Number.isInteger(pontos) ? pontos : undefined,
  });

  return res.json({ jogador });
});

module.exports = router;
