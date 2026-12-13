(function () {
  const { fetchApi } = window.UordApi;

  async function carregarPodio() {
    const grid = document.getElementById('podio-grid');
    try {
      const dados = await fetchApi('/api/ranking');
      const top3 = dados.ranking.slice(0, 3);
      grid.innerHTML = top3
        .map((j) => {
          const primeiro = j.posicao === 1;
          return `
            <article class="card" style="${primeiro ? 'border-color: var(--color-accent);' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="mono ${primeiro ? 'text-accent' : 'text-primary'}" style="font-size:20px;font-weight:700;">
                  ${primeiro ? '★ ' : ''}#${j.posicao}
                </span>
                <span class="mono text-primary" style="font-weight:700;">${j.pontos} pts</span>
              </div>
              <h3 class="title-lg" style="margin-top: 10px;">${j.nome}</h3>
              <p class="body-md mono" style="margin-top: 6px;">
                ${j.jogos} jogos • ${j.gols} gols • ${j.assistencias} assist.
              </p>
            </article>
          `;
        })
        .join('');
    } catch {
      grid.innerHTML = '<p class="body-md">Erro ao carregar pódio.</p>';
    }
  }

  async function carregarTabela() {
    const tbody = document.getElementById('ranking-tabela-body');
    const busca = document.getElementById('ranking-busca').value.trim();
    const ordenarPor = document.getElementById('ranking-ordem').value;

    const params = new URLSearchParams();
    if (busca) params.set('busca', busca);
    if (ordenarPor) params.set('ordenarPor', ordenarPor);

    try {
      const dados = await fetchApi(`/api/ranking?${params.toString()}`);
      if (!dados.ranking.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="body-md">Nenhum jogador encontrado.</td></tr>';
        return;
      }

      tbody.innerHTML = dados.ranking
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

  document.addEventListener('DOMContentLoaded', () => {
    carregarPodio();
    carregarTabela();

    document.getElementById('ranking-busca').addEventListener('input', carregarTabela);
    document.getElementById('ranking-ordem').addEventListener('change', carregarTabela);
  });
})();
