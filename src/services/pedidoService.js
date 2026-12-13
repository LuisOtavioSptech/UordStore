const produtosRepo = require('../repositories/produtosRepo');
const pedidosRepo = require('../repositories/pedidosRepo');

const METODOS_VALIDOS = ['pix', 'cartao'];

/**
 * Cria um pedido recalculando todos os preços e o total no servidor.
 * Frete é sempre 0 (entrega sem frete) e não há controle de estoque.
 */
function criarPedido({ usuario, itens, metodoPagamento = 'pix', enderecoEntrega }) {
  if (!Array.isArray(itens) || itens.length === 0) {
    return { erro: 'O carrinho está vazio. Envie ao menos um item.', statusCode: 400 };
  }

  if (!METODOS_VALIDOS.includes(metodoPagamento)) {
    return { erro: 'Método de pagamento inválido. Use: pix ou cartao.', statusCode: 400 };
  }

  const itensCalculados = [];
  let subtotalCentavos = 0;

  for (const item of itens) {
    if (!item || typeof item.produtoId !== 'string') {
      return { erro: 'Cada item precisa informar produtoId.', statusCode: 400 };
    }
    if (!Number.isInteger(item.quantidade) || item.quantidade <= 0) {
      return { erro: 'Quantidade deve ser um número inteiro maior que zero.', statusCode: 400 };
    }

    const produto = produtosRepo.buscarPorId(item.produtoId);
    if (!produto) {
      return { erro: `Produto não encontrado: ${item.produtoId}`, statusCode: 404 };
    }

    const precoUnitarioCentavos = produto.precoCentavos;
    const subtotalItemCentavos = precoUnitarioCentavos * item.quantidade;
    subtotalCentavos += subtotalItemCentavos;

    itensCalculados.push({
      produtoId: produto.id,
      nome: produto.nome,
      tamanho: item.tamanho || null,
      cor: item.cor || produto.cor || null,
      quantidade: item.quantidade,
      precoUnitarioCentavos,
      subtotalCentavos: subtotalItemCentavos,
    });
  }

  const freteCentavos = 0;
  const totalCentavos = subtotalCentavos + freteCentavos;

  const pedido = pedidosRepo.criar({
    usuarioId: usuario.id,
    usuarioNome: usuario.nome,
    itens: itensCalculados,
    subtotalCentavos,
    freteCentavos,
    totalCentavos,
    metodoPagamento,
    enderecoEntrega,
  });

  return { pedido, statusCode: 201 };
}

module.exports = {
  criarPedido,
};
