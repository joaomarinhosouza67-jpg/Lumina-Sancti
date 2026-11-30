const TEMPOS_LITURGICOS = {
  advento:        { cor: 'roxo',     nome: { pt: 'Advento', en: 'Advent', es: 'Adviento' } },
  gaudete:        { cor: 'rosa',     nome: { pt: 'Domingo Gaudete (3º do Advento)', en: 'Gaudete Sunday (3rd of Advent)', es: 'Domingo Gaudete (3º de Adviento)' } },
  natal:          { cor: 'branco',   nome: { pt: 'Tempo do Natal', en: 'Christmas Season', es: 'Tiempo de Navidad' } },
  comum:          { cor: 'verde',    nome: { pt: 'Tempo Comum', en: 'Ordinary Time', es: 'Tiempo Ordinario' } },
  quaresma:       { cor: 'roxo',     nome: { pt: 'Quaresma', en: 'Lent', es: 'Cuaresma' } },
  laetare:        { cor: 'rosa',     nome: { pt: 'Domingo Laetare (4º da Quaresma)', en: 'Laetare Sunday (4th of Lent)', es: 'Domingo Laetare (4º de Cuaresma)' } },
  ramos:          { cor: 'vermelho', nome: { pt: 'Domingo de Ramos', en: 'Palm Sunday', es: 'Domingo de Ramos' } },
  'semana-santa': { cor: 'roxo',     nome: { pt: 'Semana Santa', en: 'Holy Week', es: 'Semana Santa' } },
  'quinta-santa': { cor: 'branco',   nome: { pt: 'Quinta-feira Santa', en: 'Holy Thursday', es: 'Jueves Santo' } },
  'sexta-santa':  { cor: 'vermelho', nome: { pt: 'Sexta-feira da Paixão', en: 'Good Friday', es: 'Viernes Santo' } },
  'sabado-santo': { cor: 'roxo',     nome: { pt: 'Sábado Santo', en: 'Holy Saturday', es: 'Sábado Santo' } },
  pascoa:         { cor: 'branco',   nome: { pt: 'Tempo Pascal', en: 'Easter Season', es: 'Tiempo Pascual' } },
  pentecostes:    { cor: 'vermelho', nome: { pt: 'Pentecostes', en: 'Pentecost', es: 'Pentecostés' } },
};

const NOMES_DAS_CORES = {
  roxo:     { pt: 'roxo', en: 'purple', es: 'morado' },
  rosa:     { pt: 'rosa', en: 'rose', es: 'rosa' },
  branco:   { pt: 'branco', en: 'white', es: 'blanco' },
  verde:    { pt: 'verde', en: 'green', es: 'verde' },
  vermelho: { pt: 'vermelho', en: 'red', es: 'rojo' },
};

function numeroDoDia(ano, mes, dia) {
  return Math.round(Date.UTC(ano, mes, dia) / 86400000);
}

function diaDaSemana(numero) {
  return new Date(numero * 86400000).getUTCDay();
}

function domingoDePascoa(ano) {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return numeroDoDia(ano, mes - 1, dia);
}

function domingoAPartirDe(numero) {
  return numero + ((7 - diaDaSemana(numero)) % 7);
}

function inicioDoAdvento(ano) {
  return domingoAPartirDe(numeroDoDia(ano, 10, 27));
}

function batismoDoSenhor(ano) {
  const epifania = domingoAPartirDe(numeroDoDia(ano, 0, 2));
  const diaDaEpifania = epifania - numeroDoDia(ano, 0, 0);
  return diaDaEpifania >= 7 ? epifania + 1 : epifania + 7;
}

