(function () {
  const { fetchApi, formatarMoeda, adicionarAoCarrinho } = window.UordApi;

  let produtoAtual = null;
  let tamanhoSelecionado = null;

  function imagemProduto(produto) {
    if (produto.categoria === 'suplementos') return '/img/produto1.jpg';
    if (produto.categoria === 'vestuario') return '/img/camisa-preta.jpg';
    return '/img/produto2.jpg';
  }

  async function carregarProduto() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
      document.getElementById('prod-nome').textContent = 'Produto não especificado';
      return;
    }

    try {
      const dados = await fetchApi(`/api/produtos/${encodeURIComponent(id)}`);
      const p = dados.produto;
      produtoAtual = p;

      document.title = `${p.nome} — Uord Store`;
      document.getElementById('prod-img').src = imagemProduto(p);
      document.getElementById('prod-img').alt = p.nome;
      document.getElementById('prod-cat').textContent = p.cor ? `${p.categoria} • ${p.cor}` : p.categoria;
      document.getElementById('prod-nome').textContent = p.nome;
      document.getElementById('prod-preco').textContent = formatarMoeda(p.precoCentavos);
      document.getElementById('prod-desc').textContent = p.descricao || '';

      if (p.precoOriginalCentavos) {
        const antigo = document.getElementById('prod-preco-antigo');
        antigo.textContent = formatarMoeda(p.precoOriginalCentavos);
        antigo.hidden = false;
      }

      if (Array.isArray(p.tamanhos) && p.tamanhos.length > 0) {
        const wrapper = document.getElementById('sizes-wrapper');
        const group = document.getElementById('sizes-group');
        wrapper.hidden = false;
        tamanhoSelecionado = p.tamanhos[0];

        group.innerHTML = '';
        p.tamanhos.forEach((tam, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `size-btn${idx === 0 ? ' active' : ''}`;
          btn.textContent = tam;
          btn.addEventListener('click', () => {
            group.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            tamanhoSelecionado = tam;
          });
          group.appendChild(btn);
        });
      }
    } catch {
      document.getElementById('prod-nome').textContent = 'Produto não encontrado';
      document.getElementById('btn-add-cart').disabled = true;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    carregarProduto();

    document.getElementById('btn-add-cart').addEventListener('click', () => {
      if (!produtoAtual) return;
      adicionarAoCarrinho(produtoAtual, tamanhoSelecionado);
      const feedback = document.getElementById('cart-feedback');
      feedback.textContent = `${produtoAtual.nome} adicionado ao carrinho!`;
      feedback.hidden = false;
    });
  });
})();
