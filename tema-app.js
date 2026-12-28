const TEXTOS_DO_TEMA = {
  pt: {
    hoje: 'Hoje', trilhas: 'Trilhas', rezar: 'Rezar', jogar: 'Jogar', juntos: 'Juntos', lumina: 'Lumina', voce: 'Você', bomDia: 'Bom dia', boaTarde: 'Boa tarde', boaNoite: 'Boa noite', visitante: 'peregrino',
    seuDia: 'Seu dia', deTotal: '{n} de {total}', evangelho: 'Evangelho de hoje', oracaoManha: 'Oração da manhã', missao: 'Missão da trilha', santoDoDia: 'Santo do dia', continuar: 'Continuar', xadrez: 'Xadrez com a Lumina',
    natal: 'Tempo do Natal', natalTexto: 'Nasceu para nós o Salvador.', faltam: 'Faltam {n} dias para {ano}', falta: 'Falta 1 dia para {ano}', feliz: 'Feliz {ano}', sortear: 'Sortear meu santo de {ano}', meuSanto: 'Seu santo de {ano}',
    conhecer: 'Conhecer a história', ofensiva: 'Ofensiva', dias: 'dias seguidos', dia: 'dia seguido', fe: 'Fé', santidade: 'Santidade', agoraManha: 'Agora de manhã', agoraTarde: 'Agora à tarde', agoraNoite: 'Antes de dormir',
    terco: 'Terço', oracoes: 'Orações', novenas: 'Novenas', leitura: 'Evangelho', exame: 'Exame', pedidos: 'Pedidos', intencoes: 'Intenções', dormir: 'Para dormir', tercoLongo: 'Santo Terço', exameLongo: 'Exame de consciência',
    cenaculos: 'Cenáculos', comunidade: 'Comunidade', conta: 'Minha conta', perfis: 'Trocar de perfil', plano: 'Meu plano', config: 'Configurações', clara: 'Aparência clara', modoTv: 'Modo TV', descobrir: 'Descobrir',
    santos: 'Todos os santos', salvos: 'Salvos', padroeiro: 'Meu padroeiro', cursos: 'Cursos', ligas: 'Ligas', advento: 'Advento', quiz: 'Quiz dos Santos', ajuda: 'Ajuda', suporte: 'Fale com a equipe', sobre: 'Sobre o Lumina Sancti',
    instalar: 'Instalar o aplicativo', sairTv: 'Sair do modo TV', pesquisar: 'Pesquisar', entrar: 'Entrar'
  },
  en: {
    hoje: 'Today', trilhas: 'Paths', rezar: 'Pray', jogar: 'Play', juntos: 'Together', lumina: 'Lumina', voce: 'You', bomDia: 'Good morning', boaTarde: 'Good afternoon', boaNoite: 'Good evening', visitante: 'pilgrim',
    seuDia: 'Your day', deTotal: '{n} of {total}', evangelho: "Today's Gospel", oracaoManha: 'Morning prayer', missao: 'Path mission', santoDoDia: 'Saint of the day', continuar: 'Continue', xadrez: 'Chess with Lumina',
    natal: 'Christmas season', natalTexto: 'A Savior has been born to us.', faltam: '{n} days until {ano}', falta: '1 day until {ano}', feliz: 'Happy {ano}', sortear: 'Draw my saint for {ano}', meuSanto: 'Your saint for {ano}',
    conhecer: 'Read the story', ofensiva: 'Streak', dias: 'days in a row', dia: 'day in a row', fe: 'Faith', santidade: 'Holiness', agoraManha: 'This morning', agoraTarde: 'This afternoon', agoraNoite: 'Before sleep',
    terco: 'Rosary', oracoes: 'Prayers', novenas: 'Novenas', leitura: 'Gospel', exame: 'Examen', pedidos: 'Requests', intencoes: 'Intentions', dormir: 'Bedtime', tercoLongo: 'Holy Rosary', exameLongo: 'Examination of conscience',
    cenaculos: 'Cenacles', comunidade: 'Community', conta: 'My account', perfis: 'Switch profile', plano: 'My plan', config: 'Settings', clara: 'Light appearance', modoTv: 'TV mode', descobrir: 'Discover',
    santos: 'All saints', salvos: 'Saved', padroeiro: 'My patron', cursos: 'Courses', ligas: 'Leagues', advento: 'Advent', quiz: 'Saints quiz', ajuda: 'Help', suporte: 'Contact the team', sobre: 'About Lumina Sancti',
    instalar: 'Install the app', sairTv: 'Leave TV mode', pesquisar: 'Search', entrar: 'Sign in'
  },
  es: {
    hoje: 'Hoy', trilhas: 'Rutas', rezar: 'Rezar', jogar: 'Jugar', juntos: 'Juntos', lumina: 'Lumina', voce: 'Tú', bomDia: 'Buenos días', boaTarde: 'Buenas tardes', boaNoite: 'Buenas noches', visitante: 'peregrino',
    seuDia: 'Tu día', deTotal: '{n} de {total}', evangelho: 'Evangelio de hoy', oracaoManha: 'Oración de la mañana', missao: 'Misión de la ruta', santoDoDia: 'Santo del día', continuar: 'Continuar', xadrez: 'Ajedrez con Lumina',
    natal: 'Tiempo de Navidad', natalTexto: 'Nos ha nacido el Salvador.', faltam: 'Faltan {n} días para {ano}', falta: 'Falta 1 día para {ano}', feliz: 'Feliz {ano}', sortear: 'Sortear mi santo de {ano}', meuSanto: 'Tu santo de {ano}',
    conhecer: 'Conocer la historia', ofensiva: 'Racha', dias: 'días seguidos', dia: 'día seguido', fe: 'Fe', santidade: 'Santidad', agoraManha: 'Esta mañana', agoraTarde: 'Esta tarde', agoraNoite: 'Antes de dormir',
    terco: 'Rosario', oracoes: 'Oraciones', novenas: 'Novenas', leitura: 'Evangelio', exame: 'Examen', pedidos: 'Peticiones', intencoes: 'Intenciones', dormir: 'Para dormir', tercoLongo: 'Santo Rosario', exameLongo: 'Examen de conciencia',
    cenaculos: 'Cenáculos', comunidade: 'Comunidad', conta: 'Mi cuenta', perfis: 'Cambiar de perfil', plano: 'Mi plan', config: 'Ajustes', clara: 'Apariencia clara', modoTv: 'Modo TV', descobrir: 'Descubrir',
    santos: 'Todos los santos', salvos: 'Guardados', padroeiro: 'Mi patrono', cursos: 'Cursos', ligas: 'Ligas', advento: 'Adviento', quiz: 'Quiz de los santos', ajuda: 'Ayuda', suporte: 'Habla con el equipo', sobre: 'Sobre Lumina Sancti',
    instalar: 'Instalar la aplicación', sairTv: 'Salir del modo TV', pesquisar: 'Buscar', entrar: 'Entrar'
  }
};

