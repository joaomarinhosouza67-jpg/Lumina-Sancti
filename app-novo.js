const TEXTOS_DO_APP_NOVO = {
  pt: { procure: 'Procure santos, orações, trilhas e festas', aTerco: 'Terço', aTercoSub: 'Rezar com guia', aLeitura: 'Leitura do dia', aLeituraSub: 'Evangelho de hoje', aCursos: 'Cursos', aCursosSub: 'Aprenda a fé', aNovenas: 'Novenas', aNovenasSub: 'Nove dias de oração', aDormir: 'Histórias para dormir', aDormirSub: 'Um santo antes de dormir', aLuminaSub: 'Tire suas dúvidas sobre a fé', trocar: 'Trocar de perfil', adicionar: 'Adicionar', verPerfil: 'Ver perfil', entrar: 'Entrar', entrarSub: 'Entre ou crie sua conta', hoje: 'Hoje', rezar: 'Para rezar e aprender', todos: 'Todos os santos', recentes: 'Pesquisas recentes:', recomendados: 'Recomendados', santos: 'Santos', oracoes: 'Orações', trilhas: 'Trilhas', padroeiros: 'Padroeiros', doutores: 'Doutores da Igreja', jovens: 'Santos jovens', festas: 'Festas do mês', maisProcurados: 'Mais procurados', ajuda: 'Em que posso te ajudar hoje?', musica: 'Música', salvos: 'Salvos', santo: 'Santo', oracao: 'Oração', trilha: 'Trilha', falar: 'Pesquisar falando', semFestas: 'Nenhuma festa neste mês.' },
  en: { procure: 'Search saints, prayers, trails and feasts', aTerco: 'Rosary', aTercoSub: 'Pray with a guide', aLeitura: 'Daily reading', aLeituraSub: 'Today’s Gospel', aCursos: 'Courses', aCursosSub: 'Learn the faith', aNovenas: 'Novenas', aNovenasSub: 'Nine days of prayer', aDormir: 'Bedtime stories', aDormirSub: 'A saint before sleep', aLuminaSub: 'Ask about the faith', trocar: 'Switch profile', adicionar: 'Add', verPerfil: 'View profile', entrar: 'Sign in', entrarSub: 'Sign in or create your account', hoje: 'Today', rezar: 'Pray and learn', todos: 'All saints', recentes: 'Recent searches:', recomendados: 'Recommended', santos: 'Saints', oracoes: 'Prayers', trilhas: 'Trails', padroeiros: 'Patrons', doutores: 'Doctors of the Church', jovens: 'Young saints', festas: 'Feasts this month', maisProcurados: 'Most searched', ajuda: 'How can I help you today?', musica: 'Music', salvos: 'Saved', santo: 'Saint', oracao: 'Prayer', trilha: 'Trail', falar: 'Search by voice', semFestas: 'No feasts this month.' },
  es: { procure: 'Busca santos, oraciones, senderos y fiestas', aTerco: 'Rosario', aTercoSub: 'Rezar con guía', aLeitura: 'Lectura del día', aLeituraSub: 'Evangelio de hoy', aCursos: 'Cursos', aCursosSub: 'Aprende la fe', aNovenas: 'Novenas', aNovenasSub: 'Nueve días de oración', aDormir: 'Historias para dormir', aDormirSub: 'Un santo antes de dormir', aLuminaSub: 'Resuelve tus dudas de fe', trocar: 'Cambiar de perfil', adicionar: 'Añadir', verPerfil: 'Ver perfil', entrar: 'Entrar', entrarSub: 'Entra o crea tu cuenta', hoje: 'Hoy', rezar: 'Para rezar y aprender', todos: 'Todos los santos', recentes: 'Búsquedas recientes:', recomendados: 'Recomendados', santos: 'Santos', oracoes: 'Oraciones', trilhas: 'Senderos', padroeiros: 'Patronos', doutores: 'Doctores de la Iglesia', jovens: 'Santos jóvenes', festas: 'Fiestas del mes', maisProcurados: 'Más buscados', ajuda: '¿En qué puedo ayudarte hoy?', musica: 'Música', salvos: 'Guardados', santo: 'Santo', oracao: 'Oración', trilha: 'Sendero', falar: 'Buscar por voz', semFestas: 'No hay fiestas este mes.' },
};

const ICONES_DO_APP_NOVO = {
  musica: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  salvos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  salvoCheio: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  estrela: '<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="#f3d27a" d="M50 0 C52 35 65 48 100 50 C65 52 52 65 50 100 C48 65 35 52 0 50 C35 48 48 35 50 0 Z"/></svg>',
  mais: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  seta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  microfone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  relogio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  livro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M2 5h7a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H2zM22 5h-7a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H22z"/></svg>',
  trilha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M9 6h6a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6"/></svg>',
};

const ESTRELA_DA_MARCA = '<svg class="nav-marca-estrela" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="marca-nova-ouro" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#fffbe8"/><stop offset=".3" stop-color="#f8e19a"/><stop offset=".72" stop-color="#dcae45"/><stop offset="1" stop-color="#9a6a1c"/></radialGradient><radialGradient id="marca-nova-brilho"><stop offset="0" stop-color="#fffef5"/><stop offset=".45" stop-color="#ffe9a8" stop-opacity=".5"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="34" fill="url(#marca-nova-brilho)" opacity=".5"/><g transform="rotate(45 50 50)" opacity=".65"><path d="M50 15 C52 38 62 48 85 50 C62 52 52 62 50 85 C48 62 38 52 15 50 C38 48 48 38 50 15 Z" fill="url(#marca-nova-ouro)"/></g><path d="M50 0 C52 35 65 48 100 50 C65 52 52 65 50 100 C48 65 35 52 0 50 C35 48 48 35 50 0 Z" fill="url(#marca-nova-ouro)"/><path d="M50 50 L50 0 C52 35 65 48 100 50 Z M50 50 L50 100 C48 65 35 52 0 50 Z" fill="#6e4710" opacity=".26"/><circle cx="50" cy="50" r="5" fill="#fffef5"/></svg>';

function textoDoAppNovo(chave) {
  const idioma = typeof idiomaAtual !== 'undefined' && TEXTOS_DO_APP_NOVO[idiomaAtual] ? idiomaAtual : 'pt';
  return TEXTOS_DO_APP_NOVO[idioma][chave] || TEXTOS_DO_APP_NOVO.pt[chave] || chave;
}

function escaparDoAppNovo(texto) {
  return String(texto == null ? '' : texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function avatarEstrela(classe) {
  return `<span class="avatar-estrela${classe ? ` ${classe}` : ''}">${ICONES_DO_APP_NOVO.estrela}</span>`;
}

function avatarDoMembro(membro, classe) {
  const foto = membro && membro.fotoUrl ? String(membro.fotoUrl) : '';
  if (!foto) return avatarEstrela(classe);
  return `<span class="avatar-estrela tem-foto${classe ? ` ${classe}` : ''}"><img src="${escaparDoAppNovo(foto)}" alt="" loading="lazy" decoding="async"></span>`;
}

function membroDoMenu() {
  const logada = typeof contaLogada === 'function' ? contaLogada() : false;
  return logada && typeof membroAtivo !== 'undefined' && membroAtivo ? membroAtivo : null;
}

function atualizarBotaoDaConta() {
  const conta = document.getElementById('conta-btn');
  if (!conta) return;
  const membro = membroDoMenu();
  const chave = membro ? `${membro.id}|${membro.fotoUrl || ''}` : 'sem';
  if (conta.dataset.avatarDe === chave && conta.querySelector('.avatar-estrela')) return;
  conta.dataset.avatarDe = chave;
  conta.innerHTML = avatarDoMembro(membro);
}

function pinturaDoAppNovo(id, grande) {
  if (grande && document.body && document.body.classList.contains('economia-de-dados')) grande = false;
  if (typeof PINTURAS_GUARDADAS !== 'undefined' && PINTURAS_GUARDADAS.has(id)) return grande ? `santos/grande/${id}.webp` : `santos/${id}.webp`;
  return typeof enderecoDaFotoDoSanto === 'function' ? enderecoDaFotoDoSanto(id, grande) || '' : '';
}

function irParaInicioDoAppNovo() {
  const botao = document.querySelector('.barra-app-botao[data-destino="inicio"]') || document.getElementById('nav-inicio');
  if (botao) botao.click();
}

function ligarCabecalhoNovo() {
  const marca = document.querySelector('#navbar .nav-brand');
  if (marca && !marca.querySelector('.nav-marca-estrela')) {
    marca.insertAdjacentHTML('afterbegin', ESTRELA_DA_MARCA);
    marca.setAttribute('role', 'link');
    marca.tabIndex = 0;
    marca.addEventListener('click', irParaInicioDoAppNovo);
    marca.addEventListener('keydown', (e) => { if (e.key === 'Enter') irParaInicioDoAppNovo(); });
  }
  const busca = document.getElementById('search-btn');
  if (busca && !document.getElementById('salvos-btn')) {
    busca.insertAdjacentHTML('afterend', `<button id="musica-topo-btn" class="icon-btn" type="button" aria-label="${escaparDoAppNovo(textoDoAppNovo('musica'))}">${ICONES_DO_APP_NOVO.musica}<span class="ondas" aria-hidden="true"><i></i><i></i><i></i></span></button><button id="salvos-btn" class="icon-btn" type="button" aria-label="${escaparDoAppNovo(textoDoAppNovo('salvos'))}">${ICONES_DO_APP_NOVO.salvos}<span class="salvos-numero" hidden></span></button>`);
    document.getElementById('musica-topo-btn').addEventListener('click', alternarMusicaDoTopo);
    document.getElementById('salvos-btn').addEventListener('click', abrirSalvos);
  }
  atualizarBotaoDaConta();
}

const barraDoAppNovo = { casa: null, depois: null };
function posicionarBarraDoAppNovo() {
  const barra = document.getElementById('barra-app');
  const container = document.querySelector('#navbar .nav-container');
  const acoes = container ? container.querySelector('.nav-right-actions') : null;
  if (!barra || !container || !acoes) return;
  if (!barraDoAppNovo.casa) { barraDoAppNovo.casa = barra.parentNode; barraDoAppNovo.depois = barra.nextSibling; }
  const larga = window.matchMedia && window.matchMedia('(min-width: 1100px)').matches;
  if (larga && barra.parentNode !== container) container.insertBefore(barra, acoes);
  if (!larga && barra.parentNode === container) barraDoAppNovo.casa.insertBefore(barra, barraDoAppNovo.depois);
}

function ligarGavetaNova() {
  const titulo = document.querySelector('#sidebar .sidebar-titulo h2');
  if (titulo) { titulo.removeAttribute('data-i18n'); titulo.textContent = 'Lumina Sancti'; titulo.setAttribute('translate', 'no'); }
  return;
  const lateral = document.getElementById('sidebar');
  if (!lateral || document.getElementById('gaveta-conta') || lateral.querySelector('.sidebar-perfil, .menu-perfil, [class*="sidebar-conta"]')) return;
  if (lateral.textContent.includes('Trocar perfil')) return;
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.id = 'gaveta-conta';
  botao.className = 'gaveta-conta';
  botao.addEventListener('click', () => {
    const logada = typeof contaLogada === 'function' ? contaLogada() : false;
    const alvo = document.getElementById(logada ? 'conta-menu-perfil' : 'conta-menu-entrar');
    if (typeof closeSidebar === 'function') closeSidebar();
    if (alvo) alvo.click();
  });
  lateral.appendChild(botao);
  atualizarGavetaNova();
  const abrir = document.getElementById('menu-btn');
  if (abrir) abrir.addEventListener('click', atualizarGavetaNova);
}

function atualizarGavetaNova() {
  const botao = document.getElementById('gaveta-conta');
  if (!botao) return;
  const membro = typeof membroAtivo !== 'undefined' && membroAtivo ? membroAtivo : null;
  const logada = typeof contaLogada === 'function' ? contaLogada() : false;
  const nome = logada && membro ? membro.nome : textoDoAppNovo('entrar');
  const sub = logada && membro ? textoDoAppNovo('verPerfil') : textoDoAppNovo('entrarSub');
  botao.innerHTML = `${avatarEstrela()}<span><b translate="no">${escaparDoAppNovo(nome)}</b><small>${escaparDoAppNovo(sub)}</small></span>${ICONES_DO_APP_NOVO.seta}`;
}

let carregandoPerfisDoMenu = false;
function montarGradeDePerfis() {
  const menu = document.getElementById('conta-menu');
  if (!menu) return;
  const velho = menu.querySelector('.conta-perfis-bloco');
  if (velho) velho.remove();
  menu.classList.remove('tem-grade');
  const cabeca = document.getElementById('conta-menu-cabeca');
  atualizarBotaoDaConta();
  if (cabeca && !cabeca.hidden) {
    const antigo = cabeca.querySelector('.avatar-estrela');
    if (antigo) antigo.remove();
    cabeca.insertAdjacentHTML('afterbegin', avatarDoMembro(membroDoMenu(), 'grande'));
  }
  if (cabeca && !cabeca.hidden && !cabeca.querySelector('.conta-ver-perfil')) {
    const ver = document.createElement('button');
    ver.type = 'button';
    ver.className = 'conta-ver-perfil';
    ver.textContent = textoDoAppNovo('verPerfil');
    ver.addEventListener('click', (e) => { e.stopPropagation(); const p = document.getElementById('conta-menu-perfil'); if (p) p.click(); });
    cabeca.appendChild(ver);
  }
  const logada = typeof contaLogada === 'function' ? contaLogada() : false;
  const infantil = typeof modoInfantilAtivo === 'function' ? modoInfantilAtivo() : document.body.classList.contains('modo-kids');
  if (!logada || infantil || typeof membrosDaConta === 'undefined') return;
  if (!membrosDaConta.length) {
    if (!carregandoPerfisDoMenu && typeof carregarMembrosDaConta === 'function') {
      carregandoPerfisDoMenu = true;
      Promise.resolve(carregarMembrosDaConta()).then(() => { carregandoPerfisDoMenu = false; if (menu.classList.contains('aberto')) montarGradeDePerfis(); }, () => { carregandoPerfisDoMenu = false; });
    }
    return;
  }
  const atual = typeof membroAtivo !== 'undefined' && membroAtivo ? membroAtivo.id : null;
  const itens = membrosDaConta.map((m) => `<button type="button" class="conta-perfil-item${m.id === atual ? ' atual' : ''}" data-perfil-menu="${escaparDoAppNovo(m.id)}">${avatarDoMembro(m)}<span translate="no">${escaparDoAppNovo(m.nome)}</span></button>`);
  const limite = typeof limiteDePerfis === 'function' ? limiteDePerfis() : 0;
  if (membrosDaConta.length < limite) itens.push(`<button type="button" class="conta-perfil-item" data-perfil-menu="novo">${avatarEstrela('mais').replace(ICONES_DO_APP_NOVO.estrela, ICONES_DO_APP_NOVO.mais)}<span>${escaparDoAppNovo(textoDoAppNovo('adicionar'))}</span></button>`);
  const bloco = document.createElement('div');
  bloco.className = 'conta-perfis-bloco';
  bloco.innerHTML = `<span class="conta-perfis-titulo">${escaparDoAppNovo(textoDoAppNovo('trocar')).toUpperCase()}</span><div class="conta-perfis-grade">${itens.join('')}</div>`;
  bloco.addEventListener('click', (e) => {
    const item = e.target.closest('[data-perfil-menu]');
    if (!item) return;
    e.stopPropagation();
    menu.classList.remove('aberto');
    const id = item.dataset.perfilMenu;
    if (id === 'novo') { if (typeof abrirEditorDePerfil === 'function') abrirEditorDePerfil(null); return; }
    if (id === atual) return;
    const membro = membrosDaConta.find((m) => m.id === id);
    if (!membro) return;
    if (typeof perfilGuardadoPeloPlano === 'function' && perfilGuardadoPeloPlano(membro)) { if (typeof avisarPerfilSemPlano === 'function') avisarPerfilSemPlano(membro); return; }
    try { destinoAposEscolherPerfil = 'inicio'; } catch (erro) { }
    const seguir = () => escolherPerfil(membro);
    if (typeof perfilTrancado === 'function' && perfilTrancado(membro) && typeof abrirPortao === 'function') {
      abrirPortao({ modo: 'entrar', alvo: membro.id, textos: typeof textosDoPinDoPerfil === 'function' ? textosDoPinDoPerfil(membro.nome) : undefined, aoConcluir: seguir });
    } else seguir();
  });
  if (cabeca && !cabeca.hidden) cabeca.after(bloco); else menu.prepend(bloco);
  menu.classList.add('tem-grade');
}

function musicaNoSiteLigada() {
  try { return localStorage.getItem('lumina-sancti-musica-no-site') === '1'; } catch (e) { return false; }
}

function atualizarBotaoDaMusicaDoTopo() {
  const botao = document.getElementById('musica-topo-btn');
  if (!botao || typeof musicaDosJogos === 'undefined') return;
  const tocando = !!musicaDosJogos.tocando;
  botao.classList.toggle('tocando', tocando);
  const faixa = tocando && musicaDosJogos.faixa ? musicaDosJogos.faixa.nome || '' : '';
  botao.title = faixa ? `${textoDoAppNovo('musica')}: ${faixa}` : textoDoAppNovo('musica');
}

function alternarMusicaDoTopo() {
  if (typeof musicaDosJogos === 'undefined' || typeof tocarMusicaDosJogos !== 'function') return;
  if (musicaDosJogos.tocando) {
    try { localStorage.setItem('lumina-sancti-musica-no-site', '0'); } catch (e) { }
    pararMusicaDosJogos();
  } else {
    try { localStorage.setItem('lumina-sancti-musica-no-site', '1'); } catch (e) { }
    if (typeof salvarPreferenciasDaMusicaDosJogos === 'function') salvarPreferenciasDaMusicaDosJogos({ ligada: true });
    musicaDosJogos.ativa = true;
    tocarMusicaDosJogos();
  }
  atualizarBotaoDaMusicaDoTopo();
  atualizarBotaoDaConta();
  pedirEncaixeDoTopo();
}

function ligarMusicaDoTopo() {
  if (typeof atualizarMusicaDosJogos !== 'function' || typeof musicaDosJogos === 'undefined') return;
  const original = atualizarMusicaDosJogos;
  atualizarMusicaDosJogos = function atualizarMusicaComOSite(idDaView) {
    if (idDaView !== 'view-jogos' && musicaNoSiteLigada() && musicaDosJogos.tocando) {
      musicaDosJogos.ativa = true;
      const botao = document.getElementById('musica-jogos-botao');
      if (botao) botao.hidden = true;
      if (typeof fecharPainelDaMusicaDosJogos === 'function') fecharPainelDaMusicaDosJogos();
      atualizarBotaoDaMusicaDoTopo();
      return undefined;
    }
    const resultado = original.apply(this, arguments);
    atualizarBotaoDaMusicaDoTopo();
    return resultado;
  };
  ['tocarMusicaDosJogos', 'pararMusicaDosJogos'].forEach((nome) => {
    const antes = window[nome];
    if (typeof antes !== 'function') return;
    window[nome] = function () { const r = antes.apply(this, arguments); atualizarBotaoDaMusicaDoTopo(); return r; };
  });
}

let ultimoBotaoDeFavorito = null;
function atualizarContadorDeSalvos() {
  const numero = document.querySelector('#salvos-btn .salvos-numero');
  if (!numero || typeof getFavoritos !== 'function') return;
  const total = getFavoritos().length;
  numero.hidden = total === 0;
  numero.textContent = total > 99 ? '99+' : String(total);
}

function abrirSalvos() {
  const filtro = document.querySelector('#sidebar .side-filter[data-filter="favoritos"]');
  if (filtro) filtro.click();
}

function animarSalvo(origem) {
  const destino = document.getElementById('salvos-btn');
  if (origem) { origem.classList.remove('salvou'); void origem.offsetWidth; origem.classList.add('salvou'); }
  if (!destino || !destino.offsetParent) return;
  const fim = destino.getBoundingClientRect();
  const inicio = origem && origem.getBoundingClientRect ? origem.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
  const x0 = inicio.left + inicio.width / 2; const y0 = inicio.top + inicio.height / 2;
  const x1 = fim.left + fim.width / 2; const y1 = fim.top + fim.height / 2;
  const voo = document.createElement('span');
  voo.className = 'voo-do-salvo';
  voo.innerHTML = ICONES_DO_APP_NOVO.salvoCheio;
  voo.style.left = `${x0}px`;
  voo.style.top = `${y0}px`;
  document.body.appendChild(voo);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    voo.style.transform = `translate(${x1 - x0}px, ${y1 - y0}px) scale(0.55)`;
    voo.style.opacity = '0.35';
  }));
  setTimeout(() => {
    voo.remove();
    destino.classList.remove('pulou'); void destino.offsetWidth; destino.classList.add('pulou');
    for (let i = 0; i < 10; i += 1) {
      const f = document.createElement('span');
      f.className = 'faisca-do-salvo';
      f.style.left = `${x1}px`;
      f.style.top = `${y1}px`;
      document.body.appendChild(f);
      const ang = (i / 10) * Math.PI * 2;
      requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transform = `translate(${Math.cos(ang) * 34}px, ${Math.sin(ang) * 34}px) scale(0.3)`; f.style.opacity = '0'; }));
      setTimeout(() => f.remove(), 700);
    }
  }, 760);
}

