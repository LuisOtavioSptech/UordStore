(function () {
  const { fetchApi, formatarMoeda, obterAuth, abrirModalLogin } = window.UordApi;

  let jogoId = null;
  let confirmado = false;

  async function carregarJogo() {
    const titulo = document.getElementById('fut-jogo-titulo');
    const meta = document.getElementById('fut-jogo-meta');
    const totalEl = document.getElementById('fut-total-lista');
    const listaEl = document.getElementById('fut-lista-nomes');
    const btn = document.getElementById('btn-fut-presenca');

    try {
      const dados = await fetchApi('/api/jogos/proximo');
      jogoId = dados.jogo.id;
      titulo.textContent = `Sábado na ${dados.jogo.local}`;
      meta.textContent = `${dados.jogo.data} • ${dados.jogo.horario}`;
      totalEl.textContent = `${dados.totalConfirmados} confirmado(s) na lista`;

      const auth = obterAuth();
      confirmado = Boolean(auth && dados.lista.some((p) => p.usuarioId === auth.usuario.id));
      btn.textContent = confirmado ? 'Cancelar presença' : 'Confirmar presença';
      btn.className = confirmado ? 'btn-secondary' : 'btn-primary';

      if (!dados.lista.length) {
        listaEl.innerHTML = '<li class="body-md">Ninguém confirmado ainda.</li>';
      } else {
        listaEl.innerHTML = dados.lista
          .map(
            (p) =>
              `<li class="body-md"><strong style="color: var(--color-on-surface);">${p.nome}</strong> <span class="label-sm text-primary">(${p.tipo})</span></li>`
          )
          .join('');
      }
    } catch {
      titulo.textContent = 'Nenhum sábado aberto';
      btn.disabled = true;
    }
  }

  async function alternarPresenca() {
    const msg = document.getElementById('fut-presenca-msg');
    if (!obterAuth()) {
      abrirModalLogin();
      return;
    }
    if (!jogoId) return;

    try {
      if (confirmado) {
        await fetchApi(`/api/jogos/${jogoId}/presenca`, { method: 'DELETE' });
        msg.textContent = 'Presença cancelada.';
      } else {
        await fetchApi(`/api/jogos/${jogoId}/presenca`, { method: 'POST' });
        msg.textContent = 'Nome confirmado na lista!';
      }
      msg.hidden = false;
      await carregarJogo();
    } catch (err) {
      msg.textContent = err.message;
      msg.hidden = false;
    }
  }

  async function carregarPlanos() {
    const grid = document.getElementById('planos-grid');
    const erroEl = document.getElementById('planos-erro');

    try {
      const dados = await fetchApi('/api/mensalidades/planos');
      grid.innerHTML = '';

      dados.planos.forEach((plano) => {
        const card = document.createElement('article');
        card.className = 'card';
        if (plano.destaque) {
          card.style.borderColor = 'var(--color-outline-accent)';
        }
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.justifyContent = 'space-between';
        card.style.gap = '18px';

        const beneficiosHtml = (plano.beneficios || [])
          .map((b) => `<li class="body-md">✓ ${b}</li>`)
          .join('');

        card.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${plano.destaque ? '<span class="badge-status" style="align-self:flex-start;">Recomendado</span>' : ''}
            <h3 class="font-display headline-lg">${plano.nome}</h3>
            <p class="body-md">${plano.descricao}</p>
            <div style="padding: 12px 0; border-top: 1px solid var(--color-outline-variant); border-bottom: 1px solid var(--color-outline-variant);">
              <span class="mono text-primary" style="font-size: 28px; font-weight: 700;">${formatarMoeda(plano.valorCentavos)}</span>
              <span class="body-md"> / ${plano.recorrencia}</span>
            </div>
            <ul style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;">
              ${beneficiosHtml}
            </ul>
          </div>
          <button type="button" class="${plano.destaque ? 'btn-primary' : 'btn-secondary'} btn-full">
            Escolher ${plano.nome}
          </button>
        `;

        card.querySelector('button').addEventListener('click', async () => {
          erroEl.hidden = true;
          if (!obterAuth()) {
            abrirModalLogin();
            return;
          }
          try {
            const resp = await fetchApi('/api/mensalidades', {
              method: 'POST',
              body: JSON.stringify({ plano: plano.id, metodoPagamento: 'pix' }),
            });
            const m = resp.mensalidade;
            window.location.href = `/pagamento?tipo=mensalidade&referenciaId=${encodeURIComponent(
              m.id
            )}&valor=${m.valorCentavos}`;
          } catch (err) {
            erroEl.textContent = err.message;
            erroEl.hidden = false;
          }
        });

        grid.appendChild(card);
      });
    } catch {
      grid.innerHTML = '<p class="body-md">Erro ao carregar planos.</p>';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    carregarJogo();
    carregarPlanos();

    document.getElementById('btn-fut-presenca').addEventListener('click', alternarPresenca);
    window.addEventListener('uord:auth-changed', carregarJogo);
  });
})();
