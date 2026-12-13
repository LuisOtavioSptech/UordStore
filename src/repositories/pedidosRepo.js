const pedidos = [];

/**
 * Salva um novo pedido em memória.
 */
function criar(dados) {
  const novo = {
    id: `ped-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    usuarioId: dados.usuarioId,
    usuarioNome: dados.usuarioNome,
    itens: dados.itens,
    subtotalCentavos: dados.subtotalCentavos,
    freteCentavos: dados.freteCentavos,
    totalCentavos: dados.totalCentavos,
    metodoPagamento: dados.metodoPagamento,
    enderecoEntrega: dados.enderecoEntrega || null,
    status: 'pendente',
    pagamentoId: null,
    criadoEm: new Date().toISOString(),
    pagoEm: null,
  };
  pedidos.push(novo);
  return novo;
}

/**
 * Lista os pedidos de um usuário específico.
 */
function listarPorUsuario(usuarioId) {
  return pedidos.filter((p) => p.usuarioId === usuarioId);
}

/**
 * Lista todos os pedidos (visão do admin).
 */
function listarTodos() {
  return pedidos;
}

/**
 * Busca um pedido pelo ID.
 */
function buscarPorId(id) {
  return pedidos.find((p) => p.id === id) || null;
}

/**
 * Marca um pedido como pago (usado apenas após confirmação do webhook).
 */
function marcarComoPago(id, pagamentoId) {
  const pedido = buscarPorId(id);
  if (!pedido) return null;
  pedido.status = 'pago';
  pedido.pagamentoId = pagamentoId;
  pedido.pagoEm = new Date().toISOString();
  return pedido;
}

module.exports = {
  criar,
  listarPorUsuario,
  listarTodos,
  buscarPorId,
  marcarComoPago,
};