function ligarSalvos() {
  document.addEventListener('pointerdown', (e) => {
    const botao = e.target && e.target.closest ? e.target.closest('.btn-favorito, [class*="favorit"]') : null;
    if (botao) ultimoBotaoDeFavorito = botao;
  }, true);
  if (typeof toggleFavorito === 'function' && typeof ehFavorito === 'function') {
    const original = toggleFavorito;
    toggleFavorito = function alternarFavoritoComBrilho(id) {
      const antes = ehFavorito(id);
      const resultado = original.apply(this, arguments);
      if (!antes && ehFavorito(id)) animarSalvo(ultimoBotaoDeFavorito);
      atualizarContadorDeSalvos();
      return resultado;
    };
  }
  atualizarContadorDeSalvos();
}

function buscasRecentes() {
  try { return JSON.parse(localStorage.getItem('lumina-sancti-buscas-recentes') || '[]').slice(0, 6); } catch (e) { return []; }
}

function guardarBuscaRecente(texto) {
  const limpo = String(texto || '').trim();
  if (!limpo) return;
  const lista = buscasRecentes().filter((t) => t.toLowerCase() !== limpo.toLowerCase());
  lista.unshift(limpo);
  try { localStorage.setItem('lumina-sancti-buscas-recentes', JSON.stringify(lista.slice(0, 6))); } catch (e) { }
}

const buscaNova = { filtro: 'recomendados' };
function idsDosSantosDaBusca(filtro) {
  if (typeof santosData === 'undefined') return [];
  if (filtro === 'jovens') return santosData.filter((s) => String(s.categoria).includes('santos-jovens')).map((s) => s.id);
  if (filtro === 'doutores') return santosData.filter((s) => String(s.categoria).includes('doutores')).map((s) => s.id);
  if (filtro === 'festas') {
    const mes = String(new Date().getMonth() + 1).padStart(2, '0');
    return santosData.filter((s) => s.festa && s.festa.startsWith(`${mes}-`)).sort((a, b) => a.festa.localeCompare(b.festa)).map((s) => s.id);
  }
  return santosData.map((s) => s.id);
}

function htmlDoPosterDaBusca(id, selo, i) {
  return typeof htmlDoPoster === 'function' ? htmlDoPoster(id, selo || '', i) : '';
}

function desenharExtrasDaBusca() {
  const caixa = document.getElementById('busca-extra');
  if (!caixa) return;
  const recentes = buscasRecentes();
  const filtros = [['recomendados', textoDoAppNovo('recomendados')], ['santos', textoDoAppNovo('santos')], ['oracoes', textoDoAppNovo('oracoes')], ['trilhas', textoDoAppNovo('trilhas')], ['padroeiros', textoDoAppNovo('padroeiros')], ['doutores', textoDoAppNovo('doutores')], ['jovens', textoDoAppNovo('jovens')], ['festas', textoDoAppNovo('festas')]];
  let conteudo = '';
  if (buscaNova.filtro === 'recomendados') {
    const procurados = (typeof SANTOS_PARA_CONHECER !== 'undefined' ? SANTOS_PARA_CONHECER : []).map((id, i) => htmlDoPosterDaBusca(id, '', i)).join('');
    const padroeiros = (typeof PADROEIROS_DA_VITRINE !== 'undefined' ? PADROEIROS_DA_VITRINE : []).map(([id, tag], i) => htmlDoPosterDaBusca(id, typeof textoDaVitrine === 'function' ? textoDaVitrine(tag) : '', i)).join('');
    conteudo = `<div class="busca-fileira"><h4>${escaparDoAppNovo(textoDoAppNovo('maisProcurados'))}</h4><div class="busca-trilho">${procurados}</div></div><div class="busca-fileira"><h4>${escaparDoAppNovo(typeof textoDaVitrine === 'function' ? textoDaVitrine('padroeiros') : '')}</h4><div class="busca-trilho">${padroeiros}</div></div>`;
  } else {
    const ids = idsDosSantosDaBusca(buscaNova.filtro);
    conteudo = ids.length ? `<div class="busca-grade">${ids.map((id, i) => htmlDoPosterDaBusca(id, '', i)).join('')}</div>` : `<p class="not-found-msg">${escaparDoAppNovo(textoDoAppNovo('semFestas'))}</p>`;
  }
  caixa.innerHTML = `${recentes.length ? `<div class="busca-recentes">${escaparDoAppNovo(textoDoAppNovo('recentes'))} ${recentes.map((t) => `<button type="button" class="busca-chip" data-busca-recente="${escaparDoAppNovo(t)}">${ICONES_DO_APP_NOVO.relogio}${escaparDoAppNovo(t)}</button>`).join('')}</div>` : ''}
    <div class="busca-filtros">${filtros.map(([id, nome]) => `<button type="button" class="busca-chip${buscaNova.filtro === id ? ' ativo' : ''}" data-busca-filtro="${id}">${escaparDoAppNovo(nome)}</button>`).join('')}</div>
    ${conteudo}`;
}

function oracoesDaBusca(texto) {
  if (typeof BIBLIOTECA_DE_ORACOES === 'undefined' || !Array.isArray(BIBLIOTECA_DE_ORACOES) || typeof BuscaInteligente === 'undefined') return [];
  const alvo = BuscaInteligente.normalizar(texto);
  return BIBLIOTECA_DE_ORACOES.filter((o) => BuscaInteligente.normalizar(typeof noIdioma === 'function' ? noIdioma(o.t) : String(o.t)).includes(alvo)).slice(0, 4);
}

function trilhasDaBusca(texto) {
  if (typeof trilhasEmUso !== 'function' || typeof BuscaInteligente === 'undefined') return [];
  const alvo = BuscaInteligente.normalizar(texto);
  let lista = [];
  try { lista = trilhasEmUso() || []; } catch (e) { lista = []; }
  return lista.filter((t) => BuscaInteligente.normalizar(`${t.titulo || ''} ${t.santo || ''}`).includes(alvo)).slice(0, 3);
}

function completarResultadosDaBusca() {
  const entrada = document.getElementById('search-input');
  const resultados = document.getElementById('search-results');
  const extra = document.getElementById('busca-extra');
  if (!entrada || !resultados) return;
  const texto = entrada.value.trim();
  if (extra) extra.hidden = texto.length >= 2;
  if (texto.length < 2) return;
  resultados.querySelectorAll('.search-result-item').forEach((item) => {
    item.tabIndex = 0;
    if (!item.querySelector('.busca-tipo')) item.insertAdjacentHTML('beforeend', `<span class="busca-tipo">${escaparDoAppNovo(textoDoAppNovo('santo'))}</span>`);
  });
  const vazio = resultados.querySelector('.not-found-msg');
  const extras = [];
  oracoesDaBusca(texto).forEach((o) => extras.push({ tipo: 'oracao', id: o.id, titulo: typeof noIdioma === 'function' ? noIdioma(o.t) : o.t }));
  trilhasDaBusca(texto).forEach((t) => extras.push({ tipo: 'trilha', id: t.slug, titulo: t.titulo || t.santo }));
  if (!extras.length) return;
  if (vazio) vazio.remove();
  extras.forEach((x) => {
    const item = document.createElement('div');
    item.className = 'search-result-item';
    item.tabIndex = 0;
    item.innerHTML = `<span class="busca-icone-item">${x.tipo === 'oracao' ? ICONES_DO_APP_NOVO.livro : ICONES_DO_APP_NOVO.trilha}</span><span class="search-result-textos"><span class="search-result-title">${escaparDoAppNovo(x.titulo)}</span></span><span class="busca-tipo">${escaparDoAppNovo(textoDoAppNovo(x.tipo))}</span>`;
    item.addEventListener('click', () => {
      guardarBuscaRecente(x.titulo);
      if (typeof closeSearch === 'function') closeSearch();
      if (x.tipo === 'oracao' && typeof abrirLeitorDeOracao === 'function') abrirLeitorDeOracao(x.id, [x.id]);
      if (x.tipo === 'trilha' && typeof abrirTrilhas === 'function') abrirTrilhas(x.id);
    });
    resultados.appendChild(item);
  });
}

