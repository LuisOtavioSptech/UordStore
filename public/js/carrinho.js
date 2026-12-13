(function () {
  const { obterCarrinho, salvarCarrinho, formatarMoeda } = window.UordApi;

  function renderizar() {
    const listaEl = document.getElementById('cart-list');
    const subtotalEl = document.getElementById('resumo-subtotal');
    const totalEl = document.getElementById('resumo-total');
    const btnCheckout = document.getElementById('btn-checkout');

    const itens = obterCarrinho();

    if (!itens.length) {
      listaEl.innerHTML = `
        <div class="card">
          <h2 class="title-lg">Seu carrinho está vazio</h2>
          <p class="body-md" style="margin-top: 6px;">Explore a Uord Store para adicionar produtos.</p>
          <a href="/store" class="btn-primary" style="margin-top: 16px;">Ir para a loja</a>
        </div>
      `;
      subtotalEl.textContent = formatarMoeda(0);
      totalEl.textContent = formatarMoeda(0);
      btnCheckout.setAttribute('aria-disabled', 'true');
      btnCheckout.style.pointerEvents = 'none';
      btnCheckout.style.opacity = '0.5';
      return;
    }

    btnCheckout.removeAttribute('aria-disabled');
    btnCheckout.style.pointerEvents = '';
    btnCheckout.style.opacity = '';

    let totalCentavos = 0;
    listaEl.innerHTML = '';

    itens.forEach((item, index) => {
      totalCentavos += item.precoCentavos * item.quantidade;

      const card = document.createElement('article');
      card.className = 'cart-item';
      card.innerHTML = `
        <div>
          <span class="label-sm text-muted">${item.tamanho ? `Tam. ${item.tamanho}` : 'Item'}${item.cor ? ` • ${item.cor}` : ''}</span>
          <h2 class="title-md">${item.nome}</h2>
          <p class="price-current" style="margin: 4px 0 0;">${formatarMoeda(item.precoCentavos)}</p>
        </div>
        <div class="cart-item-controls">
          <div class="qty-box">
            <button type="button" data-dec aria-label="Diminuir quantidade">-</button>
            <span>${item.quantidade}</span>
            <button type="button" data-inc aria-label="Aumentar quantidade">+</button>
          </div>
          <button type="button" data-rem class="btn-secondary" style="height: 38px; padding: 0 12px;">Remover</button>
        </div>
      `;

      card.querySelector('[data-dec]').addEventListener('click', () => {
        if (itens[index].quantidade > 1) {
          itens[index].quantidade -= 1;
        } else {
          itens.splice(index, 1);
        }
        salvarCarrinho(itens);
        renderizar();
      });

      card.querySelector('[data-inc]').addEventListener('click', () => {
        itens[index].quantidade += 1;
        salvarCarrinho(itens);
        renderizar();
      });

      card.querySelector('[data-rem]').addEventListener('click', () => {
        itens.splice(index, 1);
        salvarCarrinho(itens);
        renderizar();
      });

      listaEl.appendChild(card);
    });

    subtotalEl.textContent = formatarMoeda(totalCentavos);
    totalEl.textContent = formatarMoeda(totalCentavos);
  }

  document.addEventListener('DOMContentLoaded', renderizar);
})();
