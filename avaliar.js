const CHAVE_DA_AVALIACAO = 'lumina-sancti-avaliacao';
const PAGINA_NA_PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.luminasancti.app';
const MISSOES_ANTES_DE_PEDIR = 2;
const DIAS_ENTRE_PEDIDOS = 7;
const PEDIDOS_NO_MAXIMO = 3;
let vigiaDaAvaliacao = null;

function lerAvaliacao() {
  try { return JSON.parse(localStorage.getItem(CHAVE_DA_AVALIACAO)) || {}; } catch (e) { return {}; }
}

function guardarAvaliacao(dados) {
  try { localStorage.setItem(CHAVE_DA_AVALIACAO, JSON.stringify(dados)); } catch (e) {}
}

function ehPerfilDeCrianca() {
  return typeof modoInfantilAtivo === 'function' && modoInfantilAtivo();
}

function podePedirAvaliacao(dados) {
  if (typeof dentroDoAppDaPlayStore !== 'function' || !dentroDoAppDaPlayStore()) return false;
  if (ehPerfilDeCrianca() || dados.feita) return false;
  if ((dados.pedidos || 0) >= PEDIDOS_NO_MAXIMO || (dados.missoes || 0) < MISSOES_ANTES_DE_PEDIR) return false;
  return Date.now() - (dados.ultimo || 0) > DIAS_ENTRE_PEDIDOS * 86400000;
}

function contarMissaoParaAvaliar() {
  if (ehPerfilDeCrianca()) return;
  const dados = lerAvaliacao();
  dados.missoes = (dados.missoes || 0) + 1;
  guardarAvaliacao(dados);
  if (vigiaDaAvaliacao || !podePedirAvaliacao(dados)) return;
  let viuOFim = false;
  let voltas = 0;
  vigiaDaAvaliacao = setInterval(() => {
    voltas += 1;
    const fim = document.querySelector('.licao-fim');
    if (fim && fim.getClientRects().length) { viuOFim = true; return; }
    if (!viuOFim && voltas < 10) return;
    clearInterval(vigiaDaAvaliacao);
    vigiaDaAvaliacao = null;
    if (podePedirAvaliacao(lerAvaliacao())) mostrarPedidoDeAvaliacao();
  }, 900);
}

function mostrarPedidoDeAvaliacao() {
  if (document.getElementById('avaliar-app')) return;
  const dados = lerAvaliacao();
  dados.pedidos = (dados.pedidos || 0) + 1;
  dados.ultimo = Date.now();
  guardarAvaliacao(dados);
  const texto = (frase) => (typeof tr === 'function' ? tr(frase) : frase);
  const estrela = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>';
  const fundo = document.createElement('div');
  fundo.id = 'avaliar-app';
  fundo.innerHTML = `
    <div class="avaliar-folha" role="dialog" aria-modal="true" aria-labelledby="avaliar-titulo">
      <img class="avaliar-lumi" src="widgets/lumi-feliz.png" alt="">
      <h3 id="avaliar-titulo">${texto('Está gostando do Lumina Sancti?')}</h3>
      <button type="button" class="avaliar-estrelas" data-avaliar="sim" aria-label="${texto('Avaliar na Play Store')}">${estrela.repeat(5)}</button>
      <button type="button" class="avaliar-sim" data-avaliar="sim">${texto('Avaliar na Play Store')}</button>
      <button type="button" class="avaliar-nao" data-avaliar="nao">${texto('Agora não')}</button>
    </div>`;
  const fechar = () => {
    fundo.remove();
    document.removeEventListener('keydown', aoTeclar);
  };
  const aoTeclar = (evento) => { if (evento.key === 'Escape') fechar(); };
  fundo.addEventListener('click', (evento) => {
    const botao = evento.target.closest('[data-avaliar]');
    if (!botao && evento.target !== fundo) return;
    if (botao && botao.dataset.avaliar === 'sim') {
      const agora = lerAvaliacao();
      agora.feita = true;
      guardarAvaliacao(agora);
      window.open(PAGINA_NA_PLAY_STORE, '_blank', 'noopener');
    }
    fechar();
  });
  document.addEventListener('keydown', aoTeclar);
  document.body.appendChild(fundo);
  fundo.querySelector('.avaliar-sim').focus({ preventScroll: true });
}