function reconhecedorDeVoz() {
  const Classe = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Classe) return null;
  const rec = new Classe();
  const idioma = typeof idiomaAtual !== 'undefined' ? idiomaAtual : 'pt';
  rec.lang = idioma === 'en' ? 'en-US' : idioma === 'es' ? 'es-ES' : 'pt-BR';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  return rec;
}

function ouvirPara(entrada, botao) {
  const rec = reconhecedorDeVoz();
  if (!rec || !entrada) return;
  botao.classList.add('ouvindo');
  rec.onresult = (e) => {
    const texto = e.results && e.results[0] && e.results[0][0] ? e.results[0][0].transcript : '';
    entrada.value = texto;
    entrada.dispatchEvent(new Event('input', { bubbles: true }));
    entrada.focus();
  };
  rec.onend = () => botao.classList.remove('ouvindo');
  rec.onerror = () => botao.classList.remove('ouvindo');
  try { rec.start(); } catch (e) { botao.classList.remove('ouvindo'); }
}

function ligarBuscaNova() {
  const modal = document.getElementById('search-modal');
  const entrada = document.getElementById('search-input');
  const resultados = document.getElementById('search-results');
  if (!modal || !entrada || !resultados || document.getElementById('busca-extra')) return;
  const extra = document.createElement('div');
  extra.id = 'busca-extra';
  extra.className = 'busca-extra';
  resultados.after(extra);
  entrada.removeAttribute('data-i18n-placeholder');
  entrada.setAttribute('placeholder', textoDoAppNovo('procure'));
  if (window.SpeechRecognition || window.webkitSpeechRecognition) {
    const voz = document.createElement('button');
    voz.type = 'button';
    voz.className = 'busca-voz';
    voz.setAttribute('aria-label', textoDoAppNovo('falar'));
    voz.innerHTML = ICONES_DO_APP_NOVO.microfone;
    voz.addEventListener('click', () => ouvirPara(entrada, voz));
    entrada.after(voz);
  }
  entrada.addEventListener('input', completarResultadosDaBusca);
  resultados.addEventListener('click', (e) => {
    const item = e.target.closest('.search-result-item');
    if (!item) return;
    const titulo = item.querySelector('.search-result-title');
    if (titulo) guardarBuscaRecente(titulo.textContent);
  }, true);
  resultados.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('search-result-item')) e.target.click();
  });
  extra.addEventListener('click', (e) => {
    const recente = e.target.closest('[data-busca-recente]');
    if (recente) { entrada.value = recente.dataset.buscaRecente; entrada.dispatchEvent(new Event('input', { bubbles: true })); entrada.focus(); return; }
    const filtro = e.target.closest('[data-busca-filtro]');
    if (filtro) {
      const id = filtro.dataset.buscaFiltro;
      if (id === 'oracoes') { if (typeof closeSearch === 'function') closeSearch(); const b = document.querySelector('.barra-app-botao[data-destino="oracoes"]') || document.getElementById('nav-oracoes'); if (b) b.click(); return; }
      if (id === 'trilhas') { if (typeof closeSearch === 'function') closeSearch(); if (typeof abrirTrilhas === 'function') abrirTrilhas(); return; }
      if (id === 'padroeiros') { if (typeof closeSearch === 'function') closeSearch(); const b = document.getElementById('nav-padroeiro'); if (b) b.click(); return; }
      buscaNova.filtro = id;
      desenharExtrasDaBusca();
      return;
    }
    const santo = e.target.closest('[data-vit-santo]');
    if (santo) {
      const nome = santo.getAttribute('aria-label');
      if (nome) guardarBuscaRecente(nome);
      if (typeof closeSearch === 'function') closeSearch();
      if (typeof showDetail === 'function') showDetail(santo.dataset.vitSanto);
    }
  });
  const botao = document.getElementById('search-btn');
  if (botao) botao.addEventListener('click', () => { buscaNova.filtro = 'recomendados'; extra.hidden = false; desenharExtrasDaBusca(); });
}

function ligarInicioNovo() {
  const home = document.getElementById('view-home');
  if (!home) return;
  if (!document.getElementById('vit-atalhos')) {
    const atalhos = [
      ['nav-terco', 'terco', textoDoAppNovo('aTerco'), textoDoAppNovo('aTercoSub')],
      ['nav-leitura', 'biblia', textoDoAppNovo('aLeitura'), textoDoAppNovo('aLeituraSub')],
      ['nav-cursos', 'capelo', textoDoAppNovo('aCursos'), textoDoAppNovo('aCursosSub')],
      ['nav-novenas', 'vela', textoDoAppNovo('aNovenas'), textoDoAppNovo('aNovenasSub')],
      ['nav-dormir', 'lampada', textoDoAppNovo('aDormir'), textoDoAppNovo('aDormirSub')],
      ['lumina-btn', 'estrela', 'Lumina', textoDoAppNovo('aLuminaSub')],
    ];
    const secao = document.createElement('section');
    secao.id = 'vit-atalhos';
    secao.className = 'vit-atalhos';
    secao.innerHTML = atalhos.map(([alvo, icone, titulo, sub]) => `<button type="button" class="vit-atalho" data-clicar="${alvo}"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-${icone}"></use></svg><span><b>${escaparDoAppNovo(titulo)}</b><small>${escaparDoAppNovo(sub)}</small></span></button>`).join('');
    secao.addEventListener('click', (e) => {
      const b = e.target.closest('[data-clicar]');
      const alvo = b ? document.getElementById(b.dataset.clicar) : null;
      if (alvo) alvo.click();
    });
    const catalogo = document.getElementById('vitrine-fileiras-mais') || document.getElementById('catalogo-interno-topo') || home.querySelector('#materias');
    if (catalogo) catalogo.before(secao);
  }
  const titulos = [['.hoje-area', 'hoje'], ['#vit-atalhos', 'rezar'], ['#materias', 'todos']];
  titulos.forEach(([seletor, chave]) => {
    const alvo = home.querySelector(seletor);
    if (!alvo || (alvo.previousElementSibling && alvo.previousElementSibling.dataset && alvo.previousElementSibling.dataset.tituloNovo === chave)) return;
    const h = document.createElement('h2');
    h.className = 'titulo-da-secao';
    h.dataset.tituloNovo = chave;
    h.textContent = textoDoAppNovo(chave);
    if (chave === 'todos') {
      const topo = document.getElementById('catalogo-interno-topo');
      (topo || alvo).before(h);
    } else alvo.before(h);
  });
  const quiz = document.getElementById('quiz-inicio-cartao');
  if (quiz && !quiz.querySelector('.quiz-rostos')) {
    quiz.insertAdjacentHTML('beforeend', `<span class="quiz-rostos" aria-hidden="true">${['teresinha', 'padre-pio', 'joana-darc', 'carlo-acutis', 'francisco-assis'].map((id) => `<img src="${escaparDoAppNovo(pinturaDoAppNovo(id))}" alt="" loading="lazy">`).join('')}</span>`);
  }
  const pintarHoje = () => {
    const frase = document.querySelector('#frase-do-dia .frase-cartao');
    if (frase && !frase.querySelector('.hoje-pintura')) {
      const santo = frase.querySelector('[data-santo]');
      const id = santo ? santo.dataset.santo : 'padre-pio';
      const src = pinturaDoAppNovo(id, true);
      if (src) frase.insertAdjacentHTML('afterbegin', `<span class="hoje-pintura" aria-hidden="true"><img src="${escaparDoAppNovo(src)}" alt="" loading="lazy"></span>`);
    }
    const oracao = document.querySelector('#oracao-do-dia-inicio .oracao-inicio-cartao');
    if (oracao && !oracao.querySelector('.hoje-pintura')) {
      const opcoes = ['teresa-avila', 'francisco-assis', 'bernadete', 'teresinha', 'inacio-loyola', 'faustina', 'agostinho'];
      const id = opcoes[new Date().getDate() % opcoes.length];
      const src = pinturaDoAppNovo(id, true);
      if (src) oracao.insertAdjacentHTML('afterbegin', `<span class="hoje-pintura" aria-hidden="true"><img src="${escaparDoAppNovo(src)}" alt="" loading="lazy"></span>`);
    }
  };
  pintarHoje();
  ['frase-do-dia', 'oracao-do-dia-inicio'].forEach((id) => {
    const lugar = document.getElementById(id);
    if (lugar && typeof MutationObserver !== 'undefined') new MutationObserver(pintarHoje).observe(lugar, { childList: true });
  });
}

function ligarLuminaNova() {
  const entrada = document.getElementById('lumina-input');
  if (entrada && !document.getElementById('lumina-voz') && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
    const voz = document.createElement('button');
    voz.type = 'button';
    voz.id = 'lumina-voz';
    voz.className = 'lumina-voz';
    voz.setAttribute('aria-label', textoDoAppNovo('falar'));
    voz.innerHTML = ICONES_DO_APP_NOVO.microfone;
    voz.addEventListener('click', () => ouvirPara(entrada, voz));
    entrada.after(voz);
  }
  const nova = document.getElementById('lumina-nova');
  if (nova && !nova.dataset.ligadaNova) {
    nova.dataset.ligadaNova = '1';
    nova.addEventListener('click', () => { if (document.body.classList.contains('lumina-com-lado') && typeof abrirHistoricoDaLumina === 'function') setTimeout(() => { try { abrirHistoricoDaLumina(); } catch (e) { } }, 300); });
  }
  const titulo = document.querySelector('.lumina-saudacao-titulo');
  if (titulo) titulo.textContent = textoDoAppNovo('ajuda');
}

const MURAL_DOS_PLANOS = ['padre-pio', 'teresinha', 'francisco-assis', 'joana-darc', 'miguel', 'carlo-acutis', 'rita-cassia', 'agostinho', 'teresa-calcuta', 'joao-paulo-ii', 'antonio-padua', 'faustina', 'bernadete', 'dulce-pobres', 'teresa-avila', 'jose', 'clara-assis', 'tomas-aquino', 'maximiliano-kolbe', 'catarina-sena', 'inacio-loyola', 'gabriel', 'monica', 'sebastiao'];
function montarMuralDosPlanos() {
  const tela = document.getElementById('view-planos');
  if (!tela || tela.querySelector('.planos-mural')) return;
  const mural = document.createElement('div');
  mural.className = 'planos-mural';
  mural.setAttribute('aria-hidden', 'true');
  const imagens = MURAL_DOS_PLANOS.map((id) => pinturaDoAppNovo(id)).filter(Boolean);
  mural.innerHTML = `<div class="planos-mural-grade">${imagens.concat(imagens).slice(0, 36).map((src) => `<img src="${escaparDoAppNovo(src)}" alt="" loading="lazy" decoding="async">`).join('')}</div>`;
  tela.prepend(mural);
}

function aoMudarDeVistaNoAppNovo() {
  const vista = document.body.dataset.vista || '';
  if (vista === 'view-planos') montarMuralDosPlanos();
  const larga = window.matchMedia && window.matchMedia('(min-width: 1024px)').matches;
  if (vista === 'view-ia' && larga) {
    if (!document.body.classList.contains('lumina-com-lado')) {
      document.body.classList.add('lumina-com-lado');
      if (typeof abrirHistoricoDaLumina === 'function') { try { abrirHistoricoDaLumina(); } catch (e) { } }
    }
    ligarLuminaNova();
  } else if (document.body.classList.contains('lumina-com-lado')) {
    document.body.classList.remove('lumina-com-lado');
    if (typeof fecharHistoricoDaLumina === 'function') fecharHistoricoDaLumina();
  }
  atualizarBotaoDaMusicaDoTopo();
}

function trocarFotosDoCatalogo() {
  const grade = document.getElementById('cards-grid');
  if (!grade || typeof PINTURAS_GUARDADAS === 'undefined') return;
  grade.querySelectorAll('.card-img-wrapper').forEach((caixa) => {
    const id = (caixa.id || '').replace('img-wrapper-', '');
    if (!id || !PINTURAS_GUARDADAS.has(id)) return;
    caixa.querySelectorAll('img').forEach((img) => {
      const local = `santos/${id}.webp`;
      if (img.dataset.local === '1' || img.getAttribute('src') === local) return;
      img.dataset.original = img.getAttribute('src') || '';
      img.dataset.local = '1';
      img.addEventListener('error', () => { if (img.dataset.original && img.getAttribute('src') !== img.dataset.original) img.setAttribute('src', img.dataset.original); }, { once: true });
      img.setAttribute('src', local);
    });
  });
}

const NIVEIS_DO_TOPO = ['topo-1', 'topo-2', 'topo-3', 'topo-4', 'topo-5'];
function ajustarJanelaDoApp() {
  const wco = navigator.windowControlsOverlay;
  const raiz = document.documentElement;
  if (wco && wco.visible && typeof wco.getTitlebarAreaRect === 'function') {
    const r = wco.getTitlebarAreaRect();
    raiz.style.setProperty('--janela-direita', `${Math.max(0, Math.round(window.innerWidth - r.x - r.width))}px`);
    raiz.style.setProperty('--janela-esquerda', `${Math.max(0, Math.round(r.x))}px`);
    document.body.classList.add('janela-sem-borda');
  } else {
    document.body.classList.remove('janela-sem-borda');
  }
}

function encaixarTopoDoAppNovo() {
  const corpo = document.body;
  const caixa = document.querySelector('#navbar .nav-container');
  if (!caixa) return;
  ajustarJanelaDoApp();
  NIVEIS_DO_TOPO.forEach((n) => corpo.classList.remove(n));
  const larga = window.matchMedia && window.matchMedia('(min-width: 1100px)').matches;
  if (!larga) return;
  const passou = () => {
    const limite = caixa.getBoundingClientRect().right - 6;
    const itens = caixa.querySelectorAll('.nav-right-actions .icon-btn, #conta-btn, .barra-app-botao, .nav-brand, #menu-btn');
    let maior = 0;
    itens.forEach((el) => { if (el.offsetParent) maior = Math.max(maior, el.getBoundingClientRect().right); });
    return maior > limite;
  };
  for (const nivel of NIVEIS_DO_TOPO) {
    if (!passou()) break;
    corpo.classList.add(nivel);
  }
}

