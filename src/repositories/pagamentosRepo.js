const pagamentos = [];
const eventosProcessados = new Set();

/**
 * Cria um registro de pagamento de teste em memória.
 */
function criar({ tipo, referenciaId, usuarioId, valorCentavos, metodoPagamento, pixCopiaECola = null }) {
  const novo = {
    id: `pay-test-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    tipo,
    referenciaId,
    usuarioId,
    valorCentavos,
    metodoPagamento,
    status: 'pendente',
    pixCopiaECola,
    criadoEm: new Date().toISOString(),
    atualizadoEm: null,
  };
  pagamentos.push(novo);
  return novo;
}

/**
 * Busca um pagamento pelo ID.
 */
function buscarPorId(id) {
  return pagamentos.find((p) => p.id === id) || null;
}

/**
 * Atualiza o status de um pagamento.
 */
function atualizarStatus(id, status) {
  const pagamento = buscarPorId(id);
  if (!pagamento) return null;
  pagamento.status = status;
  pagamento.atualizadoEm = new Date().toISOString();
  return pagamento;
}

/**
 * Verifica se um evento de webhook já foi processado (idempotência).
 */
function eventoJaProcessado(eventId) {
  return eventosProcessados.has(eventId);
}

/**
 * Registra o ID de um evento de webhook como já processado.
 */
function registrarEventoProcessado(eventId) {
  eventosProcessados.add(eventId);
}

module.exports = {
  criar,
  buscarPorId,
  atualizarStatus,
  eventoJaProcessado,
  registrarEventoProcessado,
};