const ICONES_DO_TEMA = {
  hoje: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
  trilhas: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M9 6h6a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6"/>',
  rezar: '<path d="M12 3v18M7 8h10"/>',
  jogar: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M16 11h.01M18 14h.01"/>',
  juntos: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6 6 0 0 0-4-5.6"/>',
  pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  livro: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H2zM22 5h-7a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H22z"/>',
  vela: '<path d="M9 21V11h6v10M7 21h10M12 3c1.5 1.8 1.5 3.6 0 5-1.5-1.4-1.5-3.2 0-5z"/>',
  terco: '<circle cx="12" cy="8.5" r="6" stroke-dasharray="0.1 3.67" stroke-width="3.2"/><path d="M12 15v7.5M9.5 18h5"/>',
  lua: '<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>',
  pena: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  coracao: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  balanca: '<path d="M12 3v18M7 21h10M4 7h16M6 7l-3 7h6zM18 7l-3 7h6z"/>',
  pomba: '<path d="M3 14c4 0 7-2 9-6 1-2 3-3 5-3l3 1-3 1c0 6-4 10-10 10H4l2-2z"/>',
  ok: '<path d="M20 6 9 17l-5-5"/>',
  seta: '<path d="M9 6l6 6-6 6"/>',
  fechar: '<path d="M18 6 6 18M6 6l12 12"/>',
  estrela: '<path d="M12 2c.6 7 3 9.4 10 10-7 .6-9.4 3-10 10-.6-7-3-9.4-10-10 7-.6 9.4-3 10-10z"/>',
  lupa: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  salvar: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  joia: '<path d="M6 3h12l4 6-10 12L2 9zM2 9h20"/>',
  ajuda: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  ajustes: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>',
  tv: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 2 4 4 4-4"/>',
  baixar: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  taca: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a4 4 0 0 0 4 4M16 6h4a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4v4h-4z"/>'
};

const ABAS_DO_TEMA = [['hoje', 'view-home', 'hoje'], ['trilhas', 'nav:trilhas', 'trilhas'], ['rezar', 'view:view-tema-rezar', 'rezar'], ['jogar', 'nav:jogos', 'jogar'], ['juntos', 'nav:cenaculos', 'juntos']];
const ABA_DA_VISTA = {
  'view-home': 'hoje', 'view-detail': 'hoje', 'view-trilhas': 'trilhas', 'view-licao': 'trilhas', 'view-cursos': 'trilhas',
  'view-tema-rezar': 'rezar', 'view-terco': 'rezar', 'view-oracoes': 'rezar', 'view-novenas': 'rezar', 'view-leitura': 'rezar', 'view-exame': 'rezar', 'view-pedidos': 'rezar', 'view-intencoes': 'rezar', 'view-dormir': 'rezar', 'view-advento': 'rezar',
  'view-jogos': 'jogar', 'view-cenaculos': 'juntos', 'view-comunidade': 'juntos', 'view-cenaculo': 'juntos', 'view-ia': 'lumina',
  'view-tema-voce': 'voce', 'view-perfil': 'voce', 'view-planos': 'voce', 'view-suporte': 'voce', 'view-sobre': 'voce', 'view-ranking': 'voce', 'view-padroeiro': 'voce', 'view-privacidade': 'voce', 'view-termos': 'voce'
};
const VISTAS_SEM_ABAS = ['view-auth', 'view-completar', 'view-perfis', 'view-licao'];
const HISTORIAS_DO_TEMA = ['sagrada-familia', 'padre-pio', 'teresinha', 'carlo-acutis', 'rita-cassia', 'francisco-assis', 'antonio-padua', 'joana-darc'];
const temaNovo = { santos: null, doDia: '', ultimoHtml: {} };

