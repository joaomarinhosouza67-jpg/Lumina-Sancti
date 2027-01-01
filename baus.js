const FRASCOS_DE_AZEITE = {
  fe_dobro: { nome: 'Fé em dobro', tempo: '15 min', cor: '#f6c445', escura: '#a8650f', simbolo: 'dobro' },
  santidade: { nome: 'Santidade cheia', cor: '#9fe0ff', escura: '#2f7fb8', simbolo: 'aureola' },
  protecao: { nome: 'Protetor da ofensiva', tempo: '1 dia', cor: '#ff9a4d', escura: '#b8401a', simbolo: 'chama' },
};
const CORES_DOS_BAUS = {
  madeira: { luz: '#ffd08a' },
  prata: { luz: '#e4ecff' },
  ouro: { luz: '#ffe28a' },
  safira: { luz: '#bfe0ff' },
  ametista: { luz: '#ecd2ff' },
};
const DESAFIOS_DO_DIA = {
  missoes1: { texto: 'Faça 1 missão', icone: 'trilha', ir: 'trilhas' },
  missoes2: { texto: 'Faça 2 missões', icone: 'trilha', ir: 'trilhas' },
  fe20: { texto: 'Ganhe 20 de Fé', icone: 'estrela', ir: 'trilhas' },
  fe40: { texto: 'Ganhe 40 de Fé', icone: 'estrela', ir: 'trilhas' },
  perfeita: { texto: 'Faça uma missão sem errar', icone: 'medalha', ir: 'trilhas' },
  terco: { texto: 'Reze o terço', icone: 'terco', ir: 'terco' },
  quiz: { texto: 'Jogue o Quiz dos Santos', icone: 'lampada', ir: 'quiz' },
  oracao: { texto: 'Reze uma oração', icone: 'cruz', ir: 'oracoes' },
  jogo: { texto: 'Jogue um joguinho', icone: 'estrela', ir: 'jogos' },
};

let contadorDosDesenhosDeBau = 0;
let caixasDoDia = { desafios: null, mochila: null };
const desafiosJaAvisados = new Set();
let reloginhoDoFrasco = null;

function trDoBau(texto, valores) {
  return typeof tr === 'function' ? tr(texto, valores) : String(texto).replace(/\{(\w+)\}/g, (_, k) => (valores && valores[k] !== undefined ? valores[k] : ''));
}

function iconeDoBau(nome) {
  return typeof icone === 'function' ? icone(nome) : '';
}

function perfilDosBaus() {
  if (typeof contaLogada === 'function' && !contaLogada()) return null;
  const membro = typeof obterMembroAtivo === 'function' ? obterMembroAtivo() : null;
  return membro && membro.id && typeof supabaseCliente !== 'undefined' && supabaseCliente ? membro : null;
}

