const { produtosIniciais } = require('../data/seed');

const produtos = produtosIniciais.map((p) => ({ ...p }));

/**
 * Gera um slug simples para novos produtos criados pelo admin.
 */
function gerarId(nome) {
  const base = nome
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${base}-${Date.now().toString(36)}`;
}

/**
 * Lista produtos ativos com filtros opcionais de categoria, promoção e busca.
 */
function listar({ categoria, promocao, busca } = {}) {
  return produtos.filter((p) => {
    if (!p.ativo) return false;
    if (categoria && p.categoria !== categoria) return false;
    if (promocao === true && !p.promocao) return false;
    if (busca) {
      const termo = busca.toLowerCase();
      const bateNome = p.nome.toLowerCase().includes(termo);
      const bateDesc = (p.descricao || '').toLowerCase().includes(termo);
      if (!bateNome && !bateDesc) return false;
    }
    return true;
  });
}

/**
 * Busca um produto ativo pelo ID.
 */
function buscarPorId(id) {
  return produtos.find((p) => p.id === id && p.ativo) || null;
}

/**
 * Cria um novo produto em memória.
 */
function criar(dados) {
  const novo = {
    id: gerarId(dados.nome),
    nome: dados.nome,
    categoria: dados.categoria,
    promocao: Boolean(dados.promocao),
    precoCentavos: dados.precoCentavos,
    precoOriginalCentavos: dados.precoOriginalCentavos || null,
    descricao: dados.descricao || '',
    tamanhos: Array.isArray(dados.tamanhos) ? dados.tamanhos : [],
    cor: dados.cor || null,
    ativo: true,
  };
  produtos.push(novo);
  return novo;
}

/**
 * Atualiza campos permitidos de um produto existente.
 */
function atualizar(id, dados) {
  const produto = produtos.find((p) => p.id === id);
  if (!produto) return null;

  const campos = [
    'nome',
    'categoria',
    'promocao',
    'precoCentavos',
    'precoOriginalCentavos',
    'descricao',
    'tamanhos',
    'cor',
    'ativo',
  ];

  for (const campo of campos) {
    if (dados[campo] !== undefined) {
      produto[campo] = dados[campo];
    }
  }
  return produto;
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
};
