const CHAVE_DAS_CONVERSAS_FIXADAS = 'lumina-sancti-conversas-fixadas';
let termoDaPesquisaNaConversa = '';

function textoSemAcentoDoCenaculo(texto) {
  return String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function fixadasDoPerfil() {
  const perfil = typeof perfilAdultoAtivo === 'function' ? perfilAdultoAtivo() : null;
  if (!perfil) return [];
  try {
    return (JSON.parse(localStorage.getItem(CHAVE_DAS_CONVERSAS_FIXADAS) || '{}')[perfil.id]) || [];
  } catch (e) {
    return [];
  }
}

function alternarConversaFixada(id) {
  const perfil = perfilAdultoAtivo();
  if (!perfil || !id) return;
  let tudo = {};
  try { tudo = JSON.parse(localStorage.getItem(CHAVE_DAS_CONVERSAS_FIXADAS) || '{}'); } catch (e) {  }
  const lista = tudo[perfil.id] || [];
  tudo[perfil.id] = lista.includes(id) ? lista.filter((x) => x !== id) : lista.concat(id);
  try { localStorage.setItem(CHAVE_DAS_CONVERSAS_FIXADAS, JSON.stringify(tudo)); } catch (e) {  }
  renderizarListaDeCenaculos();
}

function marcarConversasFixadas() {
  const lista = document.getElementById('cenaculos-lista');
  if (!lista) return;
  const fixadas = fixadasDoPerfil();
  const cartoes = Array.from(lista.querySelectorAll('.cenaculo-cartao'));
  cartoes.filter((c) => fixadas.includes(c.dataset.cenaculo)).reverse().forEach((cartao) => {
    cartao.classList.add('no-topo');
    const hora = cartao.querySelector('.cenaculo-cartao-hora');
    if (hora && !hora.querySelector('.cenaculo-alfinete')) hora.insertAdjacentHTML('afterbegin', '<svg class="icone cenaculo-alfinete" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l-1 6 3 3v2h-4v7l-1 1-1-1v-7H7v-2l3-3z" fill="currentColor"/></svg>');
    lista.insertBefore(cartao, lista.firstChild);
  });
}

function filtrarMensagensDaConversa() {
  const lugar = document.getElementById('cenaculo-mensagens');
  if (!lugar) return;
  const termo = textoSemAcentoDoCenaculo(termoDaPesquisaNaConversa).trim();
  let achadas = 0;
  lugar.querySelectorAll('.cenaculo-msg').forEach((msg) => {
    const texto = msg.querySelector('.cenaculo-texto-msg');
    const bate = !termo || (!!texto && textoSemAcentoDoCenaculo(texto.textContent).includes(termo));
    msg.classList.toggle('fora-da-pesquisa', !bate);
    if (bate) achadas += 1;
  });
  lugar.classList.toggle('pesquisando', !!termo);
  const nada = document.getElementById('cenaculo-pesquisa-nada');
  if (nada) nada.hidden = !termo || achadas > 0;
}

function fecharPesquisaNaConversa() {
  const barra = document.getElementById('cenaculo-pesquisa');
  if (!barra) return;
  barra.hidden = true;
  barra.querySelector('input').value = '';
  termoDaPesquisaNaConversa = '';
  filtrarMensagensDaConversa();
}

function abrirPesquisaNaConversa() {
  const barra = document.getElementById('cenaculo-pesquisa');
  if (!barra) return;
  barra.hidden = false;
  barra.querySelector('input').focus();
}

function textoDaRespostaRapida(qual) {
  if (qual === 'santo') {
    const c = typeof celebracaoDoDia === 'function' ? celebracaoDoDia() : null;
    return c ? `${tr('Hoje a Igreja celebra {nome}.', { nome: c.nome })} ${c.frase}` : '';
  }
  if (qual === 'frase') {
    if (typeof fraseDoDia !== 'function') return '';
    const f = fraseDoDia();
    const texto = typeof noIdioma === 'function' ? noIdioma(f.x) : f.x[0];
    const autor = f.santo && typeof nomeDoSantoDaOracao === 'function' ? nomeDoSantoDaOracao(f.santo) : '';
    return `“${texto}”${autor ? ` (${autor})` : ''}`;
  }
  if (qual === 'amem') return tr('Amém!');
  if (qual === 'rezo') return tr('Vou rezar por você.');
  return tr('Paz e bem!');
}

function mostrarRespostasRapidas() {
  const barra = document.getElementById('cenaculo-rapidas');
  const campo = document.getElementById('cenaculo-texto');
  if (barra && campo) barra.classList.toggle('escrevendo', !!campo.value.trim());
}

function ligarCenaculosMais() {
  const escrever = document.getElementById('cenaculo-escrever');
  const topo = document.querySelector('#cenaculo-conversa .cenaculo-topo');
  if (!escrever || !topo || document.getElementById('cenaculo-rapidas')) return;

  escrever.insertAdjacentHTML('beforebegin', `<div class="cenaculo-rapidas" id="cenaculo-rapidas" aria-label="Respostas rápidas">${[['amem', 'Amém'], ['rezo', 'Rezo por você'], ['paz', 'Paz e bem'], ['santo', 'Santo do dia'], ['frase', 'Frase do dia']].map(([id, rotulo]) => `<button type="button" data-rapida="${id}">${rotulo}</button>`).join('')}</div>`);
  document.getElementById('cenaculo-rapidas').addEventListener('click', (evento) => {
    const botao = evento.target.closest('[data-rapida]');
    if (!botao) return;
    const texto = textoDaRespostaRapida(botao.dataset.rapida);
    if (!texto) return;
    inserirNoCampo(texto);
    mostrarRespostasRapidas();
    document.getElementById('cenaculo-texto').focus();
  });
  document.getElementById('cenaculo-texto').addEventListener('input', mostrarRespostasRapidas);
  escrever.addEventListener('submit', () => setTimeout(mostrarRespostasRapidas, 60));

  topo.insertAdjacentHTML('afterend', '<div class="cenaculo-pesquisa" id="cenaculo-pesquisa" hidden><input type="search" placeholder="Pesquisar na conversa" aria-label="Pesquisar na conversa" autocomplete="off"><button type="button" aria-label="Fechar a pesquisa">&times;</button><p id="cenaculo-pesquisa-nada" hidden>Nada encontrado.</p></div>');
  const barra = document.getElementById('cenaculo-pesquisa');
  barra.querySelector('input').addEventListener('input', (evento) => { termoDaPesquisaNaConversa = evento.target.value; filtrarMensagensDaConversa(); });
  barra.querySelector('button').addEventListener('click', fecharPesquisaNaConversa);

  const renderizarListaAntes = window.renderizarListaDeCenaculos;
  window.renderizarListaDeCenaculos = function (...argumentos) {
    renderizarListaAntes(...argumentos);
    marcarConversasFixadas();
  };
  const renderizarMensagensAntes = window.renderizarMensagens;
  window.renderizarMensagens = function (...argumentos) {
    renderizarMensagensAntes(...argumentos);
    if (termoDaPesquisaNaConversa) filtrarMensagensDaConversa();
  };
  const abrirConversaAntes = window.abrirConversa;
  window.abrirConversa = function (...argumentos) {
    fecharPesquisaNaConversa();
    return abrirConversaAntes(...argumentos);
  };
  const botaoDoMenu = document.getElementById('cenaculo-menu-btn');
  if (botaoDoMenu) botaoDoMenu.addEventListener('click', () => setTimeout(acrescentarOpcoesDaConversa, 0));
}

function acrescentarOpcoesDaConversa() {
  const opcoes = document.querySelector('#cenaculo-janela.active .cenaculo-opcoes');
  if (!opcoes || !cenaculoAberto || opcoes.querySelector('[data-mais]')) return;
  const id = cenaculoAberto.id;
  const fixada = fixadasDoPerfil().includes(id);
  opcoes.insertAdjacentHTML('afterbegin', `<button type="button" class="cenaculo-opcao" data-mais="pesquisar">${tr('Pesquisar na conversa')}</button><button type="button" class="cenaculo-opcao" data-mais="fixar">${fixada ? tr('Tirar do topo da lista') : tr('Fixar no topo da lista')}</button>`);
  opcoes.querySelector('[data-mais="pesquisar"]').addEventListener('click', () => { fecharJanelaDoCenaculo(); abrirPesquisaNaConversa(); });
  opcoes.querySelector('[data-mais="fixar"]').addEventListener('click', () => { fecharJanelaDoCenaculo(); alternarConversaFixada(id); });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ligarCenaculosMais);
else ligarCenaculosMais();
