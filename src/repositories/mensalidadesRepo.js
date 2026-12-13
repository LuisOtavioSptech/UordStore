const { planosIniciais } = require('../data/seed');

const planos = planosIniciais.map((p) => ({ ...p }));
const mensalidades = [];

/**
 * Lista os planos disponíveis para o Fut.
 */
function listarPlanos() {
  return planos;
}

/**
 * Busca um plano pelo ID.
 */
function buscarPlanoPorId(id) {
  return planos.find((p) => p.id === id) || null;
}

/**
 * Cria uma nova cobrança de mensalidade com status inicial "pendente".
 */
function criar({ usuarioId, usuarioNome, plano, competencia, valorCentavos, metodoPagamento }) {
  const nova = {
    id: `mens-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    usuarioId,
    usuarioNome,
    plano,
    competencia,
    valorCentavos,
    metodoPagamento,
    status: 'pendente',
    pagamentoId: null,
    criadoEm: new Date().toISOString(),
    pagoEm: null,
  };
  mensalidades.push(nova);
  return nova;
}

/**
 * Lista as mensalidades de um usuário específico.
 */
function listarPorUsuario(usuarioId) {
  return mensalidades.filter((m) => m.usuarioId === usuarioId);
}

/**
 * Lista todas as mensalidades (para visão do admin).
 */
function listarTodas() {
  return mensalidades;
}

/**
 * Busca uma mensalidade pelo ID.
 */
function buscarPorId(id) {
  return mensalidades.find((m) => m.id === id) || null;
}

/**
 * Marca uma mensalidade como paga (usado apenas após confirmação do webhook).
 */
function marcarComoPago(id, pagamentoId) {
  const mensalidade = buscarPorId(id);
  if (!mensalidade) return null;
  mensalidade.status = 'pago';
  mensalidade.pagamentoId = pagamentoId;
  mensalidade.pagoEm = new Date().toISOString();
  return mensalidade;
}

module.exports = {
  listarPlanos,
  buscarPlanoPorId,
  criar,
  listarPorUsuario,
  listarTodas,
  buscarPorId,
  marcarComoPago,
};
