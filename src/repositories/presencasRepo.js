const { presencasIniciais } = require('../data/seed');

const presencas = presencasIniciais.map((p) => ({ ...p }));

/**
 * Lista todas as presenças confirmadas de um jogo.
 */
function listarPorJogo(jogoId) {
  return presencas.filter((p) => p.jogoId === jogoId && p.status === 'confirmado');
}

/**
 * Busca a presença confirmada de um usuário em um jogo específico.
 */
function buscarPorJogoEUsuario(jogoId, usuarioId) {
  return (
    presencas.find(
      (p) => p.jogoId === jogoId && p.usuarioId === usuarioId && p.status === 'confirmado'
    ) || null
  );
}

/**
 * Confirma presença de um usuário na lista do jogo.
 */
function confirmar({ jogoId, usuarioId, nome, tipo }) {
  const nova = {
    id: `pres-${Date.now().toString(36)}`,
    jogoId,
    usuarioId,
    nome,
    tipo,
    status: 'confirmado',
    confirmadoEm: new Date().toISOString(),
  };
  presencas.push(nova);
  return nova;
}

/**
 * Cancela a presença confirmada de um usuário no jogo.
 */
function cancelar(jogoId, usuarioId) {
  const presenca = buscarPorJogoEUsuario(jogoId, usuarioId);
  if (!presenca) return null;
  presenca.status = 'cancelado';
  return presenca;
}

module.exports = {
  listarPorJogo,
  buscarPorJogoEUsuario,
  confirmar,
  cancelar,
};