function tempoLiturgicoDoDia(data) {
  const quando = data || new Date();
  const ano = quando.getFullYear();
  const hoje = numeroDoDia(ano, quando.getMonth(), quando.getDate());

  const pascoa = domingoDePascoa(ano);
  const cinzas = pascoa - 46;
  const ramos = pascoa - 7;
  const pentecostes = pascoa + 49;
  const advento = inicioDoAdvento(ano);
  const natal = numeroDoDia(ano, 11, 25);

  let chave = 'comum';
  if (hoje <= batismoDoSenhor(ano) || hoje >= natal) chave = 'natal';
  else if (hoje >= advento) chave = hoje === advento + 14 ? 'gaudete' : 'advento';
  else if (hoje >= cinzas && hoje < ramos) chave = hoje === pascoa - 21 ? 'laetare' : 'quaresma';
  else if (hoje === ramos) chave = 'ramos';
  else if (hoje === pascoa - 3) chave = 'quinta-santa';
  else if (hoje === pascoa - 2) chave = 'sexta-santa';
  else if (hoje === pascoa - 1) chave = 'sabado-santo';
  else if (hoje > ramos && hoje < pascoa) chave = 'semana-santa';
  else if (hoje >= pascoa && hoje < pentecostes) chave = 'pascoa';
  else if (hoje === pentecostes) chave = 'pentecostes';

  return Object.assign({ chave }, TEMPOS_LITURGICOS[chave]);
}

function tempoLiturgicoAtual() {
  let parametros = null;
  try { parametros = new URLSearchParams(window.location.search); } catch (e) {  }
  if (parametros) {
    const pedido = (parametros.get('tempo') || '').toLowerCase();
    if (TEMPOS_LITURGICOS[pedido]) return Object.assign({ chave: pedido }, TEMPOS_LITURGICOS[pedido]);
    const data = /^(\d{4})-(\d{2})-(\d{2})$/.exec(parametros.get('data') || '');
    if (data) return tempoLiturgicoDoDia(new Date(Number(data[1]), Number(data[2]) - 1, Number(data[3])));
  }
  return tempoLiturgicoDoDia(new Date());
}

const PAGINAS_QUE_HERDAM = ['view-detail'];
const PAGINAS_LITURGICAS = [];
const PAGINAS_COM_SELO = ['view-trilhas', 'view-terco', 'view-ia', 'view-oracoes', 'view-padroeiro', 'view-leitura'];

let temaDoSite = 'dourado';

function estamosNoAdvento() {
  try { const t = tempoLiturgicoAtual(); return !!t && t.nome && t.nome.pt === 'Advento'; } catch (e) { return false; }
}

function temaDoAdventoLigado() {
  if (typeof window !== 'undefined' && window.temaAdventoDaEquipe === false) return false;
  let ligado = false;
  try { ligado = localStorage.getItem('lumina-sancti-tema-advento') === '1'; } catch (e) { ligado = false; }
  return ligado && estamosNoAdvento();
}

function temaParaPagina(idDaPagina) {
  if (temaDoAdventoLigado()) {
    if (idDaPagina === 'view-home' && !document.body.classList.contains('catalogo-interno')) return 'dourado';
    return 'liturgico';
  }
  if (PAGINAS_QUE_HERDAM.includes(idDaPagina)) return temaDoSite;
  if (idDaPagina === 'view-home') {
    return document.body.classList.contains('catalogo-interno') ? temaDoSite : 'dourado';
  }
  return PAGINAS_LITURGICAS.includes(idDaPagina) ? 'liturgico' : 'dourado';
}

function idiomaDoTempoLiturgico() {
  return (typeof idiomaAtual !== 'undefined' && ['pt', 'en', 'es'].includes(idiomaAtual)) ? idiomaAtual : 'pt';
}

function atualizarSelosLiturgicos() {
  const tempo = tempoLiturgicoAtual();
  const idioma = idiomaDoTempoLiturgico();
  const rotulo = { pt: 'Tempo litúrgico', en: 'Liturgical season', es: 'Tiempo litúrgico' }[idioma];
  const nome = tempo.nome[idioma];
  const cor = NOMES_DAS_CORES[tempo.cor][idioma];
  document.querySelectorAll('.selo-liturgico').forEach((selo) => {
    selo.dataset.cor = tempo.cor;
    selo.innerHTML = `<i aria-hidden="true"></i><span>${nome} · ${cor}</span>`;
    selo.setAttribute('title', `${rotulo}: ${nome}`);
    selo.setAttribute('aria-label', `${rotulo}: ${nome}, ${cor}`);
  });
}

function colocarSelosLiturgicos() {
  PAGINAS_COM_SELO.forEach((id) => {
    const pagina = document.getElementById(id);
    if (!pagina || pagina.querySelector('.selo-liturgico')) return;
    const selo = document.createElement('p');
    selo.className = 'selo-liturgico';
    const voltar = pagina.querySelector('.btn-back');
    if (voltar) voltar.insertAdjacentElement('afterend', selo);
    else (pagina.firstElementChild || pagina).prepend(selo);
  });
  atualizarSelosLiturgicos();
}