function svgDoFrasco(tipo, tamanho) {
  const f = FRASCOS_DE_AZEITE[tipo] || FRASCOS_DE_AZEITE.fe_dobro;
  const id = `frasco-${tipo}-${(contadorDosDesenhosDeBau += 1)}`;
  const simbolos = {
    dobro: '<text x="32" y="58" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#5a3203" opacity=".75">2×</text>',
    aureola: '<ellipse cx="32" cy="52" rx="8" ry="3" fill="none" stroke="#ffffff" stroke-width="2" opacity=".85"/><path d="M32 54 v8 M28 58 h8" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".85"/>',
    chama: '<path d="M32 46 c4 5 7 8 6 12 c-1 4 -4 6 -6 6 c-3 0 -6 -2 -6 -6 c0 -3 2 -5 3 -7 c1 2 2 3 3 3 c0 -3 -1 -5 0 -8z" fill="#fff4d6" opacity=".9"/>',
  };
  return `<svg class="frasco-svg" viewBox="0 0 64 80" width="${tamanho || 48}" height="${Math.round((tamanho || 48) * 1.25)}" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe8"/><stop offset=".3" stop-color="${f.cor}"/><stop offset="1" stop-color="${f.escura}"/></linearGradient>
      <radialGradient id="${id}-v" cx=".32" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".08"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}-b"><stop offset="0" stop-color="${f.cor}" stop-opacity=".55"/><stop offset="1" stop-color="${f.cor}" stop-opacity="0"/></radialGradient>
    </defs>
    <circle cx="32" cy="50" r="30" fill="url(#${id}-b)"/>
    <ellipse cx="32" cy="76" rx="17" ry="3.2" fill="#000" opacity=".28"/>
    <path d="M25 6 h14 l-1.5 9 h-11z" fill="#9b6a35"/><path d="M25 6 h14" stroke="#c99a5e" stroke-width="2" stroke-linecap="round"/>
    <path d="M26.5 15 h11 v8 c11 4.5 17 13.5 17 25 a22.5 22.5 0 0 1 -45 0 c0 -11.5 6 -20.5 17 -25z" fill="rgba(210,230,255,.16)"/>
    <path d="M11.2 44 c6 2.6 12.4 -1.8 20.8 .4 c8 2.1 14 -1.6 20.8 -.6 c.5 1.3 .7 2.9 .7 4.2 a21.5 21.5 0 0 1 -43 0 c0 -1.4 .2 -2.7 .7 -4z" fill="url(#${id}-l)"/>
    ${simbolos[f.simbolo] || ''}
    <path d="M26.5 15 h11 v8 c11 4.5 17 13.5 17 25 a22.5 22.5 0 0 1 -45 0 c0 -11.5 6 -20.5 17 -25z" fill="url(#${id}-v)" stroke="rgba(255,255,255,.6)" stroke-width="1.4"/>
    <path d="M17 37 q-4 8 -1 17" stroke="#ffffff" stroke-opacity=".65" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function svgDoBau(tipo, tamanho, parte) {
  const nome = CORES_DOS_BAUS[tipo] ? tipo : 'madeira';
  const luz = CORES_DOS_BAUS[nome].luz;
  const id = `bau-${nome}-${(contadorDosDesenhosDeBau += 1)}`;
  const arte = (recorte) => `<image href="./baus/${nome}.webp" x="0" y="1" width="160" height="146" preserveAspectRatio="none" clip-path="url(#${id}-${recorte})"/>`;
  const tem = (qual) => !parte || parte === qual;
  return `<svg class="bau-svg bau-${tipo}" viewBox="0 0 160 150" width="${tamanho || 64}" height="${Math.round((tamanho || 64) * 0.94)}" aria-hidden="true">
    <defs>
      <clipPath id="${id}-cima"><path d="M0 0 H160 V66 L40 78 L0 56 Z"/></clipPath>
      <clipPath id="${id}-baixo"><path d="M0 55.5 L40 77.5 L160 65.5 V150 H0 Z"/></clipPath>
      <radialGradient id="${id}-f" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#fffbe6"/><stop offset=".3" stop-color="${luz}"/><stop offset="1" stop-color="${luz}" stop-opacity="0"/></radialGradient>
    </defs>
    ${tem('corpo') ? '<ellipse cx="80" cy="142" rx="66" ry="6" fill="#000" opacity=".28"/>' : ''}
    ${parte === 'dentro' ? `<g class="bau-dentro"><path d="M3 55 L40 77 L158 65 L122 46 Z" fill="#2a1404" stroke="#120801" stroke-width="2" stroke-linejoin="round"/><path class="bau-brilho" d="M3 55 L40 77 L158 65 L122 46 Z" fill="url(#${id}-f)"/></g>` : ''}
    ${tem('corpo') ? `<g class="bau-corpo">${arte('baixo')}</g>` : ''}
    ${tem('tampa') ? `<g class="bau-tampa">${arte('cima')}</g>` : ''}
  </svg>`;
}

function bauEm3d(tipo, largura) {
  const e = largura / 160;
  const moedas = Array.from({ length: 12 }, (_, i) => {
    const lado = i % 2 ? 1 : -1;
    const x = lado * (18 + (i * 13) % 70);
    const y = -(70 + (i * 17) % 60);
    return `<i style="--x:${x}px;--y:${y}px;--t:${(0.9 + (i % 4) * 0.12).toFixed(2)}s;--d:${(0.05 * i).toFixed(2)}s"></i>`;
  }).join('');
  return `<div class="bau-3d bau-${tipo}" style="--l:${largura}px;--e:${e}">
    <div class="bau-3d-boca">${svgDoBau(tipo, largura, 'dentro')}</div>
    <div class="bau-3d-luz"></div>
    <div class="bau-3d-corpo">${svgDoBau(tipo, largura, 'corpo')}</div>
    <div class="bau-3d-tampa">${svgDoBau(tipo, largura, 'tampa')}</div>
    <div class="bau-moedas">${moedas}</div>
  </div>`;
}

const POSICOES_DOS_BAUS_DA_TRILHA = [2, 6];
let bausDaTrilha = {};
let bausDaTrilhaDoPerfil = null;
let trilhasParaOsBaus = null;

function chaveDoBauDaLicao(licao) {
  return licao.chaveDoBau || licao.slug;
}

function desenharBausEsperando(trilhas, estado) {
  if (trilhas) trilhasParaOsBaus = { trilhas, estado };
  const lugar = document.getElementById('trilhas-baus');
  if (!lugar) return;
  const perfil = perfilDosBaus();
  const lista = [];
  if (perfil && bausDaTrilhaDoPerfil === perfil.id && trilhasParaOsBaus) {
    const feitas = (trilhasParaOsBaus.estado && trilhasParaOsBaus.estado.licoes) || {};
    trilhasParaOsBaus.trilhas.forEach((trilha) => {
      POSICOES_DOS_BAUS_DA_TRILHA.forEach((indice) => {
        if (!trilha || !Array.isArray(trilha.licoes) || trilha.licoes.length <= indice + 1) return;
        const licao = trilha.licoes[indice];
        const info = bausDaTrilha[chaveDoBauDaLicao(licao)];
        if (info && info.aberto) return;
        if (!trilha.licoes.slice(0, indice + 1).every((l) => !!feitas[l.slug])) return;
        lista.push({ trilha, licao, tipo: (info && info.tipo) || (indice === 2 ? 'madeira' : 'prata') });
      });
    });
  }
  lugar.hidden = !lista.length;
  if (!lista.length) { lugar.innerHTML = ''; return; }
  lugar.innerHTML = `
    <div class="baus-esperando-topo">
      <strong>${trDoBau(lista.length === 1 ? '1 baú esperando por você' : '{n} baús esperando por você', { n: lista.length })}</strong>
      <small>${trDoBau('Das missões que você já fez')}</small>
    </div>
    <div class="baus-esperando-lista">${lista.map((item) => `
      <button type="button" class="bau-espera" data-bau-licao="${escaparDoBau(chaveDoBauDaLicao(item.licao))}" data-bau-tipo="${item.tipo}">
        ${svgDoBau(item.tipo, 66)}
        <strong>${escaparDoBau(item.trilha.santo || item.trilha.titulo)}</strong>
        <span>${trDoBau('Abrir')}</span>
      </button>`).join('')}
    </div>`;
  lugar.querySelectorAll('.bau-espera').forEach((botao) => botao.addEventListener('click', () => tocarNoBauDaTrilha(botao)));
}

function htmlDoNoDeBau(trilha, indice, estado) {
  if (!POSICOES_DOS_BAUS_DA_TRILHA.includes(indice) || !trilha || !Array.isArray(trilha.licoes) || trilha.licoes.length <= indice + 1) return '';
  const licao = trilha.licoes[indice];
  const feitas = estado && estado.licoes ? estado.licoes : {};
  const pronto = trilha.licoes.slice(0, indice + 1).every((l) => !!feitas[l.slug]);
  const info = bausDaTrilha[chaveDoBauDaLicao(licao)];
  const situacao = info && info.aberto ? 'aberto' : (pronto ? 'pronto' : 'bloqueado');
  const tipo = (info && info.tipo) || (indice === 2 ? 'madeira' : 'prata');
  const selo = situacao === 'aberto' ? iconeDoBau('check') : (situacao === 'bloqueado' ? iconeDoBau('cadeado') : '');
  return `
        <div class="no-wrapper desloc-0 no-wrapper-bau">
          <button type="button" class="no-bau ${situacao}" data-bau-licao="${escaparDoBau(chaveDoBauDaLicao(licao))}" data-bau-tipo="${tipo}" aria-label="${escaparDoBau(nomeDoBau(tipo))}">
            <span class="no-bau-figura">${svgDoBau(tipo, 78)}</span>
            ${selo ? `<span class="no-bau-selo">${selo}</span>` : ''}
          </button>
        </div>`;
}

function marcarNosDeBau() {
  desenharBausEsperando();
  document.querySelectorAll('.no-bau[data-bau-licao]').forEach((botao) => {
    const info = bausDaTrilha[botao.dataset.bauLicao];
    if (!info || !info.aberto || botao.classList.contains('aberto')) return;
    botao.classList.remove('pronto', 'bloqueado');
    botao.classList.add('aberto');
    const antigo = botao.querySelector('.no-bau-selo');
    if (antigo) antigo.remove();
    botao.insertAdjacentHTML('beforeend', `<span class="no-bau-selo">${iconeDoBau('check')}</span>`);
  });
}

async function carregarBausDaTrilha() {
  const perfil = perfilDosBaus();
  if (!perfil) {
    bausDaTrilha = {};
    bausDaTrilhaDoPerfil = null;
    return;
  }
  if (bausDaTrilhaDoPerfil === perfil.id) {
    marcarNosDeBau();
    return;
  }
  try {
    const lista = await chamarDosBaus('trilha_baus');
    bausDaTrilha = {};
    (Array.isArray(lista) ? lista : []).forEach((b) => { bausDaTrilha[b.licao] = b; });
    bausDaTrilhaDoPerfil = perfil.id;
    marcarNosDeBau();
  } catch (e) {
    return;
  }
}

async function tocarNoBauDaTrilha(botao) {
  if (!botao || botao.classList.contains('aberto') || botao.disabled) return;
  if (botao.classList.contains('bloqueado')) {
    botao.classList.remove('balanca');
    void botao.offsetWidth;
    botao.classList.add('balanca');
    return;
  }
  if (!perfilDosBaus()) {
    if (typeof irParaLogin === 'function') irParaLogin();
    return;
  }
  botao.disabled = true;
  const licao = botao.dataset.bauLicao;
  try {
    const dados = await chamarDosBaus('trilha_bau_pegar', { _licao: licao });
    if (dados && dados.bau_id) {
      bausDaTrilha[licao] = { licao, bau_id: dados.bau_id, tipo: dados.tipo, aberto: true };
      marcarNosDeBau();
      if (!dados.aberto) abrirBau(Number(dados.bau_id), dados.tipo);
    }
  } catch (e) {
    if (typeof mostrarAvisoTrilhas === 'function') mostrarAvisoTrilhas(trDoBau('Não deu para abrir agora. Tente de novo.'));
  } finally {
    botao.disabled = false;
  }
}

function nomeDoBau(tipo) {
  return trDoBau({ ametista: 'Baú de ametista', safira: 'Baú de safira', ouro: 'Baú de ouro', prata: 'Baú de prata', madeira: 'Baú de madeira' }[tipo] || 'Baú');
}

async function chamarDosBaus(funcao, parametros) {
  const perfil = perfilDosBaus();
  if (!perfil) return null;
  const { data, error } = await supabaseCliente.rpc(funcao, Object.assign({ _pid: perfil.id }, parametros || {}));
  if (error) throw error;
  return data;
}

function desenharCaixaDeDesafios() {
  const lugar = document.getElementById('desafios-cartao');
  const dados = caixasDoDia.desafios;
  if (!lugar) return;
  if (!dados || !Array.isArray(dados.itens)) { lugar.hidden = true; return; }
  const feitos = dados.itens.filter((i) => i.feito).length;
  const bauFechado = dados.bau_id && caixasDoDia.mochila && (caixasDoDia.mochila.baus || []).some((b) => b.id === dados.bau_id);
  lugar.hidden = false;
  lugar.innerHTML = `
    <div class="desafios-topo">
      <strong>${trDoBau('Desafios do dia')}</strong>
      <span class="desafios-conta">${feitos}/${dados.itens.length}</span>
    </div>
    <ul class="desafios-lista">
      ${dados.itens.map((item) => {
        const info = TIPOS_DE_DESAFIO[item.tipo] || DESAFIOS_DO_DIA[item.id] || { icone: 'estrela', ir: 'trilhas' };
        const parte = Math.min(100, Math.round((Number(item.progresso) / Math.max(1, Number(item.meta))) * 100));
        return `<li><button type="button" class="desafio${item.feito ? ' feito' : ''}" data-ir="${info.ir}">
          <span class="desafio-icone">${iconeDoBau(item.feito ? 'check' : info.icone)}</span>
          <span class="desafio-textos"><strong>${escaparDoBau(textoDoDesafio(item))}</strong><span class="desafio-barra"><i style="width:${parte}%"></i></span></span>
          <span class="desafio-numero">${Math.min(item.progresso, item.meta)}/${item.meta}</span>
          <span class="desafio-fe">${iconeDoBau('estrela')}+${Number(item.fe) || 10}</span>
        </button></li>`;
      }).join('')}
    </ul>
    <div class="desafios-premio${dados.completo ? ' pronto' : ''}">
      <span class="desafios-premio-bau">${svgDoBau(dados.bau_tipo || 'madeira', 52)}</span>
      ${dados.completo && bauFechado
        ? `<button type="button" class="desafios-abrir" data-abrir-bau="${dados.bau_id}" data-tipo="${dados.bau_tipo}">${trDoBau('Abrir baú')}</button>`
        : (dados.completo ? `<span class="desafios-premio-texto">${trDoBau('Baú aberto')}</span>` : `<span class="desafios-premio-conta">${feitos}/${dados.itens.length}</span>`)}
    </div>`;
  lugar.querySelectorAll('[data-ir]').forEach((botao) => botao.addEventListener('click', () => irParaDesafio(botao.dataset.ir)));
  lugar.querySelectorAll('[data-abrir-bau]').forEach((botao) => botao.addEventListener('click', () => abrirBau(Number(botao.dataset.abrirBau), botao.dataset.tipo)));
}

const TIPOS_DE_DESAFIO = {
  missoes: { icone: 'trilha', ir: 'trilhas' },
  fe: { icone: 'estrela', ir: 'trilhas' },
  perfeitas: { icone: 'medalha', ir: 'trilhas' },
  terco: { icone: 'terco', ir: 'terco' },
  quiz: { icone: 'lampada', ir: 'quiz' },
  oracao: { icone: 'cruz', ir: 'oracoes' },
  jogo: { icone: 'estrela', ir: 'jogos' },
};

function textoDoDesafio(item) {
  const n = Number(item.meta) || 1;
  const textos = {
    missoes: n === 1 ? ['Faça 1 missão'] : ['Faça {n} missões', { n }],
    fe: ['Ganhe {n} de Fé', { n }],
    perfeitas: n === 1 ? ['Faça uma missão sem errar'] : ['Faça {n} missões sem errar', { n }],
    terco: n === 1 ? ['Reze o terço'] : ['Reze o terço {n} vezes', { n }],
    quiz: n === 1 ? ['Jogue o Quiz dos Santos'] : ['Jogue o Quiz dos Santos {n} vezes', { n }],
    oracao: n === 1 ? ['Reze uma oração'] : ['Reze {n} orações', { n }],
    jogo: n === 1 ? ['Jogue um joguinho'] : ['Jogue {n} joguinhos', { n }],
  };
  const t = textos[item.tipo];
  if (t) return trDoBau(t[0], t[1]);
  const antigo = DESAFIOS_DO_DIA[item.id];
  return antigo ? trDoBau(antigo.texto) : String(item.id || '');
}

function irParaDesafio(destino) {
  if (destino === 'terco') { if (typeof mudarDeView === 'function') mudarDeView('view-terco'); return; }
  if (destino === 'quiz') { if (typeof abrirQuizDaLumina === 'function') abrirQuizDaLumina(); return; }
  if (destino === 'oracoes') { if (typeof mudarDeView === 'function') mudarDeView('view-oracoes'); return; }
  if (destino === 'jogos') { if (typeof abrirJogos === 'function') abrirJogos(); return; }
  const continuar = document.querySelector('#trilhas-continuar button, #trilhas-continuar [role="button"]');
  if (continuar) continuar.click();
}

function minutosQueFaltam(ate) {
  const falta = new Date(ate).getTime() - Date.now();
  return falta > 0 ? Math.ceil(falta / 60000) : 0;
}

const PRECOS_DAS_GEMAS = { santidade: 40, fe_dobro: 80, protecao: 150 };

function svgDaGema(tamanho) {
  return `<svg class="gema" viewBox="0 0 48 48" width="${tamanho}" height="${tamanho}" aria-hidden="true"><path d="M13 7h22l9 12-20 23L4 19z" fill="#2fa8f0"/><path d="M13 7h22l-5 12H18z" fill="#9adcff"/><path d="M13 7l5 12H4z" fill="#58c2fb"/><path d="M35 7l-5 12h14z" fill="#1e8fd8"/><path d="M4 19h14l6 23z" fill="#2a9ae0"/><path d="M44 19H30l-6 23z" fill="#1576bd"/><path d="M16 10h8l-3 6h-8z" fill="#fff" opacity=".6"/></svg>`;
}

function gemasDoPerfil() {
  return Number((caixasDoDia.mochila || {}).gemas || 0);
}

function desenharGemas() {
  const painel = document.getElementById('trilhas-stats');
  if (!painel || !document.body.classList.contains('tema-app')) return;
  let botao = painel.querySelector('.stat-gemas');
  if (!perfilDosBaus() || !caixasDoDia.mochila) {
    if (botao) botao.remove();
    return;
  }
  if (!botao) {
    botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'stat stat-gemas';
    botao.addEventListener('click', abrirLojaDeGemas);
    painel.appendChild(botao);
  }
  botao.setAttribute('aria-label', `${trDoBau('Gemas')}: ${gemasDoPerfil()}`);
  botao.innerHTML = `<span class="stat-icone">${svgDaGema(22)}</span><span class="stat-valor">${gemasDoPerfil()}</span>`;
}

function abrirLojaDeGemas() {
  const tem = gemasDoPerfil();
  const frascos = (caixasDoDia.mochila || {}).frascos || {};
  const linhas = Object.keys(PRECOS_DAS_GEMAS).map((tipo) => {
    const quantos = Number(frascos[tipo] || 0);
    const preco = PRECOS_DAS_GEMAS[tipo];
    const cheio = quantos >= (tipo === 'protecao' ? 2 : 20);
    return `<li>${svgDoFrasco(tipo, 40)}<span><strong>${escaparDoBau(trDoBau(FRASCOS_DE_AZEITE[tipo].nome))}</strong><small>×${quantos}</small></span><button type="button" data-trocar="${tipo}"${cheio || tem < preco ? ' disabled' : ''}>${svgDaGema(16)}<b>${preco}</b></button></li>`;
  }).join('');
  const fundo = janelaDoBau(`
    <strong class="bau-titulo">${trDoBau('Loja')}</strong>
    <p class="loja-saldo">${svgDaGema(30)}<b>${tem}</b></p>
    <ul class="loja-linhas">${linhas}</ul>
    <p class="frasco-aviso" id="loja-aviso" aria-live="polite"></p>
    <div class="bau-botoes"><button type="button" class="bau-botao bau-botao-claro" id="loja-fechar">${trDoBau('Fechar')}</button></div>`, 'janela-frasco janela-loja');
  fundo.querySelector('#loja-fechar').addEventListener('click', fecharJanelaDoBau);
  fundo.querySelectorAll('[data-trocar]').forEach((botao) => botao.addEventListener('click', async () => {
    botao.disabled = true;
    try {
      await chamarDosBaus('gemas_trocar', { _tipo: botao.dataset.trocar });
      const mochila = await chamarDosBaus('baus_meus');
      if (mochila) caixasDoDia.mochila = mochila;
      tocarSomDoBau('abrir');
      desenharMochila();
      abrirLojaDeGemas();
    } catch (e) {
      const aviso = fundo.querySelector('#loja-aviso');
      if (aviso) aviso.textContent = trDoBau('Não deu para trocar agora. Tente de novo.');
      botao.disabled = false;
    }
  }));
}

function desenharMochila() {
  desenharGemas();
  const lugar = document.getElementById('mochila-cartao');
  const dados = caixasDoDia.mochila;
  if (!lugar) return;
  if (!dados) { lugar.hidden = true; return; }
  const baus = Array.isArray(dados.baus) ? dados.baus : [];
  const frascos = dados.frascos || {};
  const efeitos = dados.efeitos || {};
  const dobro = efeitos.fe_dobro ? minutosQueFaltam(efeitos.fe_dobro) : 0;
  lugar.hidden = false;
  lugar.innerHTML = `
    ${dobro ? `<p class="mochila-efeito">${svgDoFrasco('fe_dobro', 20)}<span>${trDoBau('Fé em dobro: {n} min', { n: dobro })}</span></p>` : ''}
    <div class="mochila-linha">
      <div class="mochila-baus">
        ${baus.length ? baus.slice(0, 4).map((b) => `<button type="button" class="mochila-bau" data-abrir-bau="${b.id}" data-tipo="${b.tipo}" aria-label="${escaparDoBau(nomeDoBau(b.tipo))}">${svgDoBau(b.tipo, 46)}</button>`).join('')
          : `<span class="mochila-vazio">${svgDoBau('madeira', 40)}</span>`}
        ${baus.length > 4 ? `<span class="mochila-mais">+${baus.length - 4}</span>` : ''}
      </div>
      <div class="mochila-frascos">
        ${Object.keys(FRASCOS_DE_AZEITE).map((tipo) => {
          const qtd = Number(frascos[tipo] || 0);
          return `<button type="button" class="mochila-frasco${qtd ? '' : ' vazio'}" data-frasco="${tipo}" aria-label="${escaparDoBau(trDoBau(FRASCOS_DE_AZEITE[tipo].nome))}">${svgDoFrasco(tipo, 34)}<b>${qtd}</b></button>`;
        }).join('')}
      </div>
    </div>`;
  lugar.querySelectorAll('[data-abrir-bau]').forEach((botao) => botao.addEventListener('click', () => abrirBau(Number(botao.dataset.abrirBau), botao.dataset.tipo)));
  lugar.querySelectorAll('[data-frasco]').forEach((botao) => botao.addEventListener('click', () => mostrarFrasco(botao.dataset.frasco)));
  if (typeof abrirColecaoDeItens === 'function' && !lugar.querySelector('.mochila-itens')) {
    lugar.insertAdjacentHTML('beforeend', `<button type="button" class="mochila-itens">${escaparDoBau(trDoBau('Itens raros'))}</button>`);
    lugar.querySelector('.mochila-itens').addEventListener('click', () => abrirColecaoDeItens('todos'));
  }
  clearTimeout(reloginhoDoFrasco);
  if (dobro) reloginhoDoFrasco = setTimeout(desenharMochila, 30000);
}

function escaparDoBau(texto) {
  return String(texto || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

async function atualizarCaixasDoDia() {
  if (!perfilDosBaus()) {
    caixasDoDia = { desafios: null, mochila: null };
    desenharCaixaDeDesafios();
    desenharMochila();
    return;
  }
  try {
    const [desafios, mochila] = await Promise.all([chamarDosBaus('desafios_hoje'), chamarDosBaus('baus_meus')]);
    caixasDoDia = { desafios, mochila };
    somarFeDosDesafios(desafios);
    if (desafios && desafios.bau_novo) {
      const atualizada = await chamarDosBaus('baus_meus');
      if (atualizada) caixasDoDia.mochila = atualizada;
      avisarDesafiosCompletos(desafios);
    }
  } catch (e) {
    caixasDoDia = { desafios: null, mochila: null };
  }
  desenharCaixaDeDesafios();
  desenharMochila();
}

function somarFeDosDesafios(dados, semAviso) {
  const fe = dados ? Number(dados.fe_ganha) || 0 : 0;
  if (fe <= 0) return;
  const membro = typeof obterMembroAtivo === 'function' ? obterMembroAtivo() : null;
  if (membro && typeof membro.fe === 'number') membro.fe += fe;
  if (typeof estadoEmMemoriaDaConta !== 'undefined' && estadoEmMemoriaDaConta && typeof estadoEmMemoriaDaConta.fe === 'number') estadoEmMemoriaDaConta.fe += fe;
  if (!semAviso && !dados.bau_novo && typeof mostrarAvisoTrilhas === 'function') mostrarAvisoTrilhas(trDoBau('Desafio do dia completo: +{n} de Fé', { n: fe }));
  if (typeof desenharColunaDireita === 'function') desenharColunaDireita();
}

function avisarDesafiosCompletos(dados) {
  const chave = `${dados.dia}:${dados.bau_id}`;
  if (desafiosJaAvisados.has(chave)) return;
  desafiosJaAvisados.add(chave);
  if (typeof mostrarAvisoTrilhas === 'function') mostrarAvisoTrilhas(trDoBau('Desafios do dia completos! Você ganhou um {bau}.', { bau: nomeDoBau(dados.bau_tipo).toLowerCase() }));
}

async function registrarDesafio(tipo) {
  if (!perfilDosBaus()) return;
  try {
    const desafios = await chamarDosBaus('desafio_registrar', { _tipo: tipo });
    if (!desafios) return;
    caixasDoDia.desafios = desafios;
    somarFeDosDesafios(desafios);
    if (desafios.bau_novo) {
      caixasDoDia.mochila = await chamarDosBaus('baus_meus');
      avisarDesafiosCompletos(desafios);
    }
    desenharCaixaDeDesafios();
    desenharMochila();
  } catch (e) {
    return;
  }
}

function janelaDoBau(conteudo, classe) {
  fecharJanelaDoBau();
  const fundo = document.createElement('div');
  fundo.className = `bau-janela ${classe || ''}`;
  fundo.id = 'bau-janela';
  fundo.setAttribute('role', 'dialog');
  fundo.setAttribute('aria-modal', 'true');
  fundo.innerHTML = `<div class="bau-janela-caixa">${conteudo}</div>`;
  document.body.appendChild(fundo);
  requestAnimationFrame(() => fundo.classList.add('aberta'));
  fundo.addEventListener('click', (evento) => { if (evento.target === fundo && fundo.dataset.travada !== 'sim') fecharJanelaDoBau(); });
  return fundo;
}

let redesenharDepoisDoBau = false;

function fecharJanelaDoBau() {
  const atual = document.getElementById('bau-janela');
  if (atual) atual.remove();
  if (!redesenharDepoisDoBau) return;
  redesenharDepoisDoBau = false;
  atualizarCaixasDoDia();
  const trilhas = document.getElementById('view-trilhas');
  if (typeof renderizarTrilhas === 'function' && trilhas && trilhas.classList.contains('active')) renderizarTrilhas();
}

function tocarSomDoBau(tipo) {
  if (typeof somDaLiga !== 'function') return;
  try {
    if (tipo === 'abrir') somDaLiga('encaixe', 0, undefined, 0.6, 1.4);
    else somDaLiga('encaixe', 0, undefined, 0.35, 0.8);
  } catch (e) {
    return;
  }
}

const CORES_DO_ESTOURO = { comum: '206, 214, 226', raro: '78, 163, 255', epico: '181, 123, 255', lendario: '255, 204, 77', secreto: '255, 140, 220' };

function somDoBauNovo(tipo, forca) {
  try {
    const Classe = window.AudioContext || window.webkitAudioContext;
    if (!Classe) return;
    if (typeof contextoDeSomDosJogos !== 'undefined' && contextoDeSomDosJogos) somDoBauNovo.ctx = contextoDeSomDosJogos;
    if (!somDoBauNovo.ctx) somDoBauNovo.ctx = new Classe();
    const ctx = somDoBauNovo.ctx;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const agora = ctx.currentTime + 0.01;
    if (tipo === 'subiu') {
      [0, 4, 7, 12, 16].forEach((passo, i) => {
        const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = 392 * Math.pow(2, (passo + (forca || 1) * 2) / 12);
        const g = ctx.createGain(); const t = agora + i * 0.05;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.14, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.55);
      });
      const v = ctx.createOscillator(); v.type = 'sine';
      v.frequency.setValueAtTime(300, agora); v.frequency.exponentialRampToValueAtTime(1400, agora + 0.35);
      const gv = ctx.createGain(); gv.gain.setValueAtTime(0.0001, agora); gv.gain.exponentialRampToValueAtTime(0.08, agora + 0.05); gv.gain.exponentialRampToValueAtTime(0.0001, agora + 0.4);
      v.connect(gv); gv.connect(ctx.destination); v.start(agora); v.stop(agora + 0.45);
      return;
    }
    if (tipo === 'batida') {
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(90 + forca * 25, agora); o.frequency.exponentialRampToValueAtTime(50, agora + 0.18);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.45, agora); g.gain.exponentialRampToValueAtTime(0.001, agora + 0.22);
      o.connect(g); g.connect(ctx.destination); o.start(agora); o.stop(agora + 0.25);
      const sino = ctx.createOscillator(); sino.type = 'triangle'; sino.frequency.value = 660 * Math.pow(1.26, forca);
      const gs = ctx.createGain(); gs.gain.setValueAtTime(0.0001, agora); gs.gain.exponentialRampToValueAtTime(0.12, agora + 0.01); gs.gain.exponentialRampToValueAtTime(0.0001, agora + 0.35);
      sino.connect(gs); gs.connect(ctx.destination); sino.start(agora); sino.stop(agora + 0.4);
      return;
    }
    const notas = tipo === 'raro' ? [523, 659, 784, 1047, 1319, 1568] : [523, 659, 784, 1047];
    notas.forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
      const g = ctx.createGain(); const t = agora + i * 0.07;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 1);
    });
    const tamanho = Math.floor(ctx.sampleRate * 0.5);
    const buffer = ctx.createBuffer(1, tamanho, ctx.sampleRate);
    const dados = buffer.getChannelData(0);
    for (let i = 0; i < tamanho; i += 1) dados[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / tamanho, 2);
    const ruido = ctx.createBufferSource(); ruido.buffer = buffer;
    const filtro = ctx.createBiquadFilter(); filtro.type = 'highpass'; filtro.frequency.value = 2500;
    const gr = ctx.createGain(); gr.gain.value = 0.12;
    ruido.connect(filtro); filtro.connect(gr); gr.connect(ctx.destination); ruido.start(agora);
  } catch (e) {
  }
}

async function abrirBau(id, tipo, opcoes) {
  if (!id) return;
  const extra = opcoes || {};
  const fundo = janelaDoBau(`
    ${extra.rotulo ? `<span class="bau-rotulo">${escaparDoBau(extra.rotulo)}</span>` : ''}
    <strong class="bau-titulo">${escaparDoBau(extra.titulo || nomeDoBau(tipo))}</strong>
    <div class="bau-palco bau-${escaparDoBau(tipo)}">
      <span class="bau-raios" aria-hidden="true"></span>
      <span class="bau-faiscas" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i style="--a:${Math.round(i * 22.5 + (i % 2) * 9)}deg;--d:${90 + (i % 4) * 22}px;--t:${(0.7 + (i % 3) * 0.18).toFixed(2)}s"></i>`).join('')}</span>
      <span class="bau-onda" aria-hidden="true"></span>
      <span class="bau-moedas" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--a:${Math.round(i * (360 / 22) + (i % 3) * 7)}deg;--d:${110 + (i % 5) * 26}px;--t:${(0.8 + (i % 4) * 0.15).toFixed(2)}s;--g:${(i % 6) * 0.03}s"></i>`).join('')}</span>
      <div class="bau-desenho" role="button" tabindex="0" aria-label="${escaparDoBau(trDoBau('Abrir'))}">${bauEm3d(tipo, 200)}</div>
      <div class="bau-premios" id="bau-premios"></div>
    </div>
    <span class="bau-toques" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
    <span class="bau-clarao" aria-hidden="true"></span>
    <button type="button" class="bau-botao" id="bau-botao" disabled>${trDoBau('Abrindo...')}</button>`, 'abrindo tela-cheia');
  fundo.dataset.travada = 'sim';
  const desenho = fundo.querySelector('.bau-desenho');
  let resultado = null;
  let chegou = false;
  let batidas = 0;
  let abriu = false;
  let ocupado = false;
  let conferidas = 0;
  let tipoNaTela = tipo;
  let relogio = null;
  const TOQUES_DO_BAU = 4;
  const relogios = [];
  let quandoChegar = null;
  const transformar = (novo, depois) => {
    const palco = fundo.querySelector('.bau-palco');
    const titulo = fundo.querySelector('.bau-titulo');
    ocupado = true;
    tipoNaTela = novo;
    const ordem = ['madeira', 'prata', 'ouro', 'safira', 'ametista'].indexOf(novo);
    fundo.style.setProperty('--cor-da-subida', (CORES_DOS_BAUS[novo] || {}).luz || '#ffe28a');
    if (palco) palco.classList.add('subindo');
    somDoBauNovo('subiu', Math.max(1, ordem));
    if (navigator.vibrate) { try { navigator.vibrate([20, 30, 40]); } catch (e) {
    } }
    relogios.push(setTimeout(() => {
      if (!document.body.contains(fundo)) return;
      if (desenho) desenho.innerHTML = bauEm3d(novo, 200);
      if (palco) { ['madeira', 'prata', 'ouro', 'safira', 'ametista'].forEach((t) => palco.classList.remove(`bau-${t}`)); palco.classList.add(`bau-${novo}`); palco.classList.remove('subindo'); palco.classList.add('subiu'); }
      if (titulo) { titulo.textContent = nomeDoBau(novo); titulo.classList.remove('mudou'); void titulo.offsetWidth; titulo.classList.add('mudou'); }
      relogios.push(setTimeout(() => { if (palco) palco.classList.remove('subiu'); ocupado = false; if (depois) depois(); }, 520));
    }, 300));
  };
  const conferirSubidas = () => {
    if (!chegou || ocupado || !resultado) return;
    const subidas = Array.isArray(resultado.subidas) ? resultado.subidas : [];
    while (conferidas < Math.min(batidas, TOQUES_DO_BAU - 1)) {
      const proximo = subidas[conferidas];
      conferidas += 1;
      if (proximo && proximo !== tipoNaTela && CORES_DOS_BAUS[proximo]) { transformar(proximo, conferirSubidas); return; }
    }
    if (batidas >= TOQUES_DO_BAU) abrirDeVez();
  };
  const agendarToque = () => {
    if (relogio) clearTimeout(relogio);
    relogio = setTimeout(() => { if (ocupado) agendarToque(); else bater(); }, batidas === 0 ? 800 : 900);
    relogios.push(relogio);
  };
  const pedido = chamarDosBaus('bau_abrir', { _id: id }).then((r) => r).catch(() => null).then((r) => { resultado = r; chegou = true; if (quandoChegar) quandoChegar(); conferirSubidas(); });
  const bater = () => {
    if (abriu || ocupado || batidas >= TOQUES_DO_BAU || !desenho || !document.body.contains(fundo)) return;
    batidas += 1;
    desenho.classList.remove('bate');
    void desenho.offsetWidth;
    desenho.style.setProperty('--forca', String(Math.min(3, batidas)));
    desenho.classList.add('bate');
    fundo.classList.add(`batida-${Math.min(3, batidas)}`);
    const pontos = fundo.querySelectorAll('.bau-toques i');
    if (pontos[batidas - 1]) pontos[batidas - 1].classList.add('feito');
    somDoBauNovo('batida', Math.min(3, batidas));
    if (navigator.vibrate) { try { navigator.vibrate(18 + batidas * 12); } catch (e) {
    } }
    if (batidas >= TOQUES_DO_BAU) {
      if (relogio) clearTimeout(relogio);
      if (chegou) conferirSubidas(); else quandoChegar = conferirSubidas;
      return;
    }
    conferirSubidas();
    agendarToque();
  };
  if (desenho) {
    desenho.addEventListener('click', bater);
    desenho.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bater(); } });
  }
  agendarToque();
  const abrirDeVez = () => {
    if (abriu) return;
    abriu = true;
    relogios.forEach(clearTimeout);
    if (!document.body.contains(fundo)) return;
    const botao = fundo.querySelector('#bau-botao');
    fundo.dataset.travada = 'nao';
    if (!resultado) {
      fundo.classList.remove('abrindo');
      if (botao) { botao.disabled = false; botao.textContent = trDoBau('Fechar'); botao.addEventListener('click', fecharJanelaDoBau); }
      const premios = fundo.querySelector('#bau-premios');
      if (premios) premios.innerHTML = `<p class="bau-erro">${trDoBau('Não deu para abrir agora. Tente de novo.')}</p>`;
      return;
    }
    const raridadeDoItem = resultado.item && !resultado.item.duplicado ? resultado.item.raridade : '';
    if (CORES_DO_ESTOURO[raridadeDoItem]) fundo.style.setProperty('--cor-do-estouro', CORES_DO_ESTOURO[raridadeDoItem]);
    if (raridadeDoItem) fundo.classList.add(`premio-${raridadeDoItem}`);
    somDoBauNovo(['epico', 'lendario', 'secreto'].includes(raridadeDoItem) ? 'raro' : 'abrir');
    if (navigator.vibrate) { try { navigator.vibrate([30, 40, 60]); } catch (e) {
    } }
    fundo.classList.remove('abrindo');
    fundo.classList.add('aberto');
    const premios = fundo.querySelector('#bau-premios');
    const itens = [`<span class="bau-premio bau-premio-fe" style="--i:0">${typeof estrelaDaFe === 'function' ? estrelaDaFe('fe-grande') : iconeDoBau('estrela')}<b>+${Number(resultado.fe) || 0}</b><small>${trDoBau('de Fé')}</small></span>`]
      .concat(Number(resultado.gemas) ? [`<span class="bau-premio bau-premio-gemas" style="--i:1">${svgDaGema(46)}<b>+${Number(resultado.gemas)}</b><small>${trDoBau('gemas')}</small></span>`] : [])
      .concat(resultado.teste_gratis && typeof PRESENTE_DO_TESTE === 'string' ? [`<span class="bau-premio bau-premio-teste" style="--i:1">${PRESENTE_DO_TESTE}<b>${trDoBau('3 dias')}</b><small>${trDoBau('de teste grátis')}</small></span>`] : [])
      .concat((resultado.frascos || []).map((t, i) => `<span class="bau-premio" style="--i:${i + 2}">${svgDoFrasco(t, 46)}<small>${escaparDoBau(trDoBau((FRASCOS_DE_AZEITE[t] || {}).nome || t))}</small></span>`));
    const itemDoBau = typeof htmlDoItemDoBau === 'function' ? htmlDoItemDoBau(resultado.item, itens.length) : '';
    if (premios) {
      premios.innerHTML = itens.join('') + itemDoBau;
      if (typeof ligarItemDoBau === 'function') ligarItemDoBau(premios, resultado.item);
    }
    if (botao) { botao.disabled = false; botao.textContent = trDoBau('Continuar'); botao.addEventListener('click', fecharJanelaDoBau); botao.focus({ preventScroll: true }); }
    const membro = typeof obterMembroAtivo === 'function' ? obterMembroAtivo() : null;
    if (membro && typeof membro.fe === 'number') membro.fe += Number(resultado.fe) || 0;
    if (typeof estadoEmMemoriaDaConta !== 'undefined' && estadoEmMemoriaDaConta && typeof estadoEmMemoriaDaConta.fe === 'number') estadoEmMemoriaDaConta.fe += Number(resultado.fe) || 0;
    if (caixasDoDia.mochila && resultado.total_gemas !== undefined) caixasDoDia.mochila.gemas = Number(resultado.total_gemas) || 0;
    desenharGemas();
    redesenharDepoisDoBau = true;
    if (resultado.teste_gratis && typeof carregarAssinaturaSemFalhar === 'function') carregarAssinaturaSemFalhar().then(() => aposMudarAssinatura());
  };
  await pedido;
}

function mostrarFrasco(tipo) {
  const f = FRASCOS_DE_AZEITE[tipo];
  if (!f) return;
  const qtd = Number(((caixasDoDia.mochila || {}).frascos || {})[tipo] || 0);
  const passivo = tipo === 'protecao';
  const fundo = janelaDoBau(`
    <div class="frasco-detalhe">${svgDoFrasco(tipo, 96)}<b class="frasco-qtd${qtd ? '' : ' zero'}">×${qtd}</b></div>
    <strong class="bau-titulo">${escaparDoBau(trDoBau(f.nome))}</strong>
    ${f.tempo ? `<span class="frasco-tempo"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v4l3 2M9 2h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>${escaparDoBau(trDoBau(f.tempo))}</span>` : ''}
    <p class="frasco-aviso" id="frasco-aviso" aria-live="polite"></p>
    <div class="bau-botoes">
      ${!passivo && qtd > 0 ? `<button type="button" class="bau-botao" id="frasco-usar">${trDoBau('Usar agora')}</button>` : ''}
      <button type="button" class="bau-botao bau-botao-claro" id="frasco-fechar">${trDoBau('Fechar')}</button>
    </div>`, 'janela-frasco');
  fundo.querySelector('#frasco-fechar').addEventListener('click', fecharJanelaDoBau);
  const usar = fundo.querySelector('#frasco-usar');
  if (usar) usar.addEventListener('click', async () => {
    usar.disabled = true;
    const aviso = fundo.querySelector('#frasco-aviso');
    try {
      const mochila = await chamarDosBaus('frasco_usar', { _tipo: tipo });
      if (mochila) caixasDoDia.mochila = mochila;
      fundo.querySelector('.frasco-detalhe').classList.add('usado');
      tocarSomDoBau('abrir');
      if (tipo === 'santidade') {
        const membro = typeof obterMembroAtivo === 'function' ? obterMembroAtivo() : null;
        if (membro) membro.santidade = 15;
        if (typeof estadoEmMemoriaDaConta !== 'undefined' && estadoEmMemoriaDaConta) estadoEmMemoriaDaConta.santidade = 15;
        if (typeof renderizarTrilhas === 'function') renderizarTrilhas();
      }
      desenharMochila();
      setTimeout(fecharJanelaDoBau, 900);
    } catch (erro) {
      const texto = String((erro && erro.message) || '');
      if (aviso) aviso.textContent = texto.includes('santidade_cheia') ? trDoBau('Sua Santidade já está cheia.') : trDoBau('Não deu para usar agora. Tente de novo.');
      usar.disabled = false;
    }
  });
}

function iniciarBaus() {
  document.addEventListener('keydown', (evento) => {
    const janela = document.getElementById('bau-janela');
    if (evento.key === 'Escape' && janela && janela.dataset.travada !== 'sim') fecharJanelaDoBau();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof rodarComSeguranca === 'function') rodarComSeguranca('baus', iniciarBaus);
  else iniciarBaus();
});

const perfisComPresentesConferidos = {};

function nomeDoPresenteRecebido(p) {
  const n = Number(p.quantidade) || 1;
  if (String(p.tipo).startsWith('bau_')) return `${n} × ${nomeDoBau(p.tipo.replace('bau_', ''))}`;
  if (p.tipo === 'fe') return trDoBau('{n} de Fé', { n });
  const frasco = FRASCOS_DE_AZEITE[p.tipo];
  return `${n} × ${trDoBau(frasco ? frasco.nome : p.tipo)}`;
}

function mostrarPresentesRecebidos(lista) {
  if (!lista.length || document.getElementById('presente-recebido')) return;
  const primeiroBau = lista.find((p) => String(p.tipo).startsWith('bau_'));
  const motivos = [...new Set(lista.map((p) => p.motivo).filter(Boolean))];
  const fundo = document.createElement('div');
  fundo.id = 'presente-recebido';
  fundo.className = 'presente-recebido-fundo';
  fundo.innerHTML = `<div class="presente-recebido" role="dialog" aria-modal="true" aria-labelledby="presente-recebido-titulo">
    <div class="presente-recebido-arte">${primeiroBau ? bauEm3d(primeiroBau.tipo.replace('bau_', ''), 150) : svgDoFrasco(lista[0].tipo === 'fe' ? 'fe_dobro' : lista[0].tipo, 96)}</div>
    <h3 id="presente-recebido-titulo">${escaparDoBau(trDoBau('Você ganhou um presente da equipe!'))}</h3>
    <ul class="presente-recebido-lista">${lista.map((p) => `<li>${escaparDoBau(nomeDoPresenteRecebido(p))}</li>`).join('')}</ul>
    ${motivos.length ? `<p class="presente-recebido-motivo">${motivos.map((m) => `“${escaparDoBau(m)}”`).join('<br>')}</p>` : ''}
    <button type="button" class="bau-botao presente-recebido-abrir">${escaparDoBau(trDoBau(primeiroBau ? 'Abrir agora' : 'Ver na mochila'))}</button>
    <button type="button" class="presente-recebido-depois">${escaparDoBau(trDoBau('Depois'))}</button>
  </div>`;
  document.body.appendChild(fundo);
  requestAnimationFrame(() => fundo.classList.add('aberto'));
  if (typeof somDoBauNovo === 'function') somDoBauNovo('raro');
  const fechar = () => fundo.remove();
  fundo.querySelector('.presente-recebido-depois').addEventListener('click', fechar);
  fundo.querySelector('.presente-recebido-abrir').addEventListener('click', () => {
    fechar();
    if (typeof abrirTrilhas === 'function') abrirTrilhas();
    setTimeout(() => {
      if (typeof atualizarCaixasDoDia === 'function') atualizarCaixasDoDia();
      const mochila = document.getElementById('mochila-cartao');
      if (mochila) mochila.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 900);
  });
}

async function verificarPresentesRecebidos() {
  const perfil = typeof membroAtivo !== 'undefined' ? membroAtivo : null;
  if (!perfil || !perfil.id || typeof supabaseCliente === 'undefined' || !supabaseCliente) return;
  if (typeof contaLogada === 'function' && !contaLogada()) return;
  if (document.body.classList.contains('intro-ativa') || document.getElementById('presente-recebido')) return;
  const ultimo = perfisComPresentesConferidos[perfil.id] || 0;
  if (Date.now() - ultimo < 45000) return;
  perfisComPresentesConferidos[perfil.id] = Date.now();
  try {
    const { data, error } = await supabaseCliente.rpc('meus_presentes_novos', { _pid: perfil.id });
    if (!error && Array.isArray(data) && data.length) {
      mostrarPresentesRecebidos(data);
      if (typeof atualizarCaixasDoDia === 'function') atualizarCaixasDoDia();
    }
  } catch (e) {
  }
}

if (typeof document !== 'undefined' && typeof window !== 'undefined' && document.addEventListener) {
  setInterval(verificarPresentesRecebidos, 3000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { const p = typeof membroAtivo !== 'undefined' && membroAtivo; if (p) perfisComPresentesConferidos[p.id] = 0; verificarPresentesRecebidos(); } });
}