function lerDoTema(chave) {
  try { return localStorage.getItem(chave); } catch (e) { return null; }
}

function gravarNoTema(chave, valor) {
  try { if (valor === null) localStorage.removeItem(chave); else localStorage.setItem(chave, valor); } catch (e) { }
}

function temaEhTvDeVerdade() {
  return /SmartTV|SMART-TV|Tizen|Web0S|WebOS|NetCast|HbbTV|Android TV|GoogleTV|AFT[A-Z]|BRAVIA|CrKey/i.test(navigator.userAgent || '');
}

function txtDoTema(chave, valores) {
  const idioma = (typeof idiomaAtual !== 'undefined' && TEXTOS_DO_TEMA[idiomaAtual]) ? idiomaAtual : 'pt';
  let texto = TEXTOS_DO_TEMA[idioma][chave] || TEXTOS_DO_TEMA.pt[chave] || chave;
  Object.entries(valores || {}).forEach(([k, v]) => { texto = texto.replace(`{${k}}`, v); });
  return texto;
}

function escDoTema(texto) {
  return String(texto === undefined || texto === null ? '' : texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function svgDoTema(nome, classe) {
  return `<svg class="ti ${classe || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONES_DO_TEMA[nome] || ''}</svg>`;
}

function fogoDoTema(classe) {
  return `<svg class="fogo-tema ${classe || ''}" viewBox="0 0 24 24" aria-hidden="true"><path class="f1" d="M12 1.5c.8 3.6 3.2 5 5 7.4 1.3 1.7 2 3.5 2 5.6a7 7 0 0 1-14 0c0-2.6 1.2-4.6 2.8-6.2.1 2 .9 3.2 2.2 3.7C9 8.5 9.6 4.5 12 1.5z"/><path class="f2" d="M12.2 11c2 2 3.3 3.4 3.3 5.6a3.5 3.5 0 0 1-7 0c0-1.3.6-2.3 1.5-3.2.2 1 .7 1.6 1.4 1.8-.4-1.5 0-3 .8-4.2z"/></svg>`;
}

function membroDoTema() {
  return typeof membroAtivo !== 'undefined' && membroAtivo ? membroAtivo : null;
}

function santoDoTema(id) {
  return typeof santosData !== 'undefined' ? santosData.find((s) => s.id === id) : null;
}

function nomeDoSantoDoTema(id) {
  const santo = santoDoTema(id);
  if (!santo) return '';
  return typeof textoDoSanto === 'function' ? textoDoSanto(santo).nome : santo.nome;
}

function fotoDoTema(id, grande, classe) {
  const endereco = typeof fotoGuardadaDoSanto === 'function' ? fotoGuardadaDoSanto(id, grande) : '';
  return endereco ? `<img class="${classe || ''}" src="${escDoTema(endereco)}" alt="" loading="lazy" decoding="async">` : `<span class="sem-foto">${svgDoTema('estrela')}</span>`;
}

function diaDoTema(data) {
  const d = data || new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function carregarSantoDoDiaDoTema() {
  fetch('widgets/santos-do-ano.json').then((r) => r.json()).then((lista) => {
    const hoje = new Date();
    const chave = diaDoTema(hoje).slice(5);
    const doAno = Math.floor((hoje - new Date(hoje.getFullYear(), 0, 0)) / 86400000);
    temaNovo.doDia = lista.festas[chave] || lista.ordem[doAno % lista.ordem.length] || '';
    desenharTelaDoTema();
  }).catch(() => { });
}

function chaveDoMeuDia() {
  const m = membroDoTema();
  return `lumina-sancti-meu-dia-${m ? m.id : 'visitante'}`;
}

function feitosDeHoje() {
  try {
    const guardado = JSON.parse(lerDoTema(chaveDoMeuDia()) || '{}');
    return guardado.data === diaDoTema() && Array.isArray(guardado.feitos) ? guardado.feitos : [];
  } catch (e) { return []; }
}

function marcarNoMeuDia(item, alternar) {
  const feitos = new Set(feitosDeHoje());
  if (alternar && feitos.has(item)) feitos.delete(item); else feitos.add(item);
  gravarNoTema(chaveDoMeuDia(), JSON.stringify({ data: diaDoTema(), feitos: Array.from(feitos) }));
}

const ultimosDiasDoTema = {};

function ofensivaDoTema() {
  const m = membroDoTema();
  return (m && Number(m.ofensiva)) || 0;
}

function chaveDoUltimoDia() {
  const m = membroDoTema();
  return m && ofensivaDoTema() ? `${m.id}:${ofensivaDoTema()}` : '';
}

function buscarUltimoDiaDoTema() {
  const chave = chaveDoUltimoDia();
  if (!chave || chave in ultimosDiasDoTema || typeof supabaseCliente === 'undefined' || !supabaseCliente) return;
  const id = membroDoTema().id;
  ultimosDiasDoTema[chave] = '';
  Promise.resolve(supabaseCliente.from('profiles').select('id, last_active_date').eq('id', id))
    .then((r) => {
      const linha = ((r && r.data) || []).find((l) => l.id === id);
      if (linha && linha.last_active_date) {
        ultimosDiasDoTema[chave] = String(linha.last_active_date).slice(0, 10);
        desenharTelaDoTema();
      }
    })
    .catch(() => { delete ultimosDiasDoTema[chave]; });
}

function semanaDaOfensiva() {
  const m = membroDoTema();
  const total = ofensivaDoTema();
  const hoje = new Date();
  const segunda = new Date(hoje);
  segunda.setDate(hoje.getDate() - ((hoje.getDay() + 6) % 7));
  let primeiro = '';
  let ultimo = '';
  if (total && m && ultimosDiasDoTema[chaveDoUltimoDia()]) {
    ultimo = ultimosDiasDoTema[chaveDoUltimoDia()];
    const inicio = new Date(`${ultimo}T12:00:00`);
    inicio.setDate(inicio.getDate() - total + 1);
    primeiro = diaDoTema(inicio);
  }
  const local = typeof localDoIdioma === 'function' ? localDoIdioma() : 'pt-BR';
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(segunda);
    d.setDate(segunda.getDate() + i);
    const chave = diaDoTema(d);
    return { letra: d.toLocaleDateString(local, { weekday: 'narrow' }).toUpperCase(), feito: !!primeiro && chave >= primeiro && chave <= ultimo, hoje: chave === diaDoTema(hoje) };
  });
}

function cartaoDaOfensiva() {
  const n = ofensivaDoTema();
  return `<section class="tema-cartao tema-ofensiva ${n ? '' : 'apagada'}"><div class="of-topo">${fogoDoTema('grande')}<div><b>${n}</b><span>${escDoTema(txtDoTema(n === 1 ? 'dia' : 'dias'))}</span></div></div><div class="of-semana">${semanaDaOfensiva().map((d) => `<span class="${d.feito ? 'feito' : ''} ${d.hoje ? 'hoje' : ''}"><i>${d.feito ? fogoDoTema() : ''}</i>${d.letra}</span>`).join('')}</div></section>`;
}

function trilhaEmAndamento() {
  let trilhas = [];
  let estado = null;
  try { trilhas = (typeof trilhasEmUso === 'function' ? trilhasEmUso() : []) || []; } catch (e) { trilhas = []; }
  try { estado = typeof carregarProgressoTrilhas === 'function' ? carregarProgressoTrilhas() : null; } catch (e) { estado = null; }
  const validas = trilhas.filter((t) => t.licoes && t.licoes.length && !(typeof trilhaSecreta === 'function' && trilhaSecreta(t)));
  const com = validas.map((t) => ({ t, feitas: estado && estado.licoes ? t.licoes.filter((l) => estado.licoes[l.slug]).length : 0 }));
  const atual = com.find((x) => x.feitas > 0 && x.feitas < x.t.licoes.length) || com[0];
  if (!atual) return null;
  return { slug: atual.t.slug, santo: atual.t.santoId || 'francisco-assis', nome: atual.t.santo || atual.t.titulo || '', parte: atual.feitas / atual.t.licoes.length };
}

function anoNovoDoTema() {
  const hoje = new Date();
  const mes = hoje.getMonth() + 1;
  const dia = hoje.getDate();
  if (!(mes === 12 && dia >= 20) && !(mes === 1 && dia <= 6)) return '';
  const ano = mes === 12 ? hoje.getFullYear() + 1 : hoje.getFullYear();
  const faltam = Math.round((new Date(ano, 0, 1) - new Date(hoje.getFullYear(), hoje.getMonth(), dia)) / 86400000);
  const titulo = mes === 1 ? txtDoTema('feliz', { ano }) : faltam === 1 ? txtDoTema('falta', { ano }) : txtDoTema('faltam', { n: faltam, ano });
  const sorteado = lerDoTema(`${chaveDoMeuDia()}-santo-${ano}`);
  const santo = sorteado && santoDoTema(sorteado);
  return `<section class="tema-cartao tema-anonovo"><span class="fogos"><i></i><i></i><i></i></span><b>${escDoTema(titulo)}</b>${santo
    ? `<button type="button" class="tema-santo-do-ano" data-tema="santo:${escDoTema(sorteado)}">${fotoDoTema(sorteado)}<span><small>${escDoTema(txtDoTema('meuSanto', { ano }))}</small>${escDoTema(nomeDoSantoDoTema(sorteado))}</span></button>`
    : `<button type="button" class="tema-botao" data-tema="sortear:${ano}">${escDoTema(txtDoTema('sortear', { ano }))}</button>`}</section>`;
}

function cartaoDeNatal() {
  const hoje = new Date();
  const mes = hoje.getMonth() + 1;
  const dia = hoje.getDate();
  if (!(mes === 12 && dia >= 25) && !(mes === 1 && dia <= 6)) return '';
  return `<section class="tema-cartao tema-natal"><b>${escDoTema(txtDoTema('natal'))}</b>${escDoTema(txtDoTema('natalTexto'))}</section>`;
}

function avatarDoTema(classe) {
  const m = membroDoTema();
  if (m && typeof avatarDoMembro === 'function') return `<span class="tema-avatar ${classe || ''}">${avatarDoMembro(m, 'tema-avatar-arte')}</span>`;
  return `<span class="tema-avatar ${classe || ''}">${svgDoTema('pessoa')}</span>`;
}

function cabecalhoDeHoje() {
  const agora = new Date();
  const hora = agora.getHours();
  const local = typeof localDoIdioma === 'function' ? localDoIdioma() : 'pt-BR';
  const data = agora.toLocaleDateString(local, { weekday: 'long', day: 'numeric', month: 'long' });
  const m = membroDoTema();
  const nome = m ? String(m.nome || '').split(' ')[0] : txtDoTema('visitante');
  return `<header class="tema-cab"><h1><small>${escDoTema(data)}</small>${escDoTema(txtDoTema(hora < 12 ? 'bomDia' : hora < 18 ? 'boaTarde' : 'boaNoite'))}, ${escDoTema(nome)}</h1>
    <span class="tema-chip fogo">${fogoDoTema()}${ofensivaDoTema()}</span>
    <button type="button" class="tema-redondo" data-tema="busca" aria-label="${escDoTema(txtDoTema('pesquisar'))}">${svgDoTema('lupa')}</button>
    <button type="button" class="tema-voce" data-tema="view:view-tema-voce" aria-label="${escDoTema(txtDoTema('voce'))}">${avatarDoTema()}</button></header>`;
}

function htmlDeHoje() {
  const doDia = temaNovo.doDia && santoDoTema(temaNovo.doDia) ? temaNovo.doDia : '';
  const historias = [doDia].concat(HISTORIAS_DO_TEMA).filter((id, i, a) => id && a.indexOf(id) === i && santoDoTema(id)).slice(0, 9);
  const vistos = (lerDoTema('lumina-sancti-historias-vistas') || '').split(',');
  const trilha = trilhaEmAndamento();
  const feitos = feitosDeHoje();
  const itens = [['evangelho', 'livro', txtDoTema('evangelho'), 'nav:leitura'], ['oracao', 'vela', txtDoTema('oracaoManha'), 'nav:oracoes'], ['missao', 'trilhas', txtDoTema('missao'), trilha ? `trilha:${trilha.slug}` : 'nav:trilhas']];
  if (doDia) itens.push(['santo', 'estrela', nomeDoSantoDoTema(doDia), `santo:${doDia}`, txtDoTema('santoDoDia')]);
  const n = itens.filter((i) => feitos.includes(i[0])).length;
  return `${cabecalhoDeHoje()}
  <div class="tema-historias">${historias.map((id) => `<button type="button" class="tema-historia ${vistos.includes(id) ? 'vista' : ''}" data-tema="historia:${id}"><i>${fotoDoTema(id)}</i><span>${escDoTema(nomeDoSantoDoTema(id).replace(/^(São|Santo|Santa|Beato|Beata|A|O) /, ''))}</span></button>`).join('')}</div>
  <section class="tema-cartao"><div class="tema-dia"><svg class="tema-anel" viewBox="0 0 56 56" aria-hidden="true"><circle class="f" cx="28" cy="28" r="22"/><circle class="v" cx="28" cy="28" r="22" style="stroke-dashoffset:${138 - (138 * n) / itens.length}"/></svg><div><b>${escDoTema(txtDoTema('seuDia'))}</b><span>${escDoTema(txtDoTema('deTotal', { n, total: itens.length }))}</span></div></div>
    ${itens.map((i) => `<div class="tema-item ${feitos.includes(i[0]) ? 'feito' : ''}"><button type="button" class="tema-item-abrir" data-tema="${escDoTema(i[3])}" data-dia="${i[0]}"><span class="tema-ic">${svgDoTema(i[1])}</span><p>${escDoTema(i[2])}${i[4] ? `<small>${escDoTema(i[4])}</small>` : ''}</p></button><button type="button" class="tema-marca" data-tema="marcar:${i[0]}" aria-pressed="${feitos.includes(i[0])}" aria-label="${escDoTema(i[2])}">${svgDoTema('ok')}</button></div>`).join('')}
  </section>
  ${anoNovoDoTema()}
  <h2 class="tema-titulo">${escDoTema(txtDoTema('continuar'))}</h2>
  <div class="tema-trilho">${trilha ? `<button type="button" class="tema-cont" data-tema="trilha:${escDoTema(trilha.slug)}">${fotoDoTema(trilha.santo, true)}<p>${escDoTema(trilha.nome)}<span class="tema-barra"><i style="width:${Math.round(trilha.parte * 100)}%"></i></span></p></button>` : ''}<button type="button" class="tema-cont" data-tema="jogo:xadrez"><img src="capas/xadrez-larga.webp" alt="" loading="lazy"><p>${escDoTema(txtDoTema('xadrez'))}</p></button>${doDia ? `<button type="button" class="tema-cont" data-tema="santo:${doDia}">${fotoDoTema(doDia, true)}<p>${escDoTema(nomeDoSantoDoTema(doDia))}</p></button>` : ''}</div>
  ${cartaoDeNatal()}`;
}

function blocoDoTema(acao, icone, chave, cor) {
  return `<button type="button" class="tema-bloco" style="--c:${cor}" data-tema="${acao}"><i>${svgDoTema(icone)}</i>${escDoTema(txtDoTema(chave))}</button>`;
}

function htmlDeRezar() {
  const hora = new Date().getHours();
  const agora = hora < 12 ? ['agoraManha', 'oracaoManha', 'nav:oracoes'] : hora < 19 ? ['agoraTarde', 'tercoLongo', 'nav:terco'] : ['agoraNoite', 'exameLongo', 'nav:exame'];
  return `<header class="tema-cab"><h1>${escDoTema(txtDoTema('rezar'))}</h1><button type="button" class="tema-voce" data-tema="view:view-tema-voce" aria-label="${escDoTema(txtDoTema('voce'))}">${avatarDoTema()}</button></header>
  <section class="tema-cartao tema-agora"><small>${escDoTema(txtDoTema(agora[0]))}</small><b>${escDoTema(txtDoTema(agora[1]))}</b><button type="button" class="tema-botao" data-tema="${agora[2]}">${escDoTema(txtDoTema('rezar'))}</button></section>
  <div class="tema-grade">${blocoDoTema('nav:terco', 'terco', 'terco', '#4f6bd8')}${blocoDoTema('nav:oracoes', 'pomba', 'oracoes', '#c2527a')}${blocoDoTema('nav:novenas', 'vela', 'novenas', '#c9702a')}${blocoDoTema('nav:leitura', 'livro', 'leitura', '#2f9468')}${blocoDoTema('nav:exame', 'balanca', 'exame', '#7a4fd0')}${blocoDoTema('nav:pedidos', 'coracao', 'pedidos', '#c8404a')}${blocoDoTema('nav:intencoes', 'pena', 'intencoes', '#2f86a8')}${blocoDoTema('nav:dormir', 'lua', 'dormir', '#3b3f8f')}</div>`;
}

function linhaDoTema(acao, icone, chave, extra) {
  return `<button type="button" class="tema-linha" data-tema="${acao}"><span class="tema-ic">${svgDoTema(icone)}</span><p>${escDoTema(txtDoTema(chave))}</p>${extra || svgDoTema('seta', 'ir')}</button>`;
}

function chaveDoTema(ligada) {
  return `<span class="tema-chave ${ligada ? 'ligada' : ''}" aria-hidden="true"></span>`;
}

function htmlDeVoce() {
  const m = membroDoTema();
  const claro = document.body.classList.contains('tema-claro');
  return `<header class="tema-cab"><h1>${escDoTema(txtDoTema('voce'))}</h1></header>
  <div class="tema-eu">${avatarDoTema('grande')}<h2>${escDoTema(m ? m.nome : txtDoTema('visitante'))}</h2></div>
  <div class="tema-tres"><div>${fogoDoTema()}<b>${ofensivaDoTema()}</b><span>${escDoTema(txtDoTema('ofensiva'))}</span></div><div>${svgDoTema('estrela', 'ouro')}<b>${m ? Number(m.fe) || 0 : 0}</b><span>${escDoTema(txtDoTema('fe'))}</span></div><div>${svgDoTema('pomba', 'ceu')}<b>${m && m.santidade !== undefined ? Number(m.santidade) || 0 : 0}</b><span>${escDoTema(txtDoTema('santidade'))}</span></div></div>
  <div class="tema-grupo">${linhaDoTema('perfil', 'pessoa', 'conta')}${linhaDoTema('perfis', 'juntos', 'perfis')}${linhaDoTema('nav:planos', 'joia', 'plano')}${linhaDoTema('config', 'ajustes', 'config')}</div>
  <div class="tema-grupo">${linhaDoTema('cor', 'sol', 'clara', chaveDoTema(claro))}${linhaDoTema('modo-tv', 'tv', 'modoTv', chaveDoTema(false))}</div>
  <h2 class="tema-titulo">${escDoTema(txtDoTema('descobrir'))}</h2>
  <div class="tema-grupo">${linhaDoTema('catalogo', 'estrela', 'santos')}${linhaDoTema('salvos', 'salvar', 'salvos')}${linhaDoTema('view:view-ranking', 'taca', 'ligas')}${linhaDoTema('nav:quiz', 'ajuda', 'quiz')}${linhaDoTema('nav:cursos', 'livro', 'cursos')}${linhaDoTema('nav:padroeiro', 'coracao', 'padroeiro')}${linhaDoTema('nav:advento', 'calendario', 'advento')}</div>
  <h2 class="tema-titulo">${escDoTema(txtDoTema('ajuda'))}</h2>
  <div class="tema-grupo">${linhaDoTema('nav:suporte', 'ajuda', 'suporte')}${linhaDoTema('nav:sobre', 'estrela', 'sobre')}${linhaDoTema('nav:instalar', 'baixar', 'instalar')}</div>`;
}

function htmlDaDireita() {
  const doDia = temaNovo.doDia && santoDoTema(temaNovo.doDia) ? temaNovo.doDia : '';
  return `${cartaoDaOfensiva()}${doDia ? `<section class="tema-cartao"><b>${escDoTema(txtDoTema('santoDoDia'))}</b><button type="button" class="tema-cont cheio" data-tema="santo:${doDia}">${fotoDoTema(doDia, true)}<p>${escDoTema(nomeDoSantoDoTema(doDia))}</p></button></section>` : ''}${cartaoDeNatal()}`;
}

function pintarNoTema(id, html) {
  const alvo = document.getElementById(id);
  if (!alvo || temaNovo.ultimoHtml[id] === html) return;
  temaNovo.ultimoHtml[id] = html;
  alvo.innerHTML = html;
}

function desenharAbasDoTema(vista) {
  const atual = ABA_DA_VISTA[vista] || '';
  const botao = (nome, acao, icone, classe) => `<button type="button" class="${classe || ''} ${atual === nome ? 'ativa' : ''}" data-tema="${acao}" ${atual === nome ? 'aria-current="page"' : ''}><i>${svgDoTema(icone)}</i><span>${escDoTema(txtDoTema(nome))}</span></button>`;
  pintarNoTema('tema-abas', `<span class="tema-marca-pc">${svgDoTema('estrela')}Lumina Sancti</span>${ABAS_DO_TEMA.map((a) => botao(a[0], a[1], a[2])).join('')}${botao('lumina', 'view:view-ia', 'estrela', 'so-pc')}${botao('voce', 'view:view-tema-voce', 'pessoa', 'so-pc')}`);
}

function colocarAlternadorJuntos(vista) {
  if (vista !== 'view-cenaculos' && vista !== 'view-comunidade') return;
  const tela = document.getElementById(vista);
  if (!tela) return;
  let seg = tela.querySelector(':scope > .tema-seg');
  if (!seg) { seg = document.createElement('div'); seg.className = 'tema-seg'; tela.prepend(seg); }
  seg.innerHTML = [['view-cenaculos', 'cenaculos'], ['view-comunidade', 'comunidade']].map((x) => `<button type="button" class="${vista === x[0] ? 'ativa' : ''}" data-tema="nav:${x[1]}">${escDoTema(txtDoTema(x[1]))}</button>`).join('');
}

function desenharTelaDoTema() {
  if (!document.body.classList.contains('tema-app')) return;
  const vista = document.body.dataset.vista || 'view-home';
  buscarUltimoDiaDoTema();
  document.body.classList.toggle('tema-sem-abas', VISTAS_SEM_ABAS.includes(vista));
  desenharAbasDoTema(vista);
  if (vista === 'view-home') pintarNoTema('tema-hoje', htmlDeHoje());
  if (vista === 'view-tema-rezar') pintarNoTema('view-tema-rezar', htmlDeRezar());
  if (vista === 'view-tema-voce') pintarNoTema('view-tema-voce', htmlDeVoce());
  pintarNoTema('tema-direita', htmlDaDireita());
  colocarAlternadorJuntos(vista);
}

function abrirHistoriaDoTema(id) {
  const vistas = new Set((lerDoTema('lumina-sancti-historias-vistas') || '').split(',').filter(Boolean));
  vistas.add(id);
  gravarNoTema('lumina-sancti-historias-vistas', Array.from(vistas).join(','));
  const santo = santoDoTema(id);
  const texto = santo ? (typeof textoDoSanto === 'function' ? textoDoSanto(santo).resumo : santo.resumo) : '';
  document.body.insertAdjacentHTML('beforeend', `<div class="tema-story" role="dialog" aria-modal="true">${fotoDoTema(id, true)}<span class="tempo"><i></i></span><button type="button" class="fechar" data-tema="fechar-historia" aria-label="x">${svgDoTema('fechar')}</button><div><h2>${escDoTema(nomeDoSantoDoTema(id))}</h2><p>${escDoTema(texto || '')}</p><button type="button" class="tema-botao" data-tema="santo:${escDoTema(id)}">${escDoTema(txtDoTema('conhecer'))}</button></div></div>`);
  desenharTelaDoTema();
}

function fogosDoTema() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const caixa = document.createElement('div');
  caixa.className = 'tema-fogos';
  const cores = ['#ffe08a', '#ffffff', '#ff8a5c', '#8fd3ff', '#c9b8ff'];
  for (let f = 0; f < 5; f++) {
    const x = 15 + Math.random() * 70;
    const y = 12 + Math.random() * 40;
    for (let i = 0; i < 26; i++) {
      const p = document.createElement('i');
      const a = (Math.PI * 2 * i) / 26;
      const r = 70 + Math.random() * 70;
      p.style.left = `${x}%`;
      p.style.top = `${y}%`;
      p.style.background = cores[f % cores.length];
      p.style.setProperty('--x', `${Math.cos(a) * r}px`);
      p.style.setProperty('--y', `${Math.sin(a) * r}px`);
      p.style.animationDelay = `${f * 0.35}s`;
      caixa.appendChild(p);
    }
  }
  document.body.appendChild(caixa);
  setTimeout(() => caixa.remove(), 3600);
}