let relogioDoTopo = null;
function pedirEncaixeDoTopo() {
  clearTimeout(relogioDoTopo);
  relogioDoTopo = setTimeout(encaixarTopoDoAppNovo, 60);
}

function iniciarAppNovo() {
  document.body.classList.add('app-novo');
  iniciarPartesNovasDo140();
  ligarCabecalhoNovo();
  posicionarBarraDoAppNovo();
  if (window.matchMedia) {
    const consulta = window.matchMedia('(min-width: 1100px)');
    if (consulta.addEventListener) consulta.addEventListener('change', posicionarBarraDoAppNovo);
    else if (consulta.addListener) consulta.addListener(posicionarBarraDoAppNovo);
  }
  ligarGavetaNova();
  window.addEventListener('resize', pedirEncaixeDoTopo);
  if (navigator.windowControlsOverlay && navigator.windowControlsOverlay.addEventListener) navigator.windowControlsOverlay.addEventListener('geometrychange', pedirEncaixeDoTopo);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pedirEncaixeDoTopo);
  document.addEventListener('lumina-idioma', pedirEncaixeDoTopo);
  setTimeout(encaixarTopoDoAppNovo, 0);
  if (typeof ResizeObserver !== 'undefined') {
    const olho = new ResizeObserver(pedirEncaixeDoTopo);
    document.querySelectorAll('#navbar, #navbar .nav-container > *, #navbar .barra-app, #navbar .nav-right-actions').forEach((el) => olho.observe(el));
  }
  ligarMusicaDoTopo();
  ligarSalvos();
  ligarBuscaNova();
  ligarInicioNovo();
  ligarLuminaNova();
  const grade = document.getElementById('cards-grid');
  if (grade && typeof MutationObserver !== 'undefined') new MutationObserver(trocarFotosDoCatalogo).observe(grade, { childList: true, subtree: true });
  trocarFotosDoCatalogo();
  const conta = document.getElementById('conta-btn');
  if (conta) conta.addEventListener('click', () => setTimeout(montarGradeDePerfis, 0));
  const cabeca = document.getElementById('conta-menu-cabeca');
  if (cabeca && typeof MutationObserver !== 'undefined') new MutationObserver(() => { const menu = document.getElementById('conta-menu'); if (menu && menu.classList.contains('aberto') && !cabeca.querySelector('.avatar-estrela')) montarGradeDePerfis(); }).observe(cabeca, { childList: true });
  if (typeof MutationObserver !== 'undefined') new MutationObserver(aoMudarDeVistaNoAppNovo).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
  document.addEventListener('lumina-idioma', () => {
    document.querySelectorAll('[data-titulo-novo]').forEach((h) => { h.textContent = textoDoAppNovo(h.dataset.tituloNovo); });
    atualizarGavetaNova();
    ligarLuminaNova();
    const campo = document.getElementById('search-input');
    if (campo) campo.setAttribute('placeholder', textoDoAppNovo('procure'));
    if (document.getElementById('search-modal') && document.getElementById('search-modal').classList.contains('active')) desenharExtrasDaBusca();
  });
  aoMudarDeVistaNoAppNovo();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(iniciarAppNovo, 0));
else setTimeout(iniciarAppNovo, 0);

const TEXTOS_DO_140 = {
  pt: { festaEm: 'Festa em {data}', leitura: 'Leitura de {n} minutos', ouvir: 'Ouvir a história', trilha: 'Fazer a trilha', salvar: 'Salvar', salvo: 'Salvo', partilhar: 'Compartilhar', lumina: 'Perguntar à Lumina', config: 'Configurações', conta: 'Minha conta', perfis: 'Perfis da família', som: 'Som e música', somAbertura: 'Som da abertura', somAberturaSub: 'Toca quando o site abre', musica: 'Música enquanto navega', musicaSub: 'Música instrumental de fundo', ajuda: 'Fale com a equipe', sobre: 'Sobre o Lumina Sancti' },
  en: { festaEm: 'Feast on {data}', leitura: '{n} min read', ouvir: 'Listen to the story', trilha: 'Do the trail', salvar: 'Save', salvo: 'Saved', partilhar: 'Share', lumina: 'Ask Lumina', config: 'Settings', conta: 'My account', perfis: 'Family profiles', som: 'Sound and music', somAbertura: 'Opening sound', somAberturaSub: 'Plays when the site opens', musica: 'Music while browsing', musicaSub: 'Instrumental background music', ajuda: 'Talk to the team', sobre: 'About Lumina Sancti' },
  es: { festaEm: 'Fiesta el {data}', leitura: 'Lectura de {n} minutos', ouvir: 'Escuchar la historia', trilha: 'Hacer el sendero', salvar: 'Guardar', salvo: 'Guardado', partilhar: 'Compartir', lumina: 'Preguntar a Lumina', config: 'Configuración', conta: 'Mi cuenta', perfis: 'Perfiles de la familia', som: 'Sonido y música', somAbertura: 'Sonido de apertura', somAberturaSub: 'Suena cuando se abre el sitio', musica: 'Música mientras navegas', musicaSub: 'Música instrumental de fondo', ajuda: 'Habla con el equipo', sobre: 'Sobre Lumina Sancti' },
};

function textoDo140(chave, valores) {
  const idioma = (typeof idiomaAtual !== 'undefined' && TEXTOS_DO_140[idiomaAtual]) ? idiomaAtual : 'pt';
  return String(TEXTOS_DO_140[idioma][chave] || TEXTOS_DO_140.pt[chave] || '').replace(/\{(\w+)\}/g, (_, k) => (valores && valores[k] !== undefined ? valores[k] : ''));
}

const MARCADOR_VAZIO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M18 21l-6-4.3L6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/></svg>';
const MARCADOR_CHEIO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M18 21l-6-4.3L6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/></svg>';

function epocaDeNatal() {
  const d = new Date();
  const m = d.getMonth();
  const dia = d.getDate();
  return (m === 10 && dia >= 20) || m === 11 || (m === 0 && dia <= 6);
}

function colocarNeve(lugar) {
  if (!lugar || lugar.querySelector(':scope > .neve-natal')) return;
  const neve = document.createElement('div');
  neve.className = 'neve-natal';
  neve.setAttribute('aria-hidden', 'true');
  lugar.appendChild(neve);
}

function enfeitarNatal() {
  if (!document.body.classList.contains('natal')) return;
  colocarNeve(document.getElementById('vitrine'));
  colocarNeve(document.getElementById('view-planos'));
  colocarNeve(document.getElementById('view-perfis'));
}

function dataDaFestaDoSanto(santo) {
  const m = /^(\d{2})-(\d{2})$/.exec(santo.data || santo.festa || '');
  if (!m) return '';
  const local = typeof localDoIdioma === 'function' ? localDoIdioma() : 'pt-BR';
  return new Date(2024, Number(m[1]) - 1, Number(m[2])).toLocaleDateString(local, { day: 'numeric', month: 'long' });
}

function atualizarSalvarDoSanto(botao, id) {
  const ativo = typeof ehFavorito === 'function' && ehFavorito(id);
  botao.classList.toggle('ativo', ativo);
  botao.setAttribute('aria-pressed', ativo ? 'true' : 'false');
  botao.innerHTML = `${ativo ? MARCADOR_CHEIO : MARCADOR_VAZIO}<span>${escaparDoAppNovo(textoDo140(ativo ? 'salvo' : 'salvar'))}</span>`;
}

