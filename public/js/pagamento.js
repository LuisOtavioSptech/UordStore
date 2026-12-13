(function () {
  const {
    fetchApi,
    formatarMoeda,
    obterAuth,
    obterCarrinho,
    salvarCarrinho,
    abrirModalLogin,
  } = window.UordApi;

  const params = new URLSearchParams(window.location.search);
  const tipoParam = params.get('tipo');
  const referenciaParam = params.get('referenciaId');
  const valorParam = Number(params.get('valor') || 0);

  function renderizarResumo() {
    const itensEl = document.getElementById('checkout-itens');
    const totalEl = document.getElementById('checkout-total');

    if (tipoParam === 'mensalidade' && referenciaParam) {
      itensEl.innerHTML = `<p class="body-md">Mensalidade Uord Fut (${referenciaParam})</p>`;
      totalEl.textContent = formatarMoeda(valorParam);
      return;
    }

    const itens = obterCarrinho();
    if (!itens.length) {
      itensEl.innerHTML = '<p class="body-md">Nenhum item no carrinho.</p>';
      totalEl.textContent = formatarMoeda(0);
      return;
    }

    let total = 0;
    itensEl.innerHTML = itens
      .map((i) => {
        total += i.precoCentavos * i.quantidade;
        return `<div style="display:flex;justify-content:space-between;gap:8px;">
          <span class="body-md">${i.quantidade}x ${i.nome}</span>
          <span class="mono">${formatarMoeda(i.precoCentavos * i.quantidade)}</span>
        </div>`;
      })
      .join('');
    totalEl.textContent = formatarMoeda(total);
  }

  async function gerarPix() {
    const errEl = document.getElementById('pay-error');
    errEl.hidden = true;

    if (!obterAuth()) {
      abrirModalLogin();
      return;
    }

    try {
      let tipo = 'pedido';
      let referenciaId = referenciaParam;

      if (tipoParam === 'mensalidade' && referenciaParam) {
        tipo = 'mensalidade';
      } else {
        const itens = obterCarrinho();
        if (!itens.length) {
          throw new Error('Seu carrinho está vazio.');
        }
        const pedResp = await fetchApi('/api/pedidos', {
          method: 'POST',
          body: JSON.stringify({
            itens: itens.map((i) => ({
              produtoId: i.produtoId,
              tamanho: i.tamanho,
              cor: i.cor,
              quantidade: i.quantidade,
            })),
            metodoPagamento: 'pix',
          }),
        });
        referenciaId = pedResp.pedido.id;
        salvarCarrinho([]);
      }

      const payResp = await fetchApi('/api/pagamentos/simular', {
        method: 'POST',
        body: JSON.stringify({ tipo, referenciaId, metodoPagamento: 'pix' }),
      });

      document.getElementById('pix-acao').hidden = true;
      document.getElementById('pix-resultado').hidden = false;
      document.getElementById('pix-code').value = payResp.pagamento.pixCopiaECola || '';
      document.getElementById('pay-id').textContent = payResp.pagamento.id;
      document.getElementById('pay-status').textContent = payResp.pagamento.status;
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderizarResumo();

    document.getElementById('btn-gerar-pix').addEventListener('click', gerarPix);

    document.getElementById('btn-copiar-pix').addEventListener('click', async () => {
      const code = document.getElementById('pix-code').value;
      const feedback = document.getElementById('copy-feedback');
      try {
        await navigator.clipboard.writeText(code);
        feedback.textContent = 'Código Pix copiado!';
      } catch {
        feedback.textContent = 'Selecione e copie o código acima.';
      }
      feedback.hidden = false;
    });
  });
})();
