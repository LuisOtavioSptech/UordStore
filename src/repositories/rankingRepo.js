const { rankingInicial } = require('../data/seed');

const ranking = rankingInicial.map((r) => ({ ...r }));

const ORDENACOES = {
  pontos: (a, b) => b.pontos - a.pontos || b.gols - a.gols || b.assistencias - a.assistencias,
  gols: (a, b) => b.gols - a.gols || b.pontos - a.pontos,
  assistencias: (a, b) => b.assistencias - a.assistencias || b.pontos - a.pontos,
  jogos: (a, b) => b.jogos - a.jogos || b.pontos - a.pontos,
};

/**
 * Lista o ranking ordenado e com filtro opcional por nome.
 */
function listar({ busca, ordenarPor = 'pontos' } = {}) {
  const comparador = ORDENACOES[ordenarPor] || ORDENACOES.pontos;
  const termo = busca ? busca.toLowerCase() : '';

  return ranking
    .filter((item) => !termo || item.nome.toLowerCase().includes(termo))
    .slice()
    .sort(comparador)
    .map((item, idx) => ({
      posicao: idx + 1,
      ...item,
    }));
}

/**
 * Soma estatísticas de um jogador após um jogo (ou cria o registro se ainda não existir).
 */
function registrarEstatisticas({ usuarioId, nome, jogos = 1, gols = 0, assistencias = 0, pontos }) {
  const pontosSomados = pontos !== undefined ? pontos : gols + assistencias;
  let jogador = ranking.find((r) => r.usuarioId === usuarioId);

  if (!jogador) {
    jogador = {
      usuarioId,
      nome: nome || usuarioId,
      jogos: 0,
      gols: 0,
      assistencias: 0,
      pontos: 0,
    };
    ranking.push(jogador);
  }

  jogador.jogos += jogos;
  jogador.gols += gols;
  jogador.assistencias += assistencias;
  jogador.pontos += pontosSomados;
  return jogador;
}

module.exports = {
  listar,
  registrarEstatisticas,
};