function montarHeroiDoSanto(id) {
  const tela = document.getElementById('view-detail');
  const caixa = document.getElementById('bio-container');
  if (!tela || !caixa || typeof santosData === 'undefined') return;
  const santo = santosData.find((s) => s.id === id);
  if (!santo) return;
  const textos = typeof textoDoSanto === 'function' ? textoDoSanto(santo) : santo;
  const nome = textos.nome || santo.nome;
  let heroi = document.getElementById('santo-heroi-novo');
  if (!heroi) {
    heroi = document.createElement('section');
    heroi.id = 'santo-heroi-novo';
    heroi.className = 'santo-heroi-novo';
    tela.insertBefore(heroi, caixa);
  }
  const imagem = pinturaDoAppNovo(id, true);
  const rotulo = typeof rotuloDaCategoria === 'function' ? rotuloDaCategoria(santo, nome) : '';
  const festa = dataDaFestaDoSanto(santo);
  const palavras = String(textos.texto || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const minutos = Math.max(2, Math.round(palavras / 190));
  const temTrilha = !!document.getElementById('btn-fazer-trilha');
  const icone = (nomeDoIcone) => `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-${nomeDoIcone}"></use></svg>`;
  heroi.innerHTML = `
    <div class="sh-fundo" aria-hidden="true">${imagem ? `<img src="${escaparDoAppNovo(imagem)}" alt="">` : ''}</div>
    <div class="sh-conteudo">
      <div class="sh-texto">
        ${rotulo ? `<span class="sh-selo">${escaparDoAppNovo(rotulo)}</span>` : ''}
        <h1 class="sh-nome" translate="no">${escaparDoAppNovo(nome)}</h1>
        <div class="sh-meta">${festa ? `<span>${escaparDoAppNovo(textoDo140('festaEm', { data: festa }))}</span><i aria-hidden="true">·</i>` : ''}<span>${escaparDoAppNovo(textoDo140('leitura', { n: minutos }))}</span></div>
        ${textos.resumo ? `<p class="sh-resumo">${escaparDoAppNovo(textos.resumo)}</p>` : ''}
        <div class="sh-botoes">
          <button type="button" class="sh-botao sh-ouro" data-sh="ouvir">${icone('som')}<span>${escaparDoAppNovo(textoDo140('ouvir'))}</span></button>
          ${temTrilha ? `<button type="button" class="sh-botao" data-sh="trilha">${icone('trilha')}<span>${escaparDoAppNovo(textoDo140('trilha'))}</span></button>` : ''}
          <button type="button" class="sh-botao sh-redondo-texto" data-sh="salvar"></button>
          <button type="button" class="sh-botao sh-redondo" data-sh="partilhar" aria-label="${escaparDoAppNovo(textoDo140('partilhar'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button>
          <button type="button" class="sh-botao sh-redondo" data-sh="lumina" aria-label="${escaparDoAppNovo(textoDo140('lumina'))}">${ICONES_DO_APP_NOVO.estrela}</button>
        </div>
      </div>
      ${imagem ? `<figure class="sh-quadro"><img src="${escaparDoAppNovo(imagem)}" alt="${escaparDoAppNovo(nome)}"></figure>` : ''}
    </div>`;
  const salvar = heroi.querySelector('[data-sh="salvar"]');
  atualizarSalvarDoSanto(salvar, id);
  heroi.onclick = (e) => {
    const b = e.target.closest('[data-sh]');
    if (!b) return;
    const acao = b.dataset.sh;
    const clicar = (alvo) => { const el = document.getElementById(alvo); if (el) el.click(); };
    if (acao === 'ouvir') clicar('btn-ouvir-bio');
    else if (acao === 'trilha') clicar('btn-fazer-trilha');
    else if (acao === 'partilhar') clicar('btn-share');
    else if (acao === 'lumina') clicar('btn-ask-ai-santo');
    else if (acao === 'salvar' && typeof toggleFavorito === 'function') {
      toggleFavorito(id);
      atualizarSalvarDoSanto(salvar, id);
      if (salvar.classList.contains('ativo') && typeof animarSalvo === 'function') animarSalvo(salvar);
      if (typeof atualizarContadorDeSalvos === 'function') atualizarContadorDeSalvos();
    }
  };
  document.body.classList.add('santo-novo');
}

function lugarDasConfiguracoes() {
  return document.querySelector('#view-perfil .meu-perfil-container');
}

function montarMenuDasConfiguracoes() {
  const caixa = lugarDasConfiguracoes();
  if (!caixa) return;
  const conta = caixa.querySelector('.meu-perfil-conta');
  if (conta && !document.getElementById('config-som')) {
    const som = document.createElement('section');
    som.className = 'perfil-secao config-som';
    som.id = 'config-som';
    conta.before(som);
  }
  montarSecaoDasAnimacoes(caixa);
  montarSecoesDeConfigMais(caixa);
  const som = document.getElementById('config-som');
  if (som) {
    const aberturaLigada = (() => { try { return localStorage.getItem('lumina-sancti-sem-som-abertura') !== '1'; } catch (e) { return true; } })();
    const musicaLigada = typeof musicaNoSiteLigada === 'function' ? musicaNoSiteLigada() : false;
    som.innerHTML = `<h4 class="perfil-secao-titulo">${escaparDoAppNovo(textoDo140('som'))}</h4>
      <div class="ajustes-lista">
        <button type="button" class="ajuste config-chave" data-config-chave="musica" aria-pressed="${musicaLigada}"><span class="ajuste-textos"><strong>${escaparDoAppNovo(textoDo140('musica'))}</strong><small>${escaparDoAppNovo(textoDo140('musicaSub'))}</small></span><span class="chave-visual${musicaLigada ? ' ligada' : ''}"></span></button>
      </div>`;
    som.onclick = (e) => {
      const b = e.target.closest('[data-config-chave]');
      if (!b) return;
      if (b.dataset.configChave === 'abertura') {
        const ligar = b.getAttribute('aria-pressed') !== 'true';
        try { if (ligar) localStorage.removeItem('lumina-sancti-sem-som-abertura'); else localStorage.setItem('lumina-sancti-sem-som-abertura', '1'); } catch (erro) { }
      } else if (typeof alternarMusicaDoTopo === 'function') alternarMusicaDoTopo();
      setTimeout(montarMenuDasConfiguracoes, 60);
    };
  }
  let menu = caixa.querySelector('.config-menu-lateral');
  if (!menu) {
    menu = document.createElement('nav');
    menu.className = 'config-menu-lateral';
    const voltar = document.getElementById('btn-back-perfil');
    if (voltar) voltar.after(menu); else caixa.prepend(menu);
  }
  const secoes = [...caixa.querySelectorAll('.meu-perfil-config-titulo ~ .perfil-secao, .config-som, .config-animacoes, .config-mais')].filter((s) => s.querySelector('.perfil-secao-titulo'));
  secoes.forEach((s, i) => { if (!s.id) s.id = `config-secao-${i}`; });
  const itens = [['conta', 'pessoa', textoDo140('conta')], ['perfis', 'usuarios', textoDo140('perfis')]]
    .concat(secoes.map((s) => [`#${s.id}`, '', s.querySelector('.perfil-secao-titulo').textContent.trim()]))
    .concat([['ajuda', 'conversa', textoDo140('ajuda')], ['sobre', 'estrela', textoDo140('sobre')]]);
  menu.innerHTML = `<h2 class="config-titulo">${escaparDoAppNovo(textoDo140('config'))}</h2>${itens.map(([alvo, ic, rotulo], i) => `<button type="button" class="config-item${i === 0 ? ' ativo' : ''}" data-config-ir="${escaparDoAppNovo(alvo)}">${ic ? `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-${ic}"></use></svg>` : '<span class="config-ponto" aria-hidden="true"></span>'}<span>${escaparDoAppNovo(rotulo)}</span></button>`).join('')}`;
  menu.onclick = (e) => {
    const b = e.target.closest('[data-config-ir]');
    if (!b) return;
    const alvo = b.dataset.configIr;
    menu.querySelectorAll('.config-item').forEach((x) => x.classList.toggle('ativo', x === b));
    if (alvo === 'perfis') { document.body.classList.remove('vendo-config'); if (typeof abrirConfiguracoesDePerfis === 'function') abrirConfiguracoesDePerfis(); return; }
    if (alvo === 'ajuda' || alvo === 'sobre') { document.body.classList.remove('vendo-config'); const n = document.getElementById(alvo === 'ajuda' ? 'nav-suporte' : 'nav-sobre'); if (n) n.click(); return; }
    mostrarSecaoDaConfig(caixa, alvo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const existe = secaoDaConfigAtual === 'conta' || !!caixa.querySelector(secaoDaConfigAtual);
  mostrarSecaoDaConfig(caixa, existe ? secaoDaConfigAtual : 'conta');
}

let abrindoConfiguracoes = false;
function abrirConfiguracoesNovas() {
  const menuDaConta = document.getElementById('conta-menu');
  if (menuDaConta) menuDaConta.classList.remove('aberto');
  abrindoConfiguracoes = true;
  secaoDaConfigAtual = 'conta';
  document.body.classList.add('vendo-config');
  const botao = document.getElementById('conta-menu-perfil');
  if (botao) botao.click();
  abrindoConfiguracoes = false;
  document.body.classList.add('vendo-config');
  setTimeout(montarMenuDasConfiguracoes, 80);
  setTimeout(montarMenuDasConfiguracoes, 700);
}

function colocarBotaoDeConfiguracoesNoPerfil() {
  const acoes = document.querySelector('#meu-perfil-cabecalho .perfil-acoes');
  if (!acoes || acoes.querySelector('.meu-perfil-config-botao')) return;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'perfil-acao meu-perfil-config-botao';
  b.innerHTML = `<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg><span>${escaparDoAppNovo(textoDo140('config'))}</span>`;
  b.addEventListener('click', abrirConfiguracoesNovas);
  acoes.appendChild(b);
}

function iniciarPartesNovasDo140() {
  if (epocaDeNatal() && preferenciaLigada('lumina-sancti-sem-enfeites-natal')) document.body.classList.add('natal');
  if (typeof iconeCoracao === 'function') {
    iconeCoracao = function (preenchido) { return preenchido ? MARCADOR_CHEIO : MARCADOR_VAZIO; };
    document.querySelectorAll('.btn-favorito').forEach((b) => { b.innerHTML = iconeCoracao(b.classList.contains('favorito-ativo')); });
    document.querySelectorAll('[data-filter="favoritos"] > svg').forEach((svg) => { svg.outerHTML = MARCADOR_VAZIO.replace('<svg ', '<svg class="icone" '); });
  }
  if (typeof showDetail === 'function' && !showDetail.doApp140) {
    const original = showDetail;
    showDetail = function (id) {
      const resposta = original.apply(this, arguments);
      setTimeout(() => montarHeroiDoSanto(id), 0);
      setTimeout(() => montarHeroiDoSanto(id), 400);
      return resposta;
    };
    showDetail.doApp140 = true;
  }
  const config = document.getElementById('conta-menu-config-perfis');
  if (config) config.addEventListener('click', (e) => { e.stopImmediatePropagation(); e.preventDefault(); abrirConfiguracoesNovas(); }, true);
  const meuPerfil = document.getElementById('conta-menu-perfil');
  if (meuPerfil) meuPerfil.addEventListener('click', () => { if (!abrindoConfiguracoes) document.body.classList.remove('vendo-config'); }, true);
  const cabecalho = document.getElementById('meu-perfil-cabecalho');
  if (cabecalho && typeof MutationObserver !== 'undefined') new MutationObserver(() => { colocarBotaoDeConfiguracoesNoPerfil(); colocarBotaoDeSairNoPerfil(); if (document.body.classList.contains('vendo-config')) montarMenuDasConfiguracoes(); }).observe(cabecalho, { childList: true });
  if (typeof MutationObserver !== 'undefined') new MutationObserver(() => {
    const vista = document.body.dataset.vista || '';
    if (vista && vista !== 'view-perfil') document.body.classList.remove('vendo-config');
    if (vista && vista !== 'view-detail') document.body.classList.remove('santo-novo');
    enfeitarNatal();
  }).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
  enfeitarNatal();
  setTimeout(enfeitarNatal, 1500);
  iniciarPartesNovasDo141();
}

const PAGINAS_VESTIDAS = {
  'view-trilhas': 'francisco-assis', 'view-jogos': 'joana-darc', 'view-oracoes': 'teresa-avila', 'view-terco': 'domingos-gusmao',
  'view-novenas': 'sagrada-familia', 'view-leitura': 'jeronimo', 'view-exame': 'inacio-loyola', 'view-pedidos': 'rita-cassia',
  'view-intencoes': 'teresinha', 'view-padroeiro': 'antonio-padua', 'view-dormir': 'anjos-guarda', 'view-advento': 'gabriel',
  'view-cursos': 'tomas-aquino', 'view-cenaculos': 'pedro-paulo-apostolos', 'view-comunidade': 'filipe-neri', 'view-ranking': 'joana-darc',
  'view-suporte': 'dulce-pobres', 'view-sobre': 'joao-paulo-ii',
};

const ESTILOS_DAS_PAGINAS = {
  'view-trilhas': ['quadro'], 'view-jogos': ['quadro'], 'view-novenas': ['quadro'],
  'view-leitura': ['tela'], 'view-oracoes': ['tela'], 'view-cursos': ['tela'], 'view-suporte': ['tela'],
  'view-terco': ['centro', 'terco', '#3f6fd8'], 'view-intencoes': ['centro', 'vela', '#e08a2c'], 'view-exame': ['centro', 'pomba', '#7a4fd0'],
  'view-pedidos': ['centro', 'vela', '#d0507a'], 'view-dormir': ['centro', 'estrela', '#3b4aa8'], 'view-advento': ['centro', 'coroa', '#7d3cc4'],
  'view-ranking': ['centro', 'trofeu', '#d9a93a'], 'view-sobre': ['centro', 'estrela', '#d9a93a'],
  'view-padroeiro': ['mosaico'], 'view-cenaculos': ['mosaico'], 'view-comunidade': ['mosaico'],
};
const MOSAICO_DAS_PAGINAS = ['padre-pio', 'teresinha', 'francisco-assis', 'antonio-padua', 'rita-cassia', 'carlo-acutis', 'joana-darc', 'agostinho', 'jose', 'teresa-calcuta', 'joao-paulo-ii', 'miguel', 'dulce-pobres', 'maximiliano-kolbe', 'bernadete', 'faustina', 'clara-assis', 'tomas-aquino', 'monica', 'sebastiao', 'catarina-sena', 'inacio-loyola', 'bento-nursia', 'cecilia'];

function htmlDoHeroiDaPagina(id, santo) {
  const [estilo, icone, cor] = ESTILOS_DAS_PAGINAS[id] || ['quadro'];
  const imagem = pinturaDoAppNovo(santo, true);
  if (estilo === 'centro') {
    return { classe: `ph-centro`, cor, html: `<div class="ph-fundo ph-fundo-cor" aria-hidden="true"></div><div class="ph-conteudo"><div class="ph-esquerda"><span class="ph-emblema" aria-hidden="true"><svg class="icone" viewBox="0 0 24 24"><use href="#icone-${icone}"></use></svg></span><h1 class="ph-titulo"></h1></div></div>` };
  }
  if (estilo === 'mosaico') {
    const fotos = MOSAICO_DAS_PAGINAS.map((x) => pinturaDoAppNovo(x)).filter(Boolean);
    const lista = fotos.concat(fotos).slice(0, 28).map((src) => `<img src="${escaparDoAppNovo(src)}" alt="" decoding="async">`).join('');
    return { classe: 'ph-mosaico', html: `<div class="ph-fundo ph-fundo-mosaico" aria-hidden="true"><div class="ph-mosaico-grade">${lista}</div></div><div class="ph-conteudo"><div class="ph-esquerda"><h1 class="ph-titulo"></h1></div></div>` };
  }
  if (estilo === 'tela') {
    return { classe: 'ph-tela', html: `<div class="ph-fundo ph-fundo-tela" aria-hidden="true">${imagem ? `<img src="${escaparDoAppNovo(imagem)}" alt="">` : ''}</div><div class="ph-conteudo"><div class="ph-esquerda"><h1 class="ph-titulo"></h1></div></div>` };
  }
  return { classe: 'ph-quadro-estilo', html: `<div class="ph-fundo" aria-hidden="true">${imagem ? `<img src="${escaparDoAppNovo(imagem)}" alt="">` : ''}</div><div class="ph-conteudo"><div class="ph-esquerda"><h1 class="ph-titulo"></h1></div>${imagem ? `<figure class="ph-quadro" aria-hidden="true"><img src="${escaparDoAppNovo(imagem)}" alt=""></figure>` : ''}</div>` };
}

function tituloDaPagina(tela) {
  const candidatos = [...tela.querySelectorAll('.section-title, .trilhas-titulo, h2')].filter((h) => !h.closest('.pagina-heroi') && !h.closest('.vit-fileira') && h.textContent.trim().length > 1);
  return candidatos[0] || null;
}

function vestirPagina(id) {
  const tela = document.getElementById(id);
  const santo = PAGINAS_VESTIDAS[id];
  if (!tela || !santo) return;
  const titulo = tituloDaPagina(tela);
  let heroi = tela.querySelector(':scope > .pagina-heroi');
  if (!heroi) {
    heroi = document.createElement('div');
    const feito = htmlDoHeroiDaPagina(id, santo);
    heroi.className = `pagina-heroi ${feito.classe}`;
    if (feito.cor) heroi.style.setProperty('--cor-da-pagina', feito.cor);
    heroi.innerHTML = feito.html;
    tela.prepend(heroi);
  }
  const caixa = heroi.querySelector('.ph-esquerda');
  const voltar = tela.querySelector('.btn-back:not(.pagina-heroi .btn-back)');
  if (voltar && caixa && !caixa.contains(voltar)) caixa.prepend(voltar);
  const h1 = heroi.querySelector('.ph-titulo');
  if (titulo) {
    titulo.classList.add('titulo-no-heroi');
    if (h1.textContent !== titulo.textContent.trim()) h1.textContent = titulo.textContent.trim();
  }
  if (document.body.classList.contains('natal')) colocarNeve(heroi);
}

function vestirPaginaAtual() {
  const vista = document.body.dataset.vista || '';
  if (!PAGINAS_VESTIDAS[vista]) return;
  vestirPagina(vista);
  setTimeout(() => vestirPagina(vista), 350);
  setTimeout(() => vestirPagina(vista), 1200);
}

function iniciarPartesNovasDo141() {
  setTimeout(iniciarPartesDo144, 0);
  iniciarAdventoRoxo();
  iniciarPartesDo142();
  aplicarNeveDoSite();
  aplicarPreferenciasDoSite();
  iniciarFileirasDasPaginas();
  if (typeof MutationObserver !== 'undefined') new MutationObserver(vestirPaginaAtual).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
  vestirPaginaAtual();
  if (document.body.classList.contains('natal')) {
    const vitrine = document.getElementById('vitrine');
    if (vitrine && !vitrine.querySelector('.bolas-de-natal')) vitrine.insertAdjacentHTML('beforeend', '<div class="bolas-de-natal" aria-hidden="true"><i style="--x:6%;--h:70px;--c:#d1263b"></i><i style="--x:11%;--h:120px;--c:#f0cf7a"></i><i style="--x:16%;--h:46px;--c:#2f8a4a"></i><i style="--x:84%;--h:56px;--c:#2f8a4a"></i><i style="--x:89%;--h:110px;--c:#d1263b"></i><i style="--x:94%;--h:74px;--c:#f0cf7a"></i></div>');
  }
}

const TEXTOS_DAS_FILEIRAS_DAS_PAGINAS = {
  pt: { contraLumina: 'Contra a Lumina', pequeninos: 'Para os pequeninos', criancas: 'Para crianças', jovens: 'Para jovens e adultos', todasTrilhas: 'Todas as trilhas' },
  en: { contraLumina: 'Against Lumina', pequeninos: 'For the little ones', criancas: 'For kids', jovens: 'For teens and adults', todasTrilhas: 'All trails' },
  es: { contraLumina: 'Contra Lumina', pequeninos: 'Para los pequeñitos', criancas: 'Para niños', jovens: 'Para jóvenes y adultos', todasTrilhas: 'Todos los senderos' },
};

function textoDasFileirasDasPaginas(chave) {
  const idioma = (typeof idiomaAtual !== 'undefined' && TEXTOS_DAS_FILEIRAS_DAS_PAGINAS[idiomaAtual]) ? idiomaAtual : 'pt';
  return TEXTOS_DAS_FILEIRAS_DAS_PAGINAS[idioma][chave] || TEXTOS_DAS_FILEIRAS_DAS_PAGINAS.pt[chave];
}

function cartaoDeJogoDaPagina(j, i) {
  const nome = j.id === 'xadrez' && typeof textoDaVitrine === 'function' ? textoDaVitrine('xadrez') : (typeof textoDoJogo === 'function' ? textoDoJogo(j.nome) : j.nome);
  const capa = j.id === 'xadrez' || j.id === 'damas'
    ? `<img src="capas/${j.id}-pequena.webp" alt="" loading="lazy" decoding="async">`
    : `<span class="vit-jogo-arte" style="--cor:${escaparDoAppNovo(j.cor || '#f0cf7a')}"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-${escaparDoAppNovo(j.icone || 'estrela')}"></use></svg></span>`;
  return `<button type="button" class="vit-cartao vit-cartao-jogo" style="--i:${i}" data-pagina-jogo="${escaparDoAppNovo(j.id)}">${capa}<strong>${escaparDoAppNovo(nome)}</strong></button>`;
}

function htmlDasFileirasDeJogosDaPagina() {
  if (typeof JOGOS === 'undefined' || typeof htmlDaFileira !== 'function') return '';
  const infantil = document.body.classList.contains('modo-kids');
  const grupos = [
    ['contraLumina', (j) => j.contraIa || j.destaque || j.comIa],
    ['pequeninos', (j) => (j.idades || []).includes('pequeninos')],
    ['criancas', (j) => (j.idades || []).some((x) => x === 'ate7' || x === '8a12')],
    ['jovens', (j) => (j.idades || []).some((x) => x === '13a17' || x === 'adultos')],
  ];
  return grupos.map(([chave, filtro]) => {
    if (infantil && (chave === 'jovens' || chave === 'contraLumina')) return '';
    const cartoes = JOGOS.filter(filtro).map(cartaoDeJogoDaPagina);
    return htmlDaFileira(textoDasFileirasDasPaginas(chave), cartoes).replace('class="vit-fileira"', 'class="vit-fileira vit-continue vit-jogos visivel"');
  }).join('');
}

function colocarFileirasNaPagina(id) {
  const tela = document.getElementById(id);
  if (!tela) return;
  const heroi = tela.querySelector(':scope > .pagina-heroi');
  if (!heroi) return;
  let lugar = tela.querySelector(':scope > .pagina-fileiras');
  const montar = () => {
    if (id === 'view-jogos') return htmlDasFileirasDeJogosDaPagina();
    if (id === 'view-trilhas' && typeof htmlDaFileiraDeTrilhas === 'function') return htmlDaFileiraDeTrilhas().replace(/class="vit-fileira-titulo">[^<]*</, `class="vit-fileira-titulo">${escaparDoAppNovo(textoDasFileirasDasPaginas('todasTrilhas'))}<`).replace(/<button type="button" class="vit-ver-todos"[\s\S]*?<\/button>/, '').replace('class="vit-fileira ', 'class="vit-fileira visivel ');
    return '';
  };
  const html = montar();
  if (!html) return;
  if (!lugar) {
    lugar = document.createElement('div');
    lugar.className = 'vitrine-fileiras pagina-fileiras';
    heroi.after(lugar);
    lugar.addEventListener('click', (e) => {
      const rolar = e.target.closest('[data-vit-rolar]');
      if (rolar) { const t = rolar.parentElement.querySelector('.vit-trilho'); if (t) t.scrollBy({ left: Number(rolar.dataset.vitRolar) * t.clientWidth * 0.85, behavior: 'smooth' }); return; }
      const jogo = e.target.closest('[data-pagina-jogo]');
      if (jogo && typeof comecarJogo === 'function') { comecarJogo(jogo.dataset.paginaJogo); return; }
      const acao = e.target.closest('[data-vit-acao]');
      if (acao && typeof abrirAcaoDaVitrine === 'function') abrirAcaoDaVitrine(acao.dataset.vitAcao);
    });
    if (typeof ligarArrasteDasFileiras === 'function') ligarArrasteDasFileiras(lugar);
  }
  if (lugar.dataset.html !== html) { lugar.innerHTML = html; lugar.dataset.html = html; }
}

function marcarJogoAberto() {
  const tela = document.getElementById('view-jogos');
  const lugar = document.getElementById('jogos-container');
  if (!tela || !lugar) return;
  const aberto = lugar.childElementCount > 0 && !lugar.querySelector('.jogos-grade');
  if (aberto === tela.classList.contains('jogando')) return;
  tela.classList.toggle('jogando', aberto);
  if (aberto) window.scrollTo({ top: 0, behavior: 'auto' });
}

function colocarFileirasNaPaginaAtual() {
  const vista = document.body.dataset.vista || '';
  if (vista !== 'view-jogos' && vista !== 'view-trilhas') return;
  setTimeout(() => colocarFileirasNaPagina(vista), 380);
  setTimeout(() => colocarFileirasNaPagina(vista), 1300);
}

function iniciarFileirasDasPaginas() {
  const jogos = document.getElementById('jogos-container');
  if (jogos && typeof MutationObserver !== 'undefined') new MutationObserver(marcarJogoAberto).observe(jogos, { childList: true });
  marcarJogoAberto();
  if (typeof MutationObserver !== 'undefined') new MutationObserver(colocarFileirasNaPaginaAtual).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
  colocarFileirasNaPaginaAtual();
}

const TEXTOS_DAS_ANIMACOES = {
  pt: { titulo: 'Animações e Natal', entrada: 'Animação de entrada', entradaSub: 'Assistir de novo à estrela e ao nome escrito', assistir: 'Assistir', neve: 'Neve caindo', neveSub: 'Flocos de neve em todo o site', enfeites: 'Enfeites de Natal', enfeitesSub: 'Pisca-pisca, bolas, bengalinhas e a fileira de Natal' },
  en: { titulo: 'Animations and Christmas', entrada: 'Opening animation', entradaSub: 'Watch the star and the written name again', assistir: 'Watch', neve: 'Falling snow', neveSub: 'Snowflakes across the site', enfeites: 'Christmas decorations', enfeitesSub: 'Lights, ornaments, candy canes and the Christmas row' },
  es: { titulo: 'Animaciones y Navidad', entrada: 'Animación de entrada', entradaSub: 'Ver de nuevo la estrella y el nombre escrito', assistir: 'Ver', neve: 'Nieve cayendo', neveSub: 'Copos de nieve en todo el sitio', enfeites: 'Adornos de Navidad', enfeitesSub: 'Luces, bolas, bastones y la fila de Navidad' },
};

function textoDasAnimacoes(chave) {
  const idioma = (typeof idiomaAtual !== 'undefined' && TEXTOS_DAS_ANIMACOES[idiomaAtual]) ? idiomaAtual : 'pt';
  return TEXTOS_DAS_ANIMACOES[idioma][chave] || TEXTOS_DAS_ANIMACOES.pt[chave];
}

function preferenciaLigada(chave) {
  try { return localStorage.getItem(chave) !== '1'; } catch (e) { return true; }
}

function guardarPreferencia(chave, ligada) {
  try { if (ligada) localStorage.removeItem(chave); else localStorage.setItem(chave, '1'); } catch (e) { }
}

function aplicarNeveDoSite() {
  const principal = document.querySelector('main');
  if (principal && !document.getElementById('montanhas-de-neve')) principal.insertAdjacentHTML('beforeend', '<div id="montanhas-de-neve" class="montanhas-de-neve" aria-hidden="true"></div>');
  const ligada = document.body.classList.contains('natal') && preferenciaLigada('lumina-sancti-sem-neve');
  document.body.classList.toggle('sem-neve', !preferenciaLigada('lumina-sancti-sem-neve'));
  let neve = document.getElementById('neve-do-site');
  if (ligada && !neve) {
    neve = document.createElement('div');
    neve.id = 'neve-do-site';
    neve.className = 'neve-natal neve-do-site';
    neve.setAttribute('aria-hidden', 'true');
    document.body.appendChild(neve);
  } else if (!ligada && neve) neve.remove();
}

function montarSecaoDasAnimacoes(caixa) {
  const conta = caixa.querySelector('.meu-perfil-conta');
  if (!conta) return;
  let secao = document.getElementById('config-animacoes');
  if (!secao) {
    secao = document.createElement('section');
    secao.className = 'perfil-secao config-animacoes';
    secao.id = 'config-animacoes';
    conta.before(secao);
    secao.addEventListener('click', (e) => {
      const b = e.target.closest('[data-animacao]');
      if (!b) return;
      const tipo = b.dataset.animacao;
      if (tipo === 'entrada') { try { sessionStorage.setItem('lumina-sancti-rever-entrada', '1'); } catch (erro) { } window.location.reload(); return; }
      if (tipo === 'advento') alternarAdventoRoxo();
      if (tipo === 'neve') { guardarPreferencia('lumina-sancti-sem-neve', !preferenciaLigada('lumina-sancti-sem-neve')); aplicarNeveDoSite(); }
      if (tipo === 'enfeites') {
        const ligar = !preferenciaLigada('lumina-sancti-sem-enfeites-natal');
        guardarPreferencia('lumina-sancti-sem-enfeites-natal', ligar);
        document.body.classList.toggle('natal', ligar && epocaDeNatal());
        aplicarNeveDoSite();
        if (typeof montarVitrine === 'function') montarVitrine();
        if (ligar) enfeitarNatal();
      }
      montarSecaoDasAnimacoes(caixa);
    });
  }
  const neve = preferenciaLigada('lumina-sancti-sem-neve');
  const enfeites = preferenciaLigada('lumina-sancti-sem-enfeites-natal');
  const linha = (tipo, titulo, sub, direita) => `<button type="button" class="ajuste config-chave" data-animacao="${tipo}"><span class="ajuste-textos"><strong>${escaparDoAppNovo(titulo)}</strong><small>${escaparDoAppNovo(sub)}</small></span>${direita}</button>`;
  const roxo = typeof adventoRoxoDisponivel === 'function' && adventoRoxoDisponivel() ? linha('advento', textoDoAdventoRoxo('titulo'), textoDoAdventoRoxo('sub'), `<span class="chave-visual${typeof temaDoAdventoLigado === 'function' && temaDoAdventoLigado() ? ' ligada' : ''}"></span>`) : '';
  secao.innerHTML = `<h4 class="perfil-secao-titulo">${escaparDoAppNovo(textoDasAnimacoes('titulo'))}</h4>
    <div class="ajustes-lista">${roxo}
      ${linha('entrada', textoDasAnimacoes('entrada'), textoDasAnimacoes('entradaSub'), `<span class="config-acao-ouro">${escaparDoAppNovo(textoDasAnimacoes('assistir'))}</span>`)}
      ${linha('neve', textoDasAnimacoes('neve'), textoDasAnimacoes('neveSub'), `<span class="chave-visual${neve ? ' ligada' : ''}"></span>`)}
      ${linha('enfeites', textoDasAnimacoes('enfeites'), textoDasAnimacoes('enfeitesSub'), `<span class="chave-visual${enfeites ? ' ligada' : ''}"></span>`)}
    </div>`;
}

let secaoDaConfigAtual = 'conta';
function secoesDaConfig(caixa) {
  return [...caixa.querySelectorAll('.meu-perfil-config-titulo ~ .perfil-secao, .config-som, .config-animacoes, .config-mais, .meu-perfil-conta')];
}

function mostrarSecaoDaConfig(caixa, alvo) {
  secaoDaConfigAtual = alvo;
  const destino = alvo === 'conta' ? caixa.querySelector('.meu-perfil-conta') : caixa.querySelector(alvo);
  secoesDaConfig(caixa).forEach((s) => {
    const mostrar = s === destino;
    s.classList.toggle('config-escondida', !mostrar);
    if (mostrar) { s.classList.remove('config-entrando'); void s.offsetWidth; s.classList.add('config-entrando'); }
  });
  caixa.querySelectorAll('.config-item').forEach((x) => x.classList.toggle('ativo', x.dataset.configIr === alvo));
}

const TEXTOS_DAS_CONFIGS_MAIS = {
  pt: { reproducao: 'Reprodução', destaque: 'Destaque do início passando sozinho', destaqueSub: 'Os santos e joguinhos do banner trocam a cada 5 segundos', dados: 'Dados e armazenamento', economia: 'Economia de dados', economiaSub: 'Não toca vídeos de fundo e carrega menos imagens grandes', historico: 'Histórico de pesquisa', historicoSub: 'Apaga as pesquisas recentes deste aparelho', limpar: 'Limpar', limpo: 'Limpo', espaco: 'Liberar espaço e atualizar', espacoSub: 'Apaga os arquivos guardados e baixa tudo de novo', atualizar: 'Atualizar', app: 'Sobre o aplicativo', versao: 'Versão instalada', procurar: 'Procurar atualização', procurarSub: 'Confere se tem uma versão nova do Lumina Sancti', procurarBotao: 'Procurar', emDia: 'Em dia' },
  en: { reproducao: 'Playback', destaque: 'Home banner plays by itself', destaqueSub: 'Saints and games in the banner change every 5 seconds', dados: 'Data and storage', economia: 'Data saver', economiaSub: 'No background videos and fewer large images', historico: 'Search history', historicoSub: 'Deletes recent searches on this device', limpar: 'Clear', limpo: 'Cleared', espaco: 'Free up space and update', espacoSub: 'Deletes saved files and downloads everything again', atualizar: 'Update', app: 'About the app', versao: 'Installed version', procurar: 'Check for updates', procurarSub: 'Checks if there is a new version of Lumina Sancti', procurarBotao: 'Check', emDia: 'Up to date' },
  es: { reproducao: 'Reproducción', destaque: 'Destacado del inicio pasando solo', destaqueSub: 'Los santos y juegos del banner cambian cada 5 segundos', dados: 'Datos y almacenamiento', economia: 'Ahorro de datos', economiaSub: 'Sin videos de fondo y menos imágenes grandes', historico: 'Historial de búsqueda', historicoSub: 'Borra las búsquedas recientes de este dispositivo', limpar: 'Borrar', limpo: 'Borrado', espaco: 'Liberar espacio y actualizar', espacoSub: 'Borra los archivos guardados y descarga todo de nuevo', atualizar: 'Actualizar', app: 'Sobre la aplicación', versao: 'Versión instalada', procurar: 'Buscar actualización', procurarSub: 'Revisa si hay una versión nueva de Lumina Sancti', procurarBotao: 'Buscar', emDia: 'Al día' },
};

function textoDasConfigsMais(chave) {
  const idioma = (typeof idiomaAtual !== 'undefined' && TEXTOS_DAS_CONFIGS_MAIS[idiomaAtual]) ? idiomaAtual : 'pt';
  return TEXTOS_DAS_CONFIGS_MAIS[idioma][chave] || TEXTOS_DAS_CONFIGS_MAIS.pt[chave];
}

function aplicarPreferenciasDoSite() {
  document.body.classList.toggle('economia-de-dados', !preferenciaLigada('lumina-sancti-economia-dados'));
}

async function versaoInstaladaDoApp() {
  try {
    const nomes = typeof caches !== 'undefined' ? await caches.keys() : [];
    const lista = nomes.filter((n) => /^lumina-sancti-\d+\.\d+\.\d+$/.test(n)).map((n) => n.replace('lumina-sancti-', ''));
    lista.sort((p, q) => { const x = p.split('.').map(Number); const y = q.split('.').map(Number); return (y[0] - x[0]) || (y[1] - x[1]) || (y[2] - x[2]); });
    return lista[0] || '';
  } catch (e) { return ''; }
}

function montarSecoesDeConfigMais(caixa) {
  const conta = caixa.querySelector('.meu-perfil-conta');
  if (!conta) return;
  const criar = (id) => {
    let s = document.getElementById(id);
    if (!s) { s = document.createElement('section'); s.id = id; s.className = 'perfil-secao config-mais'; conta.before(s); }
    return s;
  };
  const linha = (acao, titulo, sub, direita) => `<button type="button" class="ajuste config-chave" data-config-mais="${acao}"><span class="ajuste-textos"><strong>${escaparDoAppNovo(titulo)}</strong>${sub ? `<small>${escaparDoAppNovo(sub)}</small>` : ''}</span>${direita}</button>`;
  const chave = (ligada) => `<span class="chave-visual${ligada ? ' ligada' : ''}"></span>`;
  const botao = (texto) => `<span class="config-acao-ouro">${escaparDoAppNovo(texto)}</span>`;
  const reproducao = criar('config-reproducao');
  reproducao.innerHTML = `<h4 class="perfil-secao-titulo">${escaparDoAppNovo(textoDasConfigsMais('reproducao'))}</h4><div class="ajustes-lista">${linha('destaque', textoDasConfigsMais('destaque'), textoDasConfigsMais('destaqueSub'), chave(preferenciaLigada('lumina-sancti-sem-destaque-sozinho')))}</div>`;
  const dados = criar('config-dados');
  dados.innerHTML = `<h4 class="perfil-secao-titulo">${escaparDoAppNovo(textoDasConfigsMais('dados'))}</h4><div class="ajustes-lista">${linha('economia', textoDasConfigsMais('economia'), textoDasConfigsMais('economiaSub'), chave(!preferenciaLigada('lumina-sancti-economia-dados')))}${linha('historico', textoDasConfigsMais('historico'), textoDasConfigsMais('historicoSub'), botao(textoDasConfigsMais('limpar')))}${linha('espaco', textoDasConfigsMais('espaco'), textoDasConfigsMais('espacoSub'), botao(textoDasConfigsMais('atualizar')))}</div>`;
  const app = criar('config-app');
  if (!app.dataset.montada) {
    app.dataset.montada = '1';
    app.innerHTML = `<h4 class="perfil-secao-titulo">${escaparDoAppNovo(textoDasConfigsMais('app'))}</h4><div class="ajustes-lista">${linha('nada', textoDasConfigsMais('versao'), '', '<span class="config-versao" translate="no">…</span>')}${linha('procurar', textoDasConfigsMais('procurar'), textoDasConfigsMais('procurarSub'), botao(textoDasConfigsMais('procurarBotao')))}</div>`;
    versaoInstaladaDoApp().then((v) => { const lugar = app.querySelector('.config-versao'); if (lugar) lugar.textContent = v || '—'; });
  }
  [reproducao, dados, app].forEach((s) => {
    if (s.dataset.ligada) return;
    s.dataset.ligada = '1';
    s.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-config-mais]');
      if (!b) return;
      const acao = b.dataset.configMais;
      if (acao === 'destaque') {
        const ligar = !preferenciaLigada('lumina-sancti-sem-destaque-sozinho');
        guardarPreferencia('lumina-sancti-sem-destaque-sozinho', ligar);
        if (typeof vitrine !== 'undefined') { vitrine.parado = !ligar; if (ligar && typeof agendarVitrine === 'function') agendarVitrine(); else clearTimeout(vitrine.relogio); }
      } else if (acao === 'economia') {
        guardarPreferencia('lumina-sancti-economia-dados', !preferenciaLigada('lumina-sancti-economia-dados'));
        aplicarPreferenciasDoSite();
      } else if (acao === 'historico') {
        try { localStorage.removeItem('lumina-sancti-buscas-recentes'); } catch (erro) { }
        const alvo = b.querySelector('.config-acao-ouro'); if (alvo) alvo.textContent = textoDasConfigsMais('limpo');
        return;
      } else if (acao === 'espaco') {
        try { if (typeof caches !== 'undefined') { const nomes = await caches.keys(); await Promise.all(nomes.map((n) => caches.delete(n))); } } catch (erro) { }
        window.location.reload();
        return;
      } else if (acao === 'procurar') {
        const alvo = b.querySelector('.config-acao-ouro');
        try { const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (reg) await reg.update(); } catch (erro) { }
        if (alvo) alvo.textContent = textoDasConfigsMais('emDia');
        return;
      } else return;
      montarSecoesDeConfigMais(caixa);
    });
  });
}

