(function () {
  const { fetchApi, formatarMoeda, adicionarAoCarrinho } = window.UordApi;

  let categoriaAtual = '';
  let buscaAtual = '';

  function imagemProduto(produto) {
    if (produto.categoria === 'suplementos') return '/img/produto1.jpg';
    if (produto.categoria === 'vestuario') return '/img/camisa-preta.jpg';
    return '/img/produto2.jpg';
  }

  async function carregarProdutos() {
    const grid = document.getElementById('products-grid');
    const params = new URLSearchParams();
    if (categoriaAtual) params.set('categoria', categoriaAtual);
    if (buscaAtual) params.set('busca', buscaAtual);

    const qs = params.toString() ? `?${params.toString()}` : '';
    try {
      const dados = await fetchApi(`/api/produtos${qs}`);
      if (!dados.produtos.length) {
        grid.innerHTML = '<p class="body-md">Nenhum produto encontrado para este filtro.</p>';
        return;
      }

      grid.innerHTML = '';
      dados.produtos.forEach((p) => {
        const card = document.createElement('article');
        card.className = 'card-product';
        card.innerHTML = `
          <a href="/produto?id=${encodeURIComponent(p.id)}" class="card-product-img">
            <img src="${imagemProduto(p)}" alt="${p.nome}">
          </a>
          <div class="card-product-body">
            <span class="label-sm text-muted">${p.categoria}${p.cor ? ` • ${p.cor}` : ''}</span>
            <h2 class="title-md"><a href="/produto?id=${encodeURIComponent(p.id)}">${p.nome}</a></h2>
            <div class="price-row">
              <span class="price-current">${formatarMoeda(p.precoCentavos)}</span>
              ${p.precoOriginalCentavos ? `<span class="price-old">${formatarMoeda(p.precoOriginalCentavos)}</span>` : ''}
            </div>
          </div>
          <div class="card-product-footer">
            <button type="button" class="btn-primary btn-full">
              <span class="material-symbols-outlined" aria-hidden="true">add_shopping_cart</span>
              <span>Adicionar</span>
            </button>
          </div>
        `;
        const btn = card.querySelector('button');
        btn.addEventListener('click', () => {
          adicionarAoCarrinho(p, p.tamanhos[0] || null);
          btn.querySelector('span:last-child').textContent = 'Adicionado!';
          setTimeout(() => {
            btn.querySelector('span:last-child').textContent = 'Adicionar';
          }, 900);
        });
        grid.appendChild(card);
      });
    } catch {
      grid.innerHTML = '<p class="body-md">Erro ao carregar produtos.</p>';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        categoriaAtual = chip.getAttribute('data-cat') || '';
        carregarProdutos();
      });
    });

    const buscaInput = document.getElementById('busca-input');
    if (buscaInput) {
      buscaInput.addEventListener('input', (e) => {
        buscaAtual = e.target.value.trim();
        carregarProdutos();
      });
    }

    carregarProdutos();
  });
})();
