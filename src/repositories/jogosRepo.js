const { jogosIniciais } = require('../data/seed');

const jogos = jogosIniciais.map((j) => ({ ...j }));

/**
 * Retorna o próximo jogo aberto (ordenado pela data mais próxima).
 */
function buscarProximo() {
  const abertos = jogos
    .filter((j) => j.status === 'aberto')
    .sort((a, b) => a.data.localeCompare(b.data));
  return abertos[0] || null;
}

/**
 * Busca um jogo pelo ID.
 */
function buscarPorId(id) {
  return jogos.find((j) => j.id === id) || null;
}

/**
 * Cria um novo sábado de jogo em memória.
 */
function criar({ data, horario = '08h às 11h', local = 'Quadra Uord', abreEm = null }) {
  const novo = {
    id: `jogo-${data}`,
    data,
    horario,
    local,
    vagasIlimitadas: true,
    abreEm,
    status: 'aberto',
  };
  jogos.push(novo);
  return novo;
}

module.exports = {
  buscarProximo,
  buscarPorId,
  criar,
};