const TEXTOS_DA_LISTA_DE_MUSICAS = {
  pt: { titulo: 'Música', tocar: 'Tocar', parar: 'Parar', volume: 'Volume', classicas: 'Clássicas', originais: 'Do Lumina Sancti' },
  en: { titulo: 'Music', tocar: 'Play', parar: 'Stop', volume: 'Volume', classicas: 'Classical', originais: 'Lumina Sancti originals' },
  es: { titulo: 'Música', tocar: 'Tocar', parar: 'Parar', volume: 'Volumen', classicas: 'Clásicas', originais: 'De Lumina Sancti' },
};

function textoDaListaDeMusicas(chave) {
  const idioma = (typeof idiomaAtual !== 'undefined' && TEXTOS_DA_LISTA_DE_MUSICAS[idiomaAtual]) ? idiomaAtual : 'pt';
  return TEXTOS_DA_LISTA_DE_MUSICAS[idioma][chave] || TEXTOS_DA_LISTA_DE_MUSICAS.pt[chave];
}

function tocarFaixaDoTopo(id) {
  if (typeof musicaDosJogos === 'undefined' || typeof tocarMusicaDosJogos !== 'function') return;
  try { localStorage.setItem('lumina-sancti-musica-no-site', '1'); } catch (e) { }
  if (typeof salvarPreferenciasDaMusicaDosJogos === 'function') salvarPreferenciasDaMusicaDosJogos({ ligada: true, faixa: id });
  musicaDosJogos.ativa = true;
  if (musicaDosJogos.tocando && typeof pararMusicaDosJogos === 'function') pararMusicaDosJogos();
  tocarMusicaDosJogos(id);
  atualizarBotaoDaMusicaDoTopo();
}

