const CAIXAS_QUE_O_VOLTAR_FECHA = '.search-modal.active, .cenaculo-pesquisa, .sidebar.open, .tema-story, .lumina-guia, .convite-plano, .oracao-leitor, .janela-do-app-fundo, .certificado-janela, .adv-janela, .insignias-modal, .presente-recebido-fundo, .recado-enfeite-fundo, .pergunta-do-site-fundo, .musica-jogos-painel, .retro-fundo, .lumina-historico';
const BOTOES_QUE_FECHAM = '#sair-licao-continuar, [data-fechar], [data-tema="fechar-historia"], .lumina-guia-fechar, .convite-plano-depois, .adv-janela-fechar, .certificado-fechar, .insignias-fechar, .oracao-leitor-fechar, .retro-fechar, .lumina-historico-fechar, .janela-do-app-depois, button[aria-label^="Fechar"], button[aria-label^="Close"], button[aria-label^="Cerrar"], button[id$="-fechar"], button[id^="close-"]';
const TELAS_SEM_VOLTA = ['view-auth', 'view-completar', 'view-perfis', 'view-licao'];

const trilhoDoVoltar = [];
let voltasIgnoradas = 0;

function apareceNaTela(elemento) {
  if (!elemento || !elemento.getClientRects().length) return false;
  const estilo = getComputedStyle(elemento);
  return estilo.visibility !== 'hidden' && estilo.display !== 'none' && Number(estilo.opacity) > 0.05;
}

function fecharOQueEstiverAberto() {
  const abertas = Array.from(document.querySelectorAll(CAIXAS_QUE_O_VOLTAR_FECHA)).filter(apareceNaTela).reverse();
  for (const caixa of abertas) {
    const botao = Array.from(caixa.querySelectorAll(BOTOES_QUE_FECHAM)).find(apareceNaTela);
    if (botao) { botao.click(); return true; }
  }
  const menu = document.getElementById('cenaculos-menu');
  if (menu && !menu.hidden && apareceNaTela(menu)) { alternarMenuDaLista(false); return true; }
  const painel = Array.from(document.querySelectorAll('#cenaculo-painel-emojis, #cenaculo-painel-gifs')).find((p) => !p.hidden && apareceNaTela(p));
  if (painel) { fecharPaineisDoCenaculo(); return true; }
  return abertas.length > 0;
}

function textoDoVoltar() {
  const idioma = typeof idiomaAtual !== 'undefined' ? idiomaAtual : 'pt';
  if (idioma === 'en') return 'Press back again to leave';
  if (idioma === 'es') return 'Toca atrás otra vez para salir';
  return 'Toque em voltar de novo para sair';
}

function avisarQueVaiSair() {
  document.querySelectorAll('.aviso-de-saida').forEach((a) => a.remove());
  const aviso = document.createElement('div');
  aviso.className = 'aviso-de-saida';
  aviso.setAttribute('role', 'status');
  aviso.textContent = textoDoVoltar();
  document.body.appendChild(aviso);
  setTimeout(() => aviso.remove(), 2200);
}

function prepararOVoltar() {
  const estado = history.state;
  if (estado && typeof estado.i === 'number' && estado.i > 0) return;
  const vista = document.body.dataset.vista || 'view-home';
  trilhoDoVoltar.length = 0;
  trilhoDoVoltar[0] = 'saida';
  trilhoDoVoltar[1] = vista;
  history.replaceState({ lumina: 'saida', i: 0 }, '');
  history.pushState({ lumina: vista, i: 1 }, '');
}

function anotarTelaDoVoltar() {
  const vista = document.body.dataset.vista;
  const estado = history.state;
  if (!vista || !estado || !estado.lumina || estado.lumina === vista) return;
  if (estado.i > 1 && trilhoDoVoltar[estado.i - 1] === vista) {
    voltasIgnoradas += 1;
    history.back();
    return;
  }
  const i = estado.i + 1;
  trilhoDoVoltar.length = i;
  trilhoDoVoltar[i] = vista;
  history.pushState({ lumina: vista, i }, '');
}

function voltarParaATela(vista) {
  if (vista === 'view-cenaculos' && typeof abrirCenaculos === 'function') { abrirCenaculos(); return; }
  if (vista === 'view-cenaculo' && typeof cenaculoAberto !== 'undefined' && cenaculoAberto && cenaculoAberto.id) { abrirConversa(cenaculoAberto.id); return; }
  mudarDeView(vista);
}

function aoApertarVoltar(evento) {
  if (voltasIgnoradas > 0) { voltasIgnoradas -= 1; return; }
  const estado = evento.state;
  if (!estado || !estado.lumina) return;
  const ficar = () => { voltasIgnoradas += 1; history.go(1); };
  if (fecharOQueEstiverAberto()) { ficar(); return; }
  const vista = document.body.dataset.vista;
  if (vista === 'view-licao') {
    const sair = document.getElementById('licao-fechar');
    ficar();
    if (sair) setTimeout(() => sair.click(), 80);
    return;
  }
  if (estado.lumina === 'saida') {
    if (vista !== 'view-home') { ficar(); mudarDeView('view-home'); return; }
    avisarQueVaiSair();
    return;
  }
  if (estado.lumina === vista || TELAS_SEM_VOLTA.includes(estado.lumina)) { history.back(); return; }
  voltarParaATela(estado.lumina);
}

const TELAS_COM_SETA = ['view-sobre', 'view-detail', 'view-oracoes', 'view-leitura', 'view-suporte', 'view-dormir', 'view-exame', 'view-novenas', 'view-pedidos', 'view-intencoes', 'view-advento', 'view-cursos', 'view-terco', 'view-padroeiro'];

function desenharSetaDeVolta() {
  let seta = document.getElementById('seta-de-volta');
  if (!seta) {
    seta = document.createElement('button');
    seta.type = 'button';
    seta.id = 'seta-de-volta';
    seta.setAttribute('aria-label', 'Voltar');
    seta.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>';
    seta.addEventListener('click', () => {
      if (history.state && history.state.i > 1) history.back();
      else mudarDeView('view-home');
    });
    document.body.appendChild(seta);
  }
  const vista = document.body.dataset.vista;
  const tela = vista ? document.getElementById(vista) : null;
  const temOutra = !!tela && Array.from(tela.querySelectorAll('.btn-back')).some((b) => { const r = b.getBoundingClientRect(); return r.height > 0 && r.top < 200 && r.bottom > 0; });
  seta.hidden = !TELAS_COM_SETA.includes(vista) || temOutra;
}

(() => {
  if (typeof MutationObserver === 'function') new MutationObserver(() => { desenharSetaDeVolta(); setTimeout(desenharSetaDeVolta, 600); }).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
  document.addEventListener('click', () => setTimeout(desenharSetaDeVolta, 500));
})();

(() => {
  if (!window.history || !history.pushState || typeof MutationObserver !== 'function') return;
  window.addEventListener('popstate', aoApertarVoltar);
  document.addEventListener('pointerdown', prepararOVoltar, true);
  document.addEventListener('keydown', prepararOVoltar, true);
  new MutationObserver(anotarTelaDoVoltar).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
})();
