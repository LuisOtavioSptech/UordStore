const express = require('express');
const { POR_PAPEL, USUARIOS_SIMULADOS, autenticar, exigirAdmin } = require('../middlewares/auth');

const router = express.Router();

/**
 * POST /api/auth/login-simulado
 * Permite escolher um perfil de teste ("cliente", "mensalista" ou "admin") até a Fase 3.
 */
router.post('/login-simulado', (req, res) => {
  const { perfil, usuarioId } = req.body || {};
  const usuario = (perfil && POR_PAPEL[perfil]) || (usuarioId && USUARIOS_SIMULADOS[usuarioId]);

  if (!usuario) {
    return res.status(400).json({
      erro: 'Perfil inválido. Escolha entre: cliente, mensalista ou admin.',
    });
  }

  return res.json({
    usuario,
    tokenSimulado: usuario.id,
    comoUsar: 'Envie o header "Authorization: Bearer ' + usuario.id + '" nas rotas privadas.',
  });
});

/**
 * GET /api/auth/me
 * Rota privada: retorna o usuário autenticado no momento.
 */
router.get('/me', autenticar, (req, res) => {
  return res.json({ usuario: req.usuario });
});

/**
 * GET /api/auth/admin-check
 * Rota de admin: valida se o papel do usuário é "admin".
 */
router.get('/admin-check', autenticar, exigirAdmin, (req, res) => {
  return res.json({ ok: true, mensagem: 'Acesso de admin confirmado.', usuario: req.usuario });
});

module.exports = router;
