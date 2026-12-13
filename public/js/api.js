(function () {
  const AUTH_KEY = 'uord_auth';
  const CART_KEY = 'uord_cart';

  function formatarMoeda(centavos) {
    const valor = (Number(centavos) || 0) / 100;
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function obterAuth() {
    try {
      return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null');
    } catch {
      return null;
    }
  }

  function salvarAuth(auth) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    atualizarBotaoAuth();
  }

  function sairAuth() {
    localStorage.removeItem(AUTH_KEY);
    atualizarBotaoAuth();
  }

  async function fetchApi(caminho, opcoes = {}) {
    const auth = obterAuth();
    const headers = { ...(opcoes.headers || {}) };
    if (opcoes.body && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }
    if (auth && auth.tokenSimulado) {
      headers.Authorization = `Bearer ${auth.tokenSimulado}`;
    }

    const resp = await fetch(caminho, { ...opcoes, headers });
    const dados = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(dados.erro || 'Erro na requisição.');
    }
    return dados;
  }

  function obterCarrinho() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function salvarCarrinho(itens) {
    localStorage.setItem(CART_KEY, JSON.stringify(itens));
    atualizarBadgeCarrinho();
  }

  function adicionarAoCarrinho(produto, tamanho = null) {
    const itens = obterCarrinho();
    const existente = itens.find(
      (i) => i.produtoId === produto.id && (i.tamanho || null) === (tamanho || null)
    );
    if (existente) {
      existente.quantidade += 1;
    } else {
      itens.push({
        produtoId: produto.id,
        nome: produto.nome,
        precoCentavos: produto.precoCentavos,
        tamanho,
        cor: produto.cor || null,
        quantidade: 1,
      });
    }
    salvarCarrinho(itens);
  }

  function atualizarBadgeCarrinho() {
    const badge = document.getElementById('cart-count');
    if (!badge) return;
    const total = obterCarrinho().reduce((acc, i) => acc + i.quantidade, 0);
    badge.textContent = String(total);
  }

  function atualizarBotaoAuth() {
    const auth = obterAuth();
    const botoes = document.querySelectorAll('[data-auth-btn]');
    botoes.forEach((btn) => {
      btn.textContent = auth ? `${auth.usuario.nome} (Sair)` : 'Entrar';
    });
  }

  function abrirModalLogin() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.hidden = false;
  }

  function fecharModalLogin() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.hidden = true;
  }

  async function fazerLoginSimulado(perfil) {
    const dados = await fetchApi('/api/auth/login-simulado', {
      method: 'POST',
      body: JSON.stringify({ perfil }),
    });
    salvarAuth(dados);
    fecharModalLogin();
    window.dispatchEvent(new CustomEvent('uord:auth-changed', { detail: dados }));
  }

  function inicializarShell() {
    atualizarBadgeCarrinho();
    atualizarBotaoAuth();

    const btnMenu = document.getElementById('btn-menu-mobile');
    const mobileNav = document.getElementById('mobile-nav');
    if (btnMenu && mobileNav) {
      btnMenu.addEventListener('click', () => {
        const aberto = !mobileNav.hidden;
        mobileNav.hidden = aberto;
        btnMenu.setAttribute('aria-expanded', String(!aberto));
      });
    }

    document.querySelectorAll('[data-auth-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (obterAuth()) {
          sairAuth();
          window.dispatchEvent(new CustomEvent('uord:auth-changed', { detail: null }));
        } else {
          abrirModalLogin();
        }
      });
    });

    const btnFechar = document.getElementById('auth-modal-close');
    if (btnFechar) btnFechar.addEventListener('click', fecharModalLogin);

    document.querySelectorAll('[data-login-perfil]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fazerLoginSimulado(btn.getAttribute('data-login-perfil'));
      });
    });

    const btnCarrinho = document.getElementById('btn-carrinho');
    if (btnCarrinho) {
      btnCarrinho.addEventListener('click', () => {
        window.location.href = '/carrinho';
      });
    }
  }

  document.addEventListener('DOMContentLoaded', inicializarShell);

  window.UordApi = {
    formatarMoeda,
    obterAuth,
    fetchApi,
    obterCarrinho,
    salvarCarrinho,
    adicionarAoCarrinho,
    abrirModalLogin,
  };
})();