function desenharListaDeMusicas(painel) {
  if (typeof FAIXAS_DOS_JOGOS === 'undefined') return;
  const pref = typeof preferenciasDaMusicaDosJogos === 'function' ? preferenciasDaMusicaDosJogos() : { faixa: '', volume: 0.8 };
  const tocando = typeof musicaDosJogos !== 'undefined' && musicaDosJogos.tocando;
  const atual = tocando && musicaDosJogos.faixa ? musicaDosJogos.faixa.id : pref.faixa;
  const classicas = typeof FAIXAS_CLASSICAS_DA_MUSICA !== 'undefined' ? FAIXAS_CLASSICAS_DA_MUSICA : [];
  const item = (f) => `<button type="button" class="musica-item${f.id === atual ? ' atual' : ''}${f.id === atual && tocando ? ' tocando' : ''}" data-faixa="${escaparDoAppNovo(f.id)}"><span class="musica-item-icone" aria-hidden="true">${f.id === atual && tocando ? '<span class="ondas"><i></i><i></i><i></i></span>' : '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>'}</span><span class="musica-item-textos"><b>${escaparDoAppNovo(typeof textoDoJogo === 'function' ? textoDoJogo(f.nome) : f.nome)}</b><small>${escaparDoAppNovo(f.autor || f.estilo || '')}</small></span></button>`;
  const grupo = (titulo, lista) => lista.length ? `<p class="musica-grupo">${escaparDoAppNovo(titulo)}</p>${lista.map(item).join('')}` : '';
  const originais = FAIXAS_DOS_JOGOS.filter((f) => !classicas.includes(f));
  painel.innerHTML = `<div class="musica-topo"><b>${escaparDoAppNovo(textoDaListaDeMusicas('titulo'))}</b><button type="button" class="musica-liga${tocando ? ' ligada' : ''}" data-musica-liga>${escaparDoAppNovo(textoDaListaDeMusicas(tocando ? 'parar' : 'tocar'))}</button></div>
    <label class="musica-volume"><span>${escaparDoAppNovo(textoDaListaDeMusicas('volume'))}</span><input type="range" min="0" max="100" value="${Math.round((Number(pref.volume) || 0) * 100)}" data-musica-volume></label>
    <div class="musica-lista">${grupo(textoDaListaDeMusicas('classicas'), classicas)}${grupo(textoDaListaDeMusicas('originais'), originais)}</div>`;
}

function fecharListaDeMusicas() {
  const painel = document.getElementById('lista-de-musicas');
  if (painel) painel.remove();
  document.removeEventListener('click', fecharListaAoClicarFora, true);
}

function fecharListaAoClicarFora(e) {
  const painel = document.getElementById('lista-de-musicas');
  if (!painel) return;
  if (painel.contains(e.target) || e.target.closest('#musica-topo-btn')) return;
  fecharListaDeMusicas();
}

function abrirListaDeMusicas(e) {
  if (e) { e.preventDefault(); e.stopImmediatePropagation(); }
  if (document.getElementById('lista-de-musicas')) { fecharListaDeMusicas(); return; }
  const botao = document.getElementById('musica-topo-btn');
  const painel = document.createElement('div');
  painel.id = 'lista-de-musicas';
  painel.className = 'lista-de-musicas';
  painel.setAttribute('role', 'dialog');
  desenharListaDeMusicas(painel);
  document.body.appendChild(painel);
  if (botao) {
    const r = botao.getBoundingClientRect();
    painel.style.top = `${Math.round(r.bottom + 10)}px`;
    painel.style.right = `${Math.max(10, Math.round(window.innerWidth - r.right - 60))}px`;
  }
  painel.addEventListener('click', (ev) => {
    const faixa = ev.target.closest('[data-faixa]');
    if (faixa) { tocarFaixaDoTopo(faixa.dataset.faixa); setTimeout(() => desenharListaDeMusicas(painel), 120); return; }
    if (ev.target.closest('[data-musica-liga]')) { alternarMusicaDoTopo(); setTimeout(() => desenharListaDeMusicas(painel), 120); }
  });
  painel.addEventListener('input', (ev) => {
    if (!ev.target.matches('[data-musica-volume]')) return;
    const volume = Number(ev.target.value) / 100;
    if (typeof salvarPreferenciasDaMusicaDosJogos === 'function') salvarPreferenciasDaMusicaDosJogos({ volume });
    if (typeof musicaDosJogos !== 'undefined' && musicaDosJogos.mestre && typeof volumeDaMusicaDosJogos === 'function') { try { musicaDosJogos.mestre.gain.value = volumeDaMusicaDosJogos(); } catch (erro) { } }
  });
  setTimeout(() => document.addEventListener('click', fecharListaAoClicarFora, true), 0);
  const primeiro = painel.querySelector('.musica-item.atual') || painel.querySelector('.musica-item');
  if (primeiro) setTimeout(() => primeiro.focus({ preventScroll: true }), 30);
}

function colocarLuminaNaBarra() {
  const barra = document.getElementById('barra-app');
  if (!barra || barra.querySelector('[data-destino="lumina-topo"]')) return;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'barra-app-botao barra-app-lumina';
  b.dataset.destino = 'lumina-topo';
  b.innerHTML = `<svg class="icone" viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M50 0 C52 35 65 48 100 50 C65 52 52 65 50 100 C48 65 35 52 0 50 C35 48 48 35 50 0 Z"/></svg><span>Lumina</span>`;
  b.addEventListener('click', () => {
    const atalho = document.getElementById('lumina-btn');
    if (atalho) atalho.click(); else if (typeof mudarDeView === 'function') mudarDeView('view-ia');
  });
  barra.appendChild(b);
}

function iniciarPartesDo142() {
  if (!document.body.dataset.listaDeMusicas) {
    document.body.dataset.listaDeMusicas = '1';
    document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('#musica-topo-btn')) abrirListaDeMusicas(e); }, true);
  }
  colocarLuminaNaBarra();
  if (typeof MutationObserver !== 'undefined') new MutationObserver(() => {
    const b = document.querySelector('.barra-app-lumina');
    if (b) b.classList.toggle('ativo', document.body.dataset.vista === 'view-ia');
  }).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
}

const TEXTOS_DO_ADVENTO_ROXO = {
  pt: { ligar: 'Deixar o site roxo do Advento', desligar: 'Voltar para o dourado', titulo: 'Tema roxo do Advento', sub: 'Todas as telas ficam roxas, menos o início' },
  en: { ligar: 'Turn the site Advent purple', desligar: 'Back to gold', titulo: 'Advent purple theme', sub: 'Every screen turns purple, except home' },
  es: { ligar: 'Poner el sitio morado de Adviento', desligar: 'Volver al dorado', titulo: 'Tema morado de Adviento', sub: 'Todas las pantallas se ponen moradas, menos el inicio' },
};

function textoDoAdventoRoxo(chave) {
  const idioma = (typeof idiomaAtual !== 'undefined' && TEXTOS_DO_ADVENTO_ROXO[idiomaAtual]) ? idiomaAtual : 'pt';
  return TEXTOS_DO_ADVENTO_ROXO[idioma][chave] || TEXTOS_DO_ADVENTO_ROXO.pt[chave];
}

function adventoRoxoDisponivel() {
  return typeof estamosNoAdvento === 'function' && estamosNoAdvento() && window.temaAdventoDaEquipe !== false;
}

function alternarAdventoRoxo() {
  const ligado = typeof temaDoAdventoLigado === 'function' && temaDoAdventoLigado();
  try { localStorage.setItem('lumina-sancti-tema-advento', ligado ? '0' : '1'); } catch (e) { }
  if (typeof aplicarTemaDaPagina === 'function') aplicarTemaDaPagina(document.body.dataset.vista || 'view-home');
  atualizarBotaoDoAdventoRoxo();
}