function fecharHistoriaDoTema() {
  document.querySelectorAll('.tema-story').forEach((s) => s.remove());
}

function clicarNoMenuDoTema(id) {
  const botao = document.getElementById(`nav-${id}`);
  if (botao) botao.click();
}

function fazerNoTema(acao) {
  const [tipo, valor] = String(acao).split(':');
  if (tipo === 'view-home') mudarDeView('view-home');
  else if (tipo === 'view') { if (valor === 'view-ranking') { const b = document.querySelector('.barra-app-botao[data-destino="ranking"]'); if (b) b.click(); else mudarDeView(valor); } else mudarDeView(valor); }
  else if (tipo === 'nav') clicarNoMenuDoTema(valor);
  else if (tipo === 'santo') { fecharHistoriaDoTema(); if (typeof showDetail === 'function') showDetail(valor); }
  else if (tipo === 'historia') abrirHistoriaDoTema(valor);
  else if (tipo === 'fechar-historia') fecharHistoriaDoTema();
  else if (tipo === 'trilha') { if (typeof abrirTrilhas === 'function') abrirTrilhas(valor); }
  else if (tipo === 'jogo') { if (typeof abrirJogoDaVitrine === 'function') abrirJogoDaVitrine(valor); }
  else if (tipo === 'marcar') { marcarNoMeuDia(valor, true); desenharTelaDoTema(); }
  else if (tipo === 'sortear') {
    const ids = typeof santosData !== 'undefined' ? santosData.filter((s) => s.resumo).map((s) => s.id) : [];
    if (!ids.length) return;
    gravarNoTema(`${chaveDoMeuDia()}-santo-${valor}`, ids[Math.floor(Math.random() * ids.length)]);
    fogosDoTema();
    desenharTelaDoTema();
  } else if (tipo === 'busca') { const b = document.getElementById('search-btn'); if (b) b.click(); }
  else if (tipo === 'salvos') { if (typeof abrirSalvos === 'function') abrirSalvos(); }
  else if (tipo === 'perfil') { if (typeof carregarPaginaDePerfil === 'function') { document.body.classList.remove('vendo-config'); mudarDeView('view-perfil'); carregarPaginaDePerfil(); } }
  else if (tipo === 'perfis') { if (typeof abrirPerfisJaNaEntrada === 'function') abrirPerfisJaNaEntrada(); }
  else if (tipo === 'config') { if (typeof abrirConfiguracoesNovas === 'function') abrirConfiguracoesNovas(); }
  else if (tipo === 'catalogo') mudarDeView('view-home', { catalogoInterno: true });
  else if (tipo === 'cor') {
    const claro = !document.body.classList.contains('tema-claro');
    document.body.classList.toggle('tema-claro', claro);
    gravarNoTema('lumina-sancti-cor', claro ? null : 'noite');
    pintarCorDoSistema();
    desenharTelaDoTema();
  } else if (tipo === 'modo-tv') { gravarNoTema('lumina-sancti-modo-tv', '1'); location.reload(); }
}

