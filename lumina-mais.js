function lmEm(lista) {
  if (typeof idiomaAtual !== 'undefined' && idiomaAtual === 'en') return lista[1];
  if (typeof idiomaAtual !== 'undefined' && idiomaAtual === 'es') return lista[2];
  return lista[0];
}

function lmSolto(texto) {
  return String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

const PERGUNTAS_A_MAIS = [
  { icone: 'terco', p: ['Como se reza o terço?', 'How do you pray the rosary?', '¿Cómo se reza el rosario?'], r: ['O terço começa com o sinal da cruz, o Creio, um Pai Nosso, três Ave Marias e um Glória. Depois vêm cinco dezenas: em cada uma você pensa num momento da vida de Jesus e de Maria e reza um Pai Nosso, dez Ave Marias e um Glória. No fim, reza a Salve Rainha.', 'The rosary begins with the sign of the cross, the Creed, one Our Father, three Hail Marys and a Glory Be. Then come five decades: in each one you think about a moment in the life of Jesus and Mary and pray one Our Father, ten Hail Marys and a Glory Be. At the end you pray the Hail Holy Queen.', 'El rosario empieza con la señal de la cruz, el Credo, un Padre Nuestro, tres Ave Marías y un Gloria. Después vienen cinco decenas: en cada una piensas en un momento de la vida de Jesús y de María y rezas un Padre Nuestro, diez Ave Marías y un Gloria. Al final se reza la Salve.'] },
  { icone: 'coracao', p: ['Quem foi Santa Teresinha?', 'Who was Saint Thérèse?', '¿Quién fue Santa Teresita?'], r: ['Santa Teresinha do Menino Jesus nasceu na França em 1873 e entrou no Carmelo aos 15 anos. Ensinou o pequeno caminho: fazer as coisas simples com muito amor. Morreu em 1897, com 24 anos, é padroeira das missões e doutora da Igreja. A festa dela é em 1º de outubro.', 'Saint Thérèse of the Child Jesus was born in France in 1873 and entered Carmel at 15. She taught the little way: doing simple things with great love. She died in 1897, aged 24, and is patroness of the missions and a Doctor of the Church. Her feast is October 1.', 'Santa Teresita del Niño Jesús nació en Francia en 1873 y entró en el Carmelo a los 15 años. Enseñó el caminito: hacer las cosas sencillas con mucho amor. Murió en 1897, con 24 años, y es patrona de las misiones y doctora de la Iglesia. Su fiesta es el 1 de octubre.'] },
  { icone: 'estrela', p: ['Por que celebramos o Natal?', 'Why do we celebrate Christmas?', '¿Por qué celebramos la Navidad?'], r: ['No Natal celebramos o nascimento de Jesus, o Filho de Deus, que veio morar entre nós. Ele nasceu em Belém e foi deitado numa manjedoura. Os anjos avisaram os pastores e os magos do Oriente vieram adorá-lo. O tempo do Natal vai até a festa do Batismo do Senhor.', 'At Christmas we celebrate the birth of Jesus, the Son of God, who came to live among us. He was born in Bethlehem and laid in a manger. Angels told the shepherds and the wise men from the East came to adore him. The Christmas season lasts until the feast of the Baptism of the Lord.', 'En Navidad celebramos el nacimiento de Jesús, el Hijo de Dios, que vino a vivir entre nosotros. Nació en Belén y fue acostado en un pesebre. Los ángeles avisaron a los pastores y los magos de Oriente vinieron a adorarlo. El tiempo de Navidad llega hasta la fiesta del Bautismo del Señor.'] },
  { icone: 'pomba', p: ['O que é a confissão?', 'What is confession?', '¿Qué es la confesión?'], r: ['A confissão, ou sacramento da Reconciliação, é quando contamos nossos pecados ao padre, pedimos perdão a Deus e recebemos a absolvição. Antes fazemos o exame de consciência; depois cumprimos a penitência. O padre guarda segredo absoluto do que ouve.', 'Confession, or the sacrament of Reconciliation, is when we tell our sins to a priest, ask God for forgiveness and receive absolution. First we make an examination of conscience; afterwards we do the penance. The priest keeps absolute secrecy about what he hears.', 'La confesión, o sacramento de la Reconciliación, es cuando contamos nuestros pecados al sacerdote, pedimos perdón a Dios y recibimos la absolución. Antes hacemos el examen de conciencia; después cumplimos la penitencia. El sacerdote guarda secreto absoluto de lo que oye.'] },
  { icone: 'coracao', p: ['Quem protege os animais?', 'Which saint protects animals?', '¿Qué santo protege a los animales?'], r: ['São Francisco de Assis é muito lembrado como amigo dos animais e é o padroeiro da ecologia: ele chamava os bichos de irmãos. Muita gente também pede a Santo Antão que proteja os animais do campo.', 'Saint Francis of Assisi is remembered as a friend of animals and is the patron of ecology: he called the creatures his brothers. Many people also ask Saint Anthony the Abbot to protect farm animals.', 'San Francisco de Asís es muy recordado como amigo de los animales y es el patrono de la ecología: llamaba hermanos a los animales. Muchos también piden a San Antonio Abad que proteja a los animales del campo.'] },
  { icone: 'vela', p: ['O que é o Advento?', 'What is Advent?', '¿Qué es el Adviento?'], r: ['O Advento é o tempo de preparação para o Natal. Tem os quatro domingos antes de 25 de dezembro. É um tempo de esperar com alegria, rezar e fazer boas ações. Em muitas casas e igrejas acende-se uma vela da coroa a cada domingo.', 'Advent is the season of preparation for Christmas. It has the four Sundays before December 25. It is a time to wait with joy, pray and do good deeds. In many homes and churches one candle of the wreath is lit each Sunday.', 'El Adviento es el tiempo de preparación para la Navidad. Tiene los cuatro domingos antes del 25 de diciembre. Es un tiempo para esperar con alegría, rezar y hacer buenas obras. En muchas casas e iglesias se enciende una vela de la corona cada domingo.'] },
  { icone: 'estrela', p: ['Quem foi Santa Dulce dos Pobres?', 'Who was Saint Dulce of the Poor?', '¿Quién fue Santa Dulce de los Pobres?'], r: ['Santa Dulce, a Irmã Dulce, nasceu em Salvador em 1914 e dedicou a vida aos pobres e doentes. Chegou a abrigar doentes num galinheiro do convento, que deu origem a um grande hospital. Morreu em 1992 e foi canonizada em 2019. É a primeira santa nascida no Brasil.', 'Saint Dulce, Sister Dulce, was born in Salvador, Brazil, in 1914 and gave her life to the poor and the sick. She once sheltered sick people in the convent chicken coop, which grew into a large hospital. She died in 1992 and was canonized in 2019. She is the first woman saint born in Brazil.', 'Santa Dulce, la Hermana Dulce, nació en Salvador, Brasil, en 1914 y dedicó su vida a los pobres y enfermos. Llegó a acoger enfermos en el gallinero del convento, que dio origen a un gran hospital. Murió en 1992 y fue canonizada en 2019. Es la primera santa nacida en Brasil.'] },
  { icone: 'vela', p: ['Como rezar antes de dormir?', 'How can I pray before sleeping?', '¿Cómo rezar antes de dormir?'], r: ['Faça o sinal da cruz, agradeça três coisas boas do dia, peça perdão pelo que não foi bom e reze um Pai Nosso e uma Ave Maria. Depois peça: "Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, sempre me rege, guarda, governa e ilumina. Amém."', 'Make the sign of the cross, give thanks for three good things of the day, ask forgiveness for what was not good and pray an Our Father and a Hail Mary. Then pray: "Angel of God, my guardian dear, to whom God\'s love commits me here, ever this night be at my side, to light and guard, to rule and guide. Amen."', 'Haz la señal de la cruz, agradece tres cosas buenas del día, pide perdón por lo que no estuvo bien y reza un Padre Nuestro y un Ave María. Después pide: "Ángel de Dios, que eres mi custodio, ya que la soberana piedad me encomendó a ti, alúmbrame, guárdame, rígeme y gobiérname. Amén."'] },
  { icone: 'livro', p: ['Quem são os quatro evangelistas?', 'Who are the four evangelists?', '¿Quiénes son los cuatro evangelistas?'], r: ['São Mateus, São Marcos, São Lucas e São João. Cada um escreveu um Evangelho contando a vida, as palavras, a morte e a ressurreição de Jesus. A tradição os representa com um homem (Mateus), um leão (Marcos), um boi (Lucas) e uma águia (João).', 'Saint Matthew, Saint Mark, Saint Luke and Saint John. Each wrote a Gospel telling of the life, words, death and resurrection of Jesus. Tradition shows them with a man (Matthew), a lion (Mark), an ox (Luke) and an eagle (John).', 'San Mateo, San Marcos, San Lucas y San Juan. Cada uno escribió un Evangelio contando la vida, las palabras, la muerte y la resurrección de Jesús. La tradición los representa con un hombre (Mateo), un león (Marcos), un buey (Lucas) y un águila (Juan).'] },
  { icone: 'estrela', p: ['O que é a Eucaristia?', 'What is the Eucharist?', '¿Qué es la Eucaristía?'], r: ['A Eucaristia é o sacramento em que o pão e o vinho se tornam o Corpo e o Sangue de Jesus. Ele a instituiu na Última Ceia e disse: "Fazei isto em memória de mim". Recebemos Jesus na comunhão, durante a Missa.', 'The Eucharist is the sacrament in which the bread and wine become the Body and Blood of Jesus. He instituted it at the Last Supper and said: "Do this in memory of me". We receive Jesus in communion, during Mass.', 'La Eucaristía es el sacramento en el que el pan y el vino se convierten en el Cuerpo y la Sangre de Jesús. Él la instituyó en la Última Cena y dijo: "Haced esto en memoria mía". Recibimos a Jesús en la comunión, durante la Misa.'] },
];

const INDICE_DO_SANTO_DE_HOJE = typeof SUGESTOES_DA_LUMINA === 'undefined' ? -1 : (() => {
  PERGUNTAS_A_MAIS.forEach((q) => SUGESTOES_DA_LUMINA.push({ icone: q.icone, get pergunta() { return lmEm(q.p); }, get resposta() { return lmEm(q.r); } }));
  SUGESTOES_DA_LUMINA.push({
    icone: 'estrela',
    get pergunta() {
      const c = typeof celebracaoDoDia === 'function' ? celebracaoDoDia() : null;
      return c ? lmEm(['Hoje é dia de quem?', 'Whose day is today?', '¿De quién es hoy el día?']) : lmEm(['Me conte sobre um santo.', 'Tell me about a saint.', 'Cuéntame sobre un santo.']);
    },
    get resposta() {
      const c = typeof celebracaoDoDia === 'function' ? celebracaoDoDia() : null;
      return c ? `${lmEm(['Hoje a Igreja celebra', 'Today the Church celebrates', 'Hoy la Iglesia celebra'])} ${c.nome}. ${c.frase}` : lmEm(['Toque em Santos para conhecer as histórias.', 'Open Saints to read their stories.', 'Abre Santos para conocer las historias.']);
    },
  });
  return SUGESTOES_DA_LUMINA.length - 1;
})();

let sugestoesEscolhidas = null;

function sortearSugestoesDaLumina() {
  if (typeof SUGESTOES_DA_LUMINA === 'undefined') return [0, 1, 2, 3];
  const antes = new Set(sugestoesEscolhidas || []);
  const outras = SUGESTOES_DA_LUMINA.map((_, i) => i).filter((i) => i !== INDICE_DO_SANTO_DE_HOJE && !antes.has(i));
  for (let i = outras.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [outras[i], outras[j]] = [outras[j], outras[i]];
  }
  return INDICE_DO_SANTO_DE_HOJE >= 0 ? [INDICE_DO_SANTO_DE_HOJE].concat(outras.slice(0, 3)) : outras.slice(0, 4);
}

function sugestoesDaVez() {
  if (!sugestoesEscolhidas) sugestoesEscolhidas = sortearSugestoesDaLumina();
  return sugestoesEscolhidas;
}

function abrirPeloMenu(id) {
  const botao = document.getElementById(id);
  if (botao) botao.click();
}

const LUGARES_DA_LUMINA = [
  { quando: /\b(terco|rosario|rosary)\b/, nome: ['o terço guiado', 'the guided rosary', 'el rosario guiado'], atalho: ['Rezar o terço', 'Pray the rosary', 'Rezar el rosario'], abrir: () => abrirTerco() },
  { quando: /\b(novena|novenas)\b/, nome: ['as novenas', 'the novenas', 'las novenas'], atalho: ['Ver as novenas', 'See the novenas', 'Ver las novenas'], abrir: () => abrirNovenas() },
  { quando: /(exame de consciencia|examen de conciencia|examination of conscience|\bconfiss|\bconfesion|\bconfession)/, nome: ['o exame de consciência', 'the examination of conscience', 'el examen de conciencia'], atalho: ['Fazer o exame de consciência', 'Examine my conscience', 'Hacer el examen de conciencia'], abrir: () => abrirExameDeConsciencia() },
  { quando: /\bquiz\b/, nome: ['o Quiz dos Santos', 'the Saints Quiz', 'el Quiz de los Santos'], atalho: ['Fazer o quiz', 'Take the quiz', 'Hacer el quiz'], abrir: () => abrirQuizDaLumina() },
  { quando: /(historia para dormir|historias para dormir|bedtime stor|historia para ninar|\bhistorinha)/, nome: ['as histórias para dormir', 'the bedtime stories', 'las historias para dormir'], atalho: ['Ouvir uma história', 'Hear a story', 'Escuchar una historia'], abrir: () => abrirHistoriasParaDormir() },
  { quando: /\b(advento|adviento|advent)\b/, nome: ['o Calendário do Advento', 'the Advent Calendar', 'el Calendario de Adviento'], atalho: ['Calendário do Advento', 'Advent Calendar', 'Calendario de Adviento'], abrir: () => abrirAdvento() },
  { quando: /\b(trilha|trilhas|trail|ruta)\b/, nome: ['as trilhas', 'the paths', 'las rutas'], abrir: () => abrirTrilhas() },
  { quando: /\b(jogo|jogos|joguinho|joguinhos|jogar|juegos|games)\b/, nome: ['os joguinhos', 'the games', 'los juegos'], abrir: () => abrirJogos() },
  { quando: /\b(evangelho|leitura|leituras|liturgia|gospel|evangelio)\b/, nome: ['a leitura do dia', 'today\'s reading', 'la lectura del día'], abrir: () => abrirPeloMenu('nav-leitura') },
  { quando: /\b(oracoes|oraciones|prayers)\b/, nome: ['as orações', 'the prayers', 'las oraciones'], abrir: () => abrirPeloMenu('nav-oracoes') },
  { quando: /\b(padroeiro|patrono|patron)\b/, nome: ['o seu padroeiro', 'your patron saint', 'tu santo patrono'], abrir: () => abrirPeloMenu('nav-padroeiro') },
];

const ORACOES_DA_LUMINA = [
  [/pai[ -]nosso|padre nuestro|our father/, 'pai-nosso'],
  [/ave[ -]maria|hail mary/, 'ave-maria'],
  [/salve[ -]rainha|hail holy queen/, 'salve-rainha'],
  [/santo anjo|angel da guarda|anjo da guarda|angel de la guarda|guardian angel/, 'santo-anjo'],
  [/ato de contricao|acto de contricion|act of contrition/, 'ato-de-contricao'],
  [/\bcredo\b|\bcreed\b|\bcreio\b/, 'credo'],
  [/\bgloria\b/, 'gloria'],
];

function festaPedidaALumina(n) {
  const pedido = n.match(/(?:quando e|que dia e|qual e? ?o dia|em que dia e?|cuando es|when is)(?: a| o| la| el| the)? ?(?:festa|dia|fiesta|feast)?(?: de| do| da| dos| das| del| of)? (.+?)\??$/);
  if (!pedido || typeof santosData === 'undefined') return null;
  const alvo = pedido[1].replace(/^(a|o) /, '').trim();
  if (alvo.length < 4) return null;
  const doCalendario = typeof CELEBRACOES_DA_IGREJA === 'undefined' ? [] : Object.entries(CELEBRACOES_DA_IGREJA).map(([festa, item]) => ({ nome: item[0], festa, id: '' }));
  const doApp = santosData.filter((s) => /^\d\d-\d\d$/.test(s.festa || '')).map((s) => ({ nome: s.nome, festa: s.festa, id: s.id }));
  const achados = doApp.concat(doCalendario).filter((c) => lmSolto(c.nome).includes(alvo) || alvo.includes(lmSolto(c.nome)));
  return achados.sort((a, b) => a.nome.length - b.nome.length)[0] || null;
}

function respostaDaCasaDaLumina(pergunta) {
  const n = lmSolto(pergunta);
  if (!n || n.length > 90) return null;
  if (/\bsanto (de hoje|do dia|de hoy)\b|que santo.*(hoje|hoy)|(hoje|hoy).*que santo|saint of (the day|today)/.test(n)) {
    const c = typeof celebracaoDoDia === 'function' ? celebracaoDoDia() : null;
    if (!c) return null;
    return { texto: `${lmEm(['Hoje a Igreja celebra', 'Today the Church celebrates', 'Hoy la Iglesia celebra'])} ${c.nome}. ${c.frase}`, santo: c.id };
  }
  const festa = festaPedidaALumina(n);
  if (festa) {
    const dia = typeof festaPorExtenso === 'function' ? festaPorExtenso(festa.festa) : festa.festa;
    return { texto: `${festa.nome}: ${lmEm(['a festa é em', 'the feast is on', 'la fiesta es el'])} ${dia}.`, santo: festa.id };
  }
  if (/(sorteie|sorteia|sortear|santo aleatorio|surpreenda|me (indica|indique|mostra|mostre) um santo|random saint)/.test(n) && typeof santosData !== 'undefined') {
    const lista = santosData.filter((s) => s.resumo);
    const santo = lista[Math.floor(Math.random() * lista.length)];
    const dados = typeof textoDoSanto === 'function' ? textoDoSanto(santo) : santo;
    return { texto: `${lmEm(['O seu santo é', 'Your saint is', 'Tu santo es'])} ${dados.nome}. ${dados.resumo || santo.resumo}`, santo: santo.id };
  }
  if (/frase (do|de) (dia|hoje|hoy)|(uma|mais uma) frase|frase de (um )?santo|quote of the day/.test(n) && typeof fraseDoDia === 'function') {
    const f = fraseDoDia();
    const texto = typeof noIdioma === 'function' ? noIdioma(f.x) : f.x[0];
    const autor = f.santo && typeof nomeDoSantoDaOracao === 'function' ? nomeDoSantoDaOracao(f.santo) : '';
    return { texto: `“${texto}”${autor ? ` (${autor})` : ''}`, santo: f.santo || '' };
  }
  if (/\b(sobre|o que|quem|como|por que|porque|quando|qual|what|who|why|how|que es|quien)\b/.test(n)) return null;
  if (!/^(abr|quero|vamos|bora|me leva|mostr|jogar|rezar|reza|reze|fazer|ouvir|conta|conte uma|me conta uma|ensina|open|i want|let'?s|quiero|pray|rezemos)/.test(n)) return null;
  const oracao = ORACOES_DA_LUMINA.find(([quando]) => quando.test(n));
  if (oracao && typeof abrirLeitorDeOracao === 'function') return { texto: lmEm(['Vamos rezar juntos.', 'Let\'s pray together.', 'Vamos a rezar juntos.']), abrir: () => abrirLeitorDeOracao(oracao[1]) };
  const lugar = LUGARES_DA_LUMINA.find((l) => l.quando.test(n));
  if (!lugar) return null;
  return { texto: `${lmEm(['Claro! Abrindo', 'Sure! Opening', '¡Claro! Abriendo'])} ${lmEm(lugar.nome)}.`, abrir: lugar.abrir };
}

function botoesDaLumina(area, lista) {
  if (!lista.length) return;
  const caixa = document.createElement('div');
  caixa.className = 'lumina-seguir lumina-atalhos';
  lista.forEach(([rotulo, aoTocar]) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'lumina-sugestao';
    botao.textContent = rotulo;
    botao.addEventListener('click', aoTocar);
    caixa.appendChild(botao);
  });
  area.appendChild(caixa);
}

function atalhosDaRespostaDaLumina(area, resposta) {
  const n = lmSolto(resposta);
  botoesDaLumina(area, LUGARES_DA_LUMINA.filter((l) => l.atalho && l.quando.test(n)).slice(0, 2).map((l) => [lmEm(l.atalho), l.abrir]));
}

async function responderDaCasaDaLumina(pergunta, resposta) {
  await responderComRespostaPronta({ pergunta, resposta: resposta.texto });
  const area = document.getElementById('lumina-resposta-area');
  if (!area) return;
  if (resposta.santo && typeof showDetail === 'function') botoesDaLumina(area, [[lmEm(['Ler a história', 'Read the story', 'Leer la historia']), () => showDetail(resposta.santo)]]);
  area.scrollTop = area.scrollHeight;
  if (resposta.abrir) setTimeout(resposta.abrir, 900);
}

const COISAS_QUE_A_LUMINA_FAZ = [
  { icone: 'livro', titulo: ['Conto a vida dos santos', 'I tell the lives of saints', 'Cuento la vida de los santos'], exemplo: ['Quem foi Santa Teresinha?', 'Who was Saint Thérèse?', '¿Quién fue Santa Teresita?'] },
  { icone: 'estrela', titulo: ['Digo o santo de hoje', 'I tell you today\'s saint', 'Digo el santo de hoy'], exemplo: ['Qual é o santo do dia?', 'What is the saint of the day?', '¿Cuál es el santo de hoy?'] },
  { icone: 'vela', titulo: ['Lembro o dia da festa', 'I remember feast days', 'Recuerdo el día de la fiesta'], exemplo: ['Quando é a festa de São José?', 'When is the feast of Saint Joseph?', '¿Cuándo es la fiesta de San José?'] },
  { icone: 'coracao', titulo: ['Sorteio um santo para você', 'I pick a saint for you', 'Sorteo un santo para ti'], exemplo: ['Sorteie um santo para mim', 'Give me a random saint', 'Sortea un santo para mí'] },
  { icone: 'pomba', titulo: ['Rezo com você', 'I pray with you', 'Rezo contigo'], exemplo: ['Vamos rezar o Pai Nosso', 'Let\'s pray the Our Father', 'Vamos a rezar el Padre Nuestro'] },
  { icone: 'terco', titulo: ['Abro o terço guiado', 'I open the guided rosary', 'Abro el rosario guiado'], exemplo: ['Quero rezar o terço', 'I want to pray the rosary', 'Quiero rezar el rosario'] },
  { icone: 'estrela', titulo: ['Ajudo a se confessar', 'I help you prepare for confession', 'Te ayudo a confesarte'], exemplo: ['Quero fazer o exame de consciência', 'I want to do the examination of conscience', 'Quiero hacer el examen de conciencia'] },
  { icone: 'vela', titulo: ['Conto histórias para dormir', 'I tell bedtime stories', 'Cuento historias para dormir'], exemplo: ['Quero ouvir uma história para dormir', 'I want to hear a bedtime story', 'Quiero oír una historia para dormir'] },
  { icone: 'lampada', titulo: ['Faço um quiz com você', 'I quiz you', 'Te hago un quiz'], exemplo: ['Vamos fazer um quiz', 'Let\'s take a quiz', 'Vamos a hacer un quiz'] },
  { icone: 'conversa', titulo: ['Trago a frase do dia', 'I bring the quote of the day', 'Traigo la frase del día'], exemplo: ['Qual é a frase do dia?', 'What is the quote of the day?', '¿Cuál es la frase del día?'] },
  { icone: 'capelo', titulo: ['Explico a Missa e os sacramentos', 'I explain Mass and the sacraments', 'Explico la Misa y los sacramentos'], exemplo: ['O que é a Eucaristia?', 'What is the Eucharist?', '¿Qué es la Eucaristía?'] },
  { icone: 'coracao', titulo: ['Indico um santo para o momento', 'I suggest a saint for your moment', 'Te sugiero un santo para el momento'], exemplo: ['Qual santo me ajuda numa prova?', 'Which saint can help me in a test?', '¿Qué santo me ayuda en un examen?'] },
];

let passoDoGuia = 0;
let relogioDoGuia = 0;

function fecharGuiaDaLumina() {
  clearInterval(relogioDoGuia);
  const guia = document.querySelector('.lumina-guia');
  if (guia) guia.remove();
}

function mostrarPassoDoGuia(passo) {
  const guia = document.querySelector('.lumina-guia');
  if (!guia) return;
  passoDoGuia = (passo + COISAS_QUE_A_LUMINA_FAZ.length) % COISAS_QUE_A_LUMINA_FAZ.length;
  const coisa = COISAS_QUE_A_LUMINA_FAZ[passoDoGuia];
  const balao = guia.querySelector('.lumina-guia-balao');
  balao.querySelector('b').textContent = lmEm(coisa.titulo);
  balao.querySelector('p').textContent = `“${lmEm(coisa.exemplo)}”`;
  balao.classList.remove('trocando');
  void balao.offsetWidth;
  balao.classList.add('trocando');
  guia.querySelectorAll('.lumina-guia-item').forEach((item, i) => item.classList.toggle('agora', i === passoDoGuia));
}

function usarCoisaDaLumina(coisa) {
  fecharGuiaDaLumina();
  const texto = lmEm(coisa.exemplo);
  const pronta = SUGESTOES_DA_LUMINA.find((s) => s.pergunta === texto || (typeof tr === 'function' && tr(s.pergunta) === texto));
  if (pronta) responderComRespostaPronta(pronta);
  else perguntarParaLumina(texto);
}

function abrirGuiaDaLumina() {
  fecharGuiaDaLumina();
  const guia = document.createElement('div');
  guia.className = 'lumina-guia';
  guia.setAttribute('role', 'dialog');
  guia.setAttribute('aria-modal', 'true');
  guia.setAttribute('aria-label', lmEm(['O que a Lumina faz', 'What Lumina does', 'Qué hace Lumina']));
  guia.innerHTML = `<div class="lumina-guia-caixa"><button type="button" class="lumina-guia-fechar" aria-label="${lmEm(['Fechar', 'Close', 'Cerrar'])}">&times;</button><div class="lumina-guia-palco"><span class="lumina-guia-rosto" aria-hidden="true"></span><div class="lumina-guia-balao" aria-live="polite"><b></b><p></p></div></div><div class="lumina-guia-lista">${COISAS_QUE_A_LUMINA_FAZ.map((coisa, i) => `<button type="button" class="lumina-guia-item" data-coisa="${i}"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-${coisa.icone}"></use></svg><span>${lmEm(coisa.titulo)}</span></button>`).join('')}</div></div>`;
  document.body.appendChild(guia);
  guia.addEventListener('click', (evento) => {
    if (evento.target === guia || evento.target.closest('.lumina-guia-fechar')) { fecharGuiaDaLumina(); return; }
    const item = evento.target.closest('[data-coisa]');
    if (item) usarCoisaDaLumina(COISAS_QUE_A_LUMINA_FAZ[Number(item.dataset.coisa)]);
  });
  mostrarPassoDoGuia(0);
  relogioDoGuia = setInterval(() => mostrarPassoDoGuia(passoDoGuia + 1), 2800);
  guia.querySelector('.lumina-guia-fechar').focus({ preventScroll: true });
}

function ligarLuminaMais() {
  const ajuda = document.getElementById('lumina-ajuda');
  if (ajuda) ajuda.addEventListener('click', abrirGuiaDaLumina);
  document.addEventListener('keydown', (evento) => { if (evento.key === 'Escape') fecharGuiaDaLumina(); });
  let vistaAntes = document.body.dataset.vista || '';
  new MutationObserver(() => {
    const vista = document.body.dataset.vista || '';
    if (vista === vistaAntes) return;
    vistaAntes = vista;
    if (vista !== 'view-ia') { fecharGuiaDaLumina(); return; }
    sugestoesEscolhidas = sortearSugestoesDaLumina();
    if (typeof desenharSugestoesDaLumina === 'function') desenharSugestoesDaLumina();
  }).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
  if (typeof desenharSugestoesDaLumina === 'function') desenharSugestoesDaLumina();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ligarLuminaMais);
else ligarLuminaMais();