function atualizarBotaoDoAdventoRoxo() {
  const tela = document.getElementById('view-advento');
  const heroi = tela ? tela.querySelector(':scope > .pagina-heroi .ph-esquerda') : null;
  let botao = document.getElementById('advento-roxo-botao');
  if (!adventoRoxoDisponivel()) { if (botao) botao.remove(); return; }
  if (!botao && heroi) {
    botao = document.createElement('button');
    botao.type = 'button';
    botao.id = 'advento-roxo-botao';
    botao.className = 'advento-roxo-botao';
    botao.addEventListener('click', alternarAdventoRoxo);
    heroi.appendChild(botao);
  }
  if (botao) {
    const ligado = typeof temaDoAdventoLigado === 'function' && temaDoAdventoLigado();
    botao.classList.toggle('ligado', ligado);
    botao.innerHTML = `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-vela"></use></svg><span>${escaparDoAppNovo(textoDoAdventoRoxo(ligado ? 'desligar' : 'ligar'))}</span>`;
  }
}

async function lerTemaAdventoDaEquipe() {
  try {
    if (typeof supabaseCliente === 'undefined' || !supabaseCliente) return;
    const { data } = await supabaseCliente.from('app_config').select('value').eq('key', 'tema_advento').maybeSingle();
    window.temaAdventoDaEquipe = data && data.value === false ? false : true;
  } catch (e) { window.temaAdventoDaEquipe = true; }
  if (typeof aplicarTemaDaPagina === 'function') aplicarTemaDaPagina(document.body.dataset.vista || 'view-home');
  atualizarBotaoDoAdventoRoxo();
}

function iniciarAdventoRoxo() {
  if (typeof MutationObserver !== 'undefined') new MutationObserver(() => { if (document.body.dataset.vista === 'view-advento') setTimeout(atualizarBotaoDoAdventoRoxo, 450); }).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
  setTimeout(lerTemaAdventoDaEquipe, 1500);
}

const CORES_DO_PISCA = ['#ff4d5e', '#ffd36b', '#4ee38a', '#5fb6ff', '#ff8ae0', '#ffa94d'];

function montarPiscaPisca() {
  const barra = document.getElementById('navbar');
  if (!barra) return;
  let pisca = document.getElementById('pisca-pisca');
  if (!document.body.classList.contains('natal')) { if (pisca) pisca.remove(); return; }
  const largura = Math.max(320, barra.getBoundingClientRect().width || window.innerWidth);
  const total = Math.max(8, Math.round(largura / 46));
  if (pisca && Number(pisca.dataset.total) === total) return;
  if (!pisca) {
    pisca = document.createElement('div');
    pisca.id = 'pisca-pisca';
    pisca.className = 'pisca-pisca';
    pisca.setAttribute('aria-hidden', 'true');
    barra.appendChild(pisca);
  }
  pisca.dataset.total = String(total);
  const passo = 100 / total;
  let fio = '';
  let lampadas = '';
  for (let i = 0; i < total; i += 1) {
    const x0 = i * passo;
    const x1 = x0 + passo;
    fio += `${i === 0 ? `M${x0} 2` : ''} Q${(x0 + x1) / 2} 12 ${x1} 2`;
    const x = x0 + passo / 2;
    const cor = CORES_DO_PISCA[i % CORES_DO_PISCA.length];
    const atraso = ((i % 2) * 0.8 + (i % 3) * 0.37).toFixed(2);
    const giro = (i * 47) % 360;
    lampadas += `<i style="left:${x.toFixed(3)}%;--c:${cor};--d:${atraso}s;--g:${giro}deg;--r:${(i % 2 ? 6 : -6)}deg"></i>`;
  }
  pisca.innerHTML = `<svg class="pisca-fio" viewBox="0 0 100 14" preserveAspectRatio="none"><path d="${fio}" fill="none" stroke="#1d3324" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>${lampadas}`;
}

const ARVORES_DA_MONTANHA = [[8, 1], [13.5, 0.75], [44, 0.9], [71, 1.1], [76.5, 0.8], [91, 0.95]];

function htmlDaArvore(k) {
  const bolas = [[20, 18], [13, 29], [27, 28], [17, 39], [29, 41], [10, 44], [22, 47]].map(([x, y], j) => `<circle class="bola-arvore" cx="${x}" cy="${y}" r="2.1" style="--c:${CORES_DO_PISCA[(j + k) % CORES_DO_PISCA.length]};--d:${((j * 0.29 + k * 0.21) % 1.6).toFixed(2)}s"/>`).join('');
  return `<svg class="arvore-neve" viewBox="0 0 40 60" style="left:${ARVORES_DA_MONTANHA[k][0]}%;--t:${ARVORES_DA_MONTANHA[k][1]}" aria-hidden="true"><rect x="17" y="50" width="6" height="9" rx="1" fill="#5a3a22"/><path d="M20 8 L34 30 H28 L37 50 H3 L12 30 H6 Z" fill="#23663f"/><path d="M20 8 L27 19 Q20 22 13 19 Z M10 31 Q20 35 30 31 L28 30 H12 Z M5 50 Q20 54 35 50 L34 48 H6 Z" fill="#fbfdff"/><path class="estrela-arvore" d="M20 1 l1.7 3.7 4 .4 -3 2.7 .9 3.9 -3.6 -2.1 -3.6 2.1 .9 -3.9 -3 -2.7 4 -.4z" fill="#ffd36b"/>${bolas}</svg>`;
}

function htmlDasMontanhas() {
  const arvores = ARVORES_DA_MONTANHA.map((_, k) => htmlDaArvore(k)).join('');
  return `<svg class="montanhas-svg" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="neve-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d4def4"/></linearGradient><linearGradient id="neve-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8eefb"/><stop offset="1" stop-color="#a9b9de"/></linearGradient></defs><path d="M0 120V58l90-30 80 22 110-36 120 32 90-20 140 34 120-40 110 30 120-26 110 28 110-20v86z" fill="url(#neve-b)" opacity=".8"/><path d="M0 120V84c60-14 120-18 190-8s130 12 200-2 140-16 210-2 130 14 200 2 140-14 210-2 120 10 190 4v44z" fill="url(#neve-a)"/></svg>${arvores}`;
}

function montarMontanhasNoFim() {
  const caixa = document.getElementById('montanhas-de-neve');
  if (!caixa) return;
  if (!caixa.dataset.svg) { caixa.dataset.svg = '1'; caixa.innerHTML = htmlDasMontanhas(); }
  const sobra = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
  caixa.style.marginBottom = sobra ? `${-sobra}px` : '';
  caixa.style.paddingBottom = sobra ? `${sobra}px` : '';
  caixa.style.setProperty('--sobra-neve', `${sobra + 2}px`);
}

let relogioDoPisca = null;
function iniciarPartesDo144() {
  montarPiscaPisca();
  montarMontanhasNoFim();
  window.addEventListener('resize', () => { clearTimeout(relogioDoPisca); relogioDoPisca = setTimeout(() => { montarPiscaPisca(); montarMontanhasNoFim(); }, 200); });
  setTimeout(montarMontanhasNoFim, 1500);
}

function porLumiNaEntrada() {
  if (typeof htmlDoPersonagem !== 'function' || !document.body.classList.contains('app-novo')) return;
  [['#view-perfis .perfis-container', '.perfis-titulo'], ['#view-auth .auth-marca', '.auth-estrela']].forEach(([onde, antesDe]) => {
    const caixa = document.querySelector(onde);
    if (!caixa || caixa.querySelector('.entrada-lumi')) return;
    const lumi = document.createElement('div');
    lumi.className = 'entrada-lumi';
    lumi.setAttribute('aria-hidden', 'true');
    lumi.innerHTML = htmlDoPersonagem('lumi');
    caixa.insertBefore(lumi, caixa.querySelector(antesDe));
  });
}

(() => {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  const ligar = () => {
    new MutationObserver(porLumiNaEntrada).observe(document.body, { attributes: true, attributeFilter: ['data-vista', 'class'] });
    setTimeout(porLumiNaEntrada, 0);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ligar);
  else ligar();
})();

const CHAVE_ULTIMO_ACESSO = 'lumina-sancti-ultimo-acesso';

function guardarUltimoAcesso(jeito) {
  try { localStorage.setItem(CHAVE_ULTIMO_ACESSO, jeito); } catch (e) { return; }
}

function abrirEntradaDoLogin() {
  const tela = document.getElementById('view-auth');
  if (!tela) return;
  let ultimo = '';
  try { ultimo = localStorage.getItem(CHAVE_ULTIMO_ACESSO) || ''; } catch (e) { ultimo = ''; }
  tela.querySelectorAll('.auth-ultimo').forEach((selo) => { selo.hidden = selo.dataset.acesso !== ultimo; });
  tela.classList.toggle('com-google', typeof LOGIN_COM_GOOGLE_ATIVO !== 'undefined' && LOGIN_COM_GOOGLE_ATIVO);
  tela.classList.add('entrada-aberta');
}

function ligarEntradaDoLogin() {
  const tela = document.getElementById('view-auth');
  if (tela) tela.classList.add(Math.floor((Date.now() / 60000 - new Date().getTimezoneOffset()) / 1440) % 2 ? 'tela-dourada' : 'tela-amanhecer');
  const ligar = (id, acao) => { const botao = document.getElementById(id); if (botao) botao.addEventListener('click', acao); };
  ligar('auth-com-email', () => document.getElementById('view-auth').classList.remove('entrada-aberta'));
  ligar('auth-voltar-entrada', () => { mostrarFormularioDeLogin('entrar'); abrirEntradaDoLogin(); });
  ligar('auth-entrada-privacidade', () => { if (typeof abrirPrivacidade === 'function') abrirPrivacidade(); });
  ligar('auth-entrada-termos', () => { if (typeof abrirTermosDaAssinatura === 'function') abrirTermosDaAssinatura(); });
}

ligarEntradaDoLogin();

const TEXTOS_DO_SAIR = {
  pt: { botao: 'Sair da conta', pergunta: 'Sair da conta?' },
  en: { botao: 'Sign out', pergunta: 'Sign out?' },
  es: { botao: 'Cerrar sesión', pergunta: '¿Cerrar sesión?' },
};

const AVISOS_DO_CAMPO = {
  pt: { email: 'Falta o e-mail', senha: 'Falta a senha', vazio: 'Falta preencher aqui', emailErrado: 'Confira o e-mail, falta um pedaço', curto: 'Precisa ter pelo menos {n} caracteres', faixa: 'Use um número de {a} a {b}', outro: 'Confira o que foi escrito aqui' },
  en: { email: 'Type your email', senha: 'Type your password', vazio: 'Please fill this in', emailErrado: 'Check the email, part of it is missing', curto: 'Use at least {n} characters', faixa: 'Use a number from {a} to {b}', outro: 'Check what you typed here' },
  es: { email: 'Falta el correo', senha: 'Falta la contraseña', vazio: 'Falta completar aquí', emailErrado: 'Revisa el correo, falta una parte', curto: 'Usa al menos {n} caracteres', faixa: 'Usa un número de {a} a {b}', outro: 'Revisa lo que escribiste aquí' },
};

function textoNaLingua(tabela) {
  const lingua = typeof idiomaAtual === 'undefined' ? 'pt' : idiomaAtual;
  return tabela[lingua] || tabela.pt;
}

async function sairDaContaPeloPerfil() {
  if (!(await perguntarNoSite(textoNaLingua(TEXTOS_DO_SAIR).pergunta))) return;
  if (supabaseCliente) await supabaseCliente.auth.signOut({ scope: 'local' });
  irParaLogin();
}

function colocarBotaoDeSairNoPerfil() {
  const acoes = document.querySelector('#meu-perfil-cabecalho .perfil-acoes');
  if (!acoes || acoes.querySelector('.meu-perfil-sair-botao') || document.body.classList.contains('modo-kids')) return;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'perfil-acao meu-perfil-sair-botao';
  b.innerHTML = '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-sair"></use></svg><span></span>';
  b.querySelector('span').textContent = textoNaLingua(TEXTOS_DO_SAIR).botao;
  b.addEventListener('click', sairDaContaPeloPerfil);
  acoes.appendChild(b);
}

function textoDoErroDoCampo(campo) {
  const v = campo.validity;
  const t = textoNaLingua(AVISOS_DO_CAMPO);
  if (v.customError) return campo.validationMessage;
  if (v.valueMissing) return campo.type === 'email' ? t.email : (campo.type === 'password' ? t.senha : t.vazio);
  if (v.typeMismatch && campo.type === 'email') return t.emailErrado;
  if (v.tooShort) return t.curto.replace('{n}', campo.minLength);
  if ((v.rangeUnderflow || v.rangeOverflow) && campo.min && campo.max) return t.faixa.replace('{a}', campo.min).replace('{b}', campo.max);
  return t.outro;
}

function limparErroDoCampo(campo) {
  const aviso = campo.dataset.erroId ? document.getElementById(campo.dataset.erroId) : null;
  if (aviso) aviso.remove();
  delete campo.dataset.erroId;
  campo.classList.remove('campo-com-erro');
  campo.removeAttribute('aria-invalid');
}

let contadorDeErrosDeCampo = 0;
function mostrarErroDoCampo(campo) {
  limparErroDoCampo(campo);
  const aviso = document.createElement('small');
  contadorDeErrosDeCampo += 1;
  aviso.className = 'erro-do-campo';
  aviso.id = 'erro-do-campo-' + contadorDeErrosDeCampo;
  aviso.setAttribute('role', 'alert');
  aviso.textContent = textoDoErroDoCampo(campo);
  const marcavel = campo.type === 'checkbox' || campo.type === 'radio';
  const dono = campo.closest('.auth-senha') || (marcavel && campo.closest('label')) || campo;
  dono.insertAdjacentElement('afterend', aviso);
  campo.dataset.erroId = aviso.id;
  campo.classList.add('campo-com-erro');
  campo.setAttribute('aria-invalid', 'true');
}

let erroJaFocado = false;
document.addEventListener('invalid', (e) => {
  e.preventDefault();
  mostrarErroDoCampo(e.target);
  if (erroJaFocado) return;
  erroJaFocado = true;
  e.target.focus();
  setTimeout(() => { erroJaFocado = false; }, 0);
}, true);

['input', 'change'].forEach((tipo) => document.addEventListener(tipo, (e) => {
  if (e.target && e.target.classList && e.target.classList.contains('campo-com-erro')) limparErroDoCampo(e.target);
}, true));