function pintarCorDoSistema() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', document.body.classList.contains('tema-claro') ? '#f6f1e4' : '#0c1024');
}

function montarPartesDoTema() {
  const principal = document.getElementById('main-content');
  const inicio = document.getElementById('view-home');
  if (!principal || !inicio) return false;
  inicio.insertAdjacentHTML('afterbegin', '<div id="tema-hoje" class="tema-tela"></div>');
  principal.insertAdjacentHTML('beforeend', '<section id="view-tema-rezar" class="view tema-tela"></section><section id="view-tema-voce" class="view tema-tela"></section>');
  document.body.insertAdjacentHTML('beforeend', `<nav id="tema-abas" aria-label="Lumina Sancti"></nav><aside id="tema-direita"></aside><button type="button" id="tema-lumina" data-tema="view:view-ia" aria-label="Lumina">${svgDoTema('estrela')}</button>`);
  return true;
}

function iniciarTemaNovo() {
  if (temaEhTvDeVerdade()) return;
  if (lerDoTema('lumina-sancti-modo-tv') === '1') {
    const gaveta = document.querySelector('#sidebar');
    if (gaveta) {
      gaveta.insertAdjacentHTML('beforeend', `<button type="button" class="tema-sair-tv">${escDoTema(txtDoTema('sairTv'))}</button>`);
      gaveta.querySelector('.tema-sair-tv').addEventListener('click', () => { gravarNoTema('lumina-sancti-modo-tv', null); location.reload(); });
    }
    return;
  }
  if (!montarPartesDoTema()) return;
  if (typeof marcarVistaAtiva === 'function') ['view-tema-rezar', 'view-tema-voce'].forEach((id) => new MutationObserver(marcarVistaAtiva).observe(document.getElementById(id), { attributes: true, attributeFilter: ['class'] }));
  document.body.classList.add('tema-app');
  document.body.classList.toggle('tema-claro', lerDoTema('lumina-sancti-cor') !== 'noite');
  pintarCorDoSistema();
  document.addEventListener('click', (e) => {
    const alvo = e.target.closest('[data-tema]');
    if (!alvo || !alvo.closest('.tema-tela, #tema-abas, #tema-direita, #tema-lumina, .tema-story, .tema-seg')) return;
    if (alvo.dataset.dia) marcarNoMeuDia(alvo.dataset.dia, false);
    fazerNoTema(alvo.dataset.tema);
  });
  document.addEventListener('animationend', (e) => { if (e.animationName === 'tema-tempo' && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) fecharHistoriaDoTema(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharHistoriaDoTema(); });
  new MutationObserver(() => { desenharTelaDoTema(); setTimeout(desenharTelaDoTema, 600); }).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
  document.addEventListener('lumina-idioma', () => { temaNovo.ultimoHtml = {}; setTimeout(desenharTelaDoTema, 50); });
  carregarSantoDoDiaDoTema();
  desenharTelaDoTema();
  [800, 2500, 6000].forEach((ms) => setTimeout(desenharTelaDoTema, ms));
  setInterval(desenharTelaDoTema, 4000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(iniciarTemaNovo, 0));
else setTimeout(iniciarTemaNovo, 0);
