(function () {
  const { fetchApi, formatarMoeda, obterAuth, adicionarAoCarrinho, abrirModalLogin } =
    window.UordApi;

  let proximoJogoId = null;
  let usuarioConfirmado = false;

  function imagemProduto(produto) {
    if (produto.categoria === 'suplementos') return '/img/produto1.jpg';
    if (produto.categoria === 'vestuario') return '/img/camisa-preta.jpg';
    return '/img/produto2.jpg';
  }

  async function carregarProximoJogo() {
    const metaEl = document.getElementById('jogo-meta');
    const tituloEl = document.getElementById('jogo-titulo');
    const confEl = document.getElementById('jogo-confirmados');
    const btnEl = document.getElementById('btn-presenca');

    try {
      const dados = await fetchApi('/api/jogos/proximo');
      const { jogo, totalConfirmados, lista } = dados;
      proximoJogoId = jogo.id;

      metaEl.textContent = `${jogo.data} • ${jogo.horario}`;
      tituloEl.textContent = `Sábado na ${jogo.local}`;
      confEl.textContent = `${totalConfirmados} confirmado(s) na lista`;

      const auth = obterAuth();
      usuarioConfirmado = Boolean(
        auth && lista.some((p) => p.usuarioId === auth.usuario.id)
      );

      if (usuarioConfirmado) {
        btnEl.textContent = 'Cancelar presença';
        btnEl.className = 'btn-secondary';
      } else {
        btnEl.textContent = 'Confirmar presença';
        btnEl.className = 'btn-primary';
      }
    } catch (err) {
      metaEl.textContent = 'Sem jogo aberto no momento';
      btnEl.disabled = true;
    }
  }

  async function alternarPresenca() {
    const feedback = document.getElementById('presenca-feedback');
    if (!obterAuth()) {
      abrirModalLogin();
      return;
    }
    if (!proximoJogoId) return;

    try {
      if (usuarioConfirmado) {
        await fetchApi(`/api/jogos/${proximoJogoId}/presenca`, { method: 'DELETE' });
        feedback.textContent = 'Presença cancelada com sucesso.';
      } else {
        await fetchApi(`/api/jogos/${proximoJogoId}/presenca`, { method: 'POST' });
        feedback.textContent = 'Nome confirmado na lista do próximo sábado!';
      }
      feedback.hidden = false;
      await carregarProximoJogo();
    } catch (err) {
      feedback.textContent = err.message;
      feedback.hidden = false;
    }
  }

  async function carregarRanking() {
    const tbody = document.getElementById('ranking-body');
    try {
      const dados = await fetchApi('/api/ranking');
      const top5 = dados.ranking.slice(0, 5);
      tbody.innerHTML = top5
        .map(
          (j) => `
          <tr>
            <td class="mono ${j.posicao === 1 ? 'text-accent' : 'text-muted'}">
              ${j.posicao === 1 ? '★ ' : ''}${String(j.posicao).padStart(2, '0')}
            </td>
            <td class="title-md">${j.nome}</td>
            <td class="text-right mono text-muted">${j.jogos}</td>
            <td class="text-right mono text-muted">${j.gols}</td>
            <td class="text-right mono text-muted">${j.assistencias}</td>
            <td class="text-right mono text-primary">${j.pontos}</td>
          </tr>`
        )
        .join('');
    } catch {
      tbody.innerHTML = '<tr><td colspan="6" class="body-md">Erro ao carregar ranking.</td></tr>';
    }
  }

  async function carregarDestaques() {
    const grid = document.getElementById('store-destaques');
    try {
      const dados = await fetchApi('/api/produtos');
      const destaques = dados.produtos.slice(0, 4);
      grid.innerHTML = '';

      destaques.forEach((p) => {
        const card = document.createElement('article');
        card.className = 'card-product';
        card.innerHTML = `
          <a href="/produto?id=${encodeURIComponent(p.id)}" class="card-product-img">
            <img src="${imagemProduto(p)}" alt="${p.nome}">
          </a>
          <div class="card-product-body">
            <span class="label-sm text-muted">${p.categoria}</span>
            <h3 class="title-md"><a href="/produto?id=${encodeURIComponent(p.id)}">${p.nome}</a></h3>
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
        card.querySelector('button').addEventListener('click', () => {
          adicionarAoCarrinho(p, p.tamanhos[0] || null);
        });
        grid.appendChild(card);
      });
    } catch {
      grid.innerHTML = '<p class="body-md">Erro ao carregar produtos.</p>';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    carregarProximoJogo();
    carregarRanking();
    carregarDestaques();

    const btnPresenca = document.getElementById('btn-presenca');
    if (btnPresenca) btnPresenca.addEventListener('click', alternarPresenca);

    window.addEventListener('uord:auth-changed', carregarProximoJogo);
  });
})();