function aplicarTema(tema) {
  temaDoSite = tema === 'liturgico' ? 'liturgico' : 'dourado';
  const corpo = document.body;
  if (temaDoSite === 'liturgico') {
    const tempo = tempoLiturgicoAtual();
    corpo.dataset.tema = 'liturgico';
    corpo.dataset.corLiturgica = tempo.cor;
  } else {
    delete corpo.dataset.tema;
    delete corpo.dataset.corLiturgica;
  }
}

function aplicarTemaDaPagina(idDaPagina) {
  aplicarTema(temaParaPagina(idDaPagina));
}

document.addEventListener('DOMContentLoaded', () => {
  try {
    colocarSelosLiturgicos();
  } catch (erro) {
    console.error('Lumina Sancti — falha ao iniciar o tempo litúrgico:', erro);
  }
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { tempoLiturgicoDoDia, domingoDePascoa, inicioDoAdvento, batismoDoSenhor, numeroDoDia, TEMPOS_LITURGICOS };
}

const LINKS_DAS_LEITURAS = {
  pt: { url: 'https://www.cnbb.org.br/liturgia-diaria/', fonte: 'Liturgia Diária da CNBB' },
  en: { url: 'https://www.vaticannews.va/en/word-of-the-day.html', fonte: 'Vatican News' },
  es: { url: 'https://www.vaticannews.va/es/evangelio-de-hoy.html', fonte: 'Vatican News' },
};

function escaparDaLeitura(texto) {
  return String(texto == null ? '' : texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function desenharLeituraDoDia() {
  const lugar = document.getElementById('leitura-conteudo');
  if (!lugar) return;
  const tempo = tempoLiturgicoAtual();
  const idioma = idiomaDoTempoLiturgico();
  const local = typeof localDoIdioma === 'function' ? localDoIdioma() : 'pt-BR';
  const dataCrua = new Date().toLocaleDateString(local, { weekday: 'long', day: 'numeric', month: 'long' });
  const data = dataCrua.charAt(0).toUpperCase() + dataCrua.slice(1);
  const santo = typeof getSantoDeHoje === 'function' ? getSantoDeHoje() : null;
  const nomeDoSanto = santo ? ((typeof textoDoSanto === 'function' ? textoDoSanto(santo).nome : santo.nome) || '') : '';
  const link = LINKS_DAS_LEITURAS[idioma] || LINKS_DAS_LEITURAS.pt;
  const traduzir = (texto, valores) => (typeof tr === 'function' ? tr(texto, valores) : texto);
  lugar.innerHTML = `
    <article class="leitura-cartao" data-cor="${escaparDaLeitura(tempo.cor)}">
      <span class="leitura-dia">${escaparDaLeitura(data)}</span>
      <strong class="leitura-tempo">${escaparDaLeitura(tempo.nome[idioma])}</strong>
      <span class="leitura-cor"><i aria-hidden="true"></i>${escaparDaLeitura(traduzir('Cor litúrgica: {cor}', { cor: NOMES_DAS_CORES[tempo.cor][idioma] }))}</span>
      ${santo ? `<button type="button" class="leitura-santo" data-santo="${escaparDaLeitura(santo.id)}">${escaparDaLeitura(traduzir('Hoje a Igreja celebra {nome}', { nome: nomeDoSanto }))}</button>` : ''}
      <a class="licao-botao leitura-ler" href="${link.url}" target="_blank" rel="noopener noreferrer">${escaparDaLeitura(traduzir('Ler as leituras de hoje'))}</a>
      <small class="leitura-fonte">${escaparDaLeitura(link.fonte)}</small>
    </article>`;
  const botao = lugar.querySelector('.leitura-santo');
  if (botao && typeof showDetail === 'function') botao.addEventListener('click', () => showDetail(santo.id));
}

document.addEventListener('DOMContentLoaded', () => {
  const desenhar = () => { try { desenharLeituraDoDia(); } catch (e) { } };
  desenhar();
  document.addEventListener('lumina-idioma', desenhar);
  const menu = document.getElementById('nav-leitura');
  if (menu) menu.addEventListener('click', desenhar);
});
