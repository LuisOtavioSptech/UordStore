const crypto = require('crypto');
const pedidosRepo = require('../repositories/pedidosRepo');
const mensalidadesRepo = require('../repositories/mensalidadesRepo');
const pagamentosRepo = require('../repositories/pagamentosRepo');

const TIPOS_VALIDOS = ['pedido', 'mensalidade'];
const METODOS_VALIDOS = ['pix', 'cartao'];

/**
 * Gera um pagamento de teste para um pedido ou mensalidade pendente.
 * Nunca armazena dados de cartão.
 */
function simularPagamento({ usuario, tipo, referenciaId, metodoPagamento = 'pix' }) {
  if (!TIPOS_VALIDOS.includes(tipo)) {
    return { erro: 'Tipo inválido. Use: pedido ou mensalidade.', statusCode: 400 };
  }
  if (!METODOS_VALIDOS.includes(metodoPagamento)) {
    return { erro: 'Método inválido. Use: pix ou cartao.', statusCode: 400 };
  }
  if (!referenciaId || typeof referenciaId !== 'string') {
    return { erro: 'referenciaId é obrigatório.', statusCode: 400 };
  }

  const referencia =
    tipo === 'pedido'
      ? pedidosRepo.buscarPorId(referenciaId)
      : mensalidadesRepo.buscarPorId(referenciaId);

  if (!referencia) {
    return { erro: `${tipo} não encontrado.`, statusCode: 404 };
  }
  if (referencia.usuarioId !== usuario.id && usuario.papel !== 'admin') {
    return { erro: 'Você não tem permissão para pagar esta cobrança.', statusCode: 403 };
  }
  if (referencia.status === 'pago') {
    return { erro: 'Esta cobrança já está paga.', statusCode: 409 };
  }

  const valorCentavos = tipo === 'pedido' ? referencia.totalCentavos : referencia.valorCentavos;
  const pixCopiaECola =
    metodoPagamento === 'pix'
      ? `00020126360014br.gov.bcb.pix0114uordstore@uord5204000053039865802BR-${referencia.id}`
      : null;

  const pagamento = pagamentosRepo.criar({
    tipo,
    referenciaId: referencia.id,
    usuarioId: usuario.id,
    valorCentavos,
    metodoPagamento,
    pixCopiaECola,
  });

  return { pagamento, statusCode: 201 };
}

/**
 * Compara a assinatura do webhook em tempo constante.
 */
function validarAssinaturaWebhook(assinaturaRecebida) {
  const segredo = process.env.MP_WEBHOOK_SECRET || 'segredo-teste-local';
  if (!assinaturaRecebida || typeof assinaturaRecebida !== 'string') {
    return false;
  }

  const a = Buffer.from(assinaturaRecebida);
  const b = Buffer.from(segredo);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Processa o webhook do Mercado Pago (simulado na Fase 1):
 * 1. Valida assinatura
 * 2. Garante processamento único (idempotência por eventId)
 * 3. Consulta o pagamento antes de atualizar pedido/mensalidade para "pago"
 */
function processarWebhook({ eventId, pagamentoId, status = 'aprovado', assinatura }) {
  if (!validarAssinaturaWebhook(assinatura)) {
    return { erro: 'Assinatura de webhook inválida.', statusCode: 401 };
  }

  if (!eventId || !pagamentoId) {
    return { erro: 'eventId e pagamentoId são obrigatórios.', statusCode: 400 };
  }

  if (pagamentosRepo.eventoJaProcessado(eventId)) {
    return {
      statusCode: 200,
      resultado: {
        recebido: true,
        duplicado: true,
        mensagem: 'Evento já processado anteriormente.',
      },
    };
  }

  // Simula consulta do pagamento na API antes de confirmar
  const pagamento = pagamentosRepo.buscarPorId(pagamentoId);
  if (!pagamento) {
    return { erro: 'Pagamento não encontrado na consulta.', statusCode: 404 };
  }

  pagamentosRepo.registrarEventoProcessado(eventId);

  if (status !== 'aprovado') {
    pagamentosRepo.atualizarStatus(pagamento.id, status);
    return {
      statusCode: 200,
      resultado: { recebido: true, duplicado: false, status },
    };
  }

  pagamentosRepo.atualizarStatus(pagamento.id, 'aprovado');

  if (pagamento.tipo === 'pedido') {
    pedidosRepo.marcarComoPago(pagamento.referenciaId, pagamento.id);
  } else {
    mensalidadesRepo.marcarComoPago(pagamento.referenciaId, pagamento.id);
  }

  return {
    statusCode: 200,
    resultado: {
      recebido: true,
      duplicado: false,
      pagamentoId: pagamento.id,
      referenciaId: pagamento.referenciaId,
      status: 'pago',
    },
  };
}

module.exports = {
  simularPagamento,
  processarWebhook,
};
