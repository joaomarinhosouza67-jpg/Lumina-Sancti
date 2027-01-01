const santosData = [

  {
    id: 'sagrada-familia',
    nome: 'A Sagrada Família',
    wiki: 'Sagrada Família',
    categoria: ['sagrada-familia'],
    resumo: 'Jesus, Maria e José, o modelo supremo de amor, fé e união para todas as famílias cristãs.',
    texto: `
      <p>A Sagrada Família é o nome pelo qual a tradição cristã se refere ao núcleo familiar formado por Jesus, Maria e José, considerado um modelo de amor, fé e união para as famílias cristãs ao longo dos séculos. Sua história começa com a Anunciação: segundo o Evangelho de Lucas, o anjo Gabriel anuncia a Maria, uma jovem de Nazaré ainda noiva de José, que ela conceberia um filho por obra do Espírito Santo, e que esse filho seria chamado Jesus.</p>
      <p>José, ao descobrir a gravidez de sua noiva, vive um momento de angústia e dúvida, sendo tranquilizado por um anjo em sonho. A partir de então, protege fielmente a família, enfrentando a fuga para o Egito para escapar de Herodes e estabelecendo-se depois em Nazaré, onde vivem uma vida simples de trabalho e oração.</p>
    `
  },

  {
    id: 'miguel',
    nome: 'São Miguel Arcanjo',
    wiki: 'Miguel (arcanjo)',
    categoria: ['arcanjos', 'grandes-santos'],
    festa: '09-29',
    resumo: 'O príncipe da milícia celeste e protetor da Igreja contra os ataques do mal.',
    texto: `
      <p>Segundo o livro do Apocalipse, foi Miguel quem liderou os anjos fiéis na batalha celeste contra Lúcifer e os anjos rebeldes, expulsando-os do Céu. Seu nome, que em hebraico significa "Quem como Deus?", é também seu grito de guerra contra o orgulho de quem quis se igualar ao Criador.</p>
      <p>Ao longo da história, Miguel apareceu em diversos momentos como defensor do povo de Deus — do Antigo Testamento às aparições marianas mais recentes. É invocado como protetor contra o mal em todas as suas formas, e uma antiga oração composta pelo Papa Leão XIII pede sua proteção diária contra as ciladas do demônio.</p>
    `
  },
  {
    id: 'gabriel',
    nome: 'São Gabriel Arcanjo',
    wiki: 'Gabriel (arcanjo)',
    categoria: ['arcanjos'],
    festa: '09-29',
    resumo: 'O mensageiro de Deus, que anunciou a Maria o nascimento do Salvador.',
    texto: `
      <p>Conhecido como o grande arauto das revelações divinas, São Gabriel trouxe as boas novas a Zacarias, anunciando o nascimento de João Batista, e depois a maior de todas as mensagens: a Anunciação à Virgem Maria, revelando que ela seria a mãe do Salvador.</p>
      <p>Seu nome significa "força de Deus" ou "Deus é minha força". Alguns estudiosos bíblicos também o identificam com o anjo que explicou visões proféticas ao profeta Daniel, séculos antes. É padroeiro dos mensageiros, jornalistas, radialistas e de todos que trabalham em comunicações, por ter sido o portador da mensagem mais importante já anunciada.</p>
    `
  },
  {
    id: 'rafael',
    nome: 'São Rafael Arcanjo',
    wiki: 'Rafael (arcanjo)',
    categoria: ['arcanjos'],
    festa: '09-29',
    resumo: 'O anjo da cura e guia seguro dos viajantes, conforme o Livro de Tobias.',
    texto: `
      <p>Seu nome significa "Deus cura". No Livro de Tobias, ele se apresenta disfarçado de companheiro de viagem ao jovem Tobias, guiando-o em segurança por uma jornada perigosa e ensinando-o a curar a cegueira de seu pai, Tobit, com o fel de um peixe.</p>
      <p>Somente ao fim da narrativa Rafael revela sua verdadeira identidade angélica, dizendo que apresenta as orações dos santos diante da glória de Deus. Por essa história, é invocado como protetor dos viajantes, dos médicos, dos enfermeiros e de todos que buscam cura física ou espiritual.</p>
    `
  },

  {
    id: 'agostinho',
    nome: 'Santo Agostinho de Hipona',
    wiki: 'Agostinho de Hipona',
    categoria: ['doutores', 'grandes-santos'],
    festa: '08-28',
    resumo: 'Um dos maiores pensadores da Igreja, que encontrou a verdade após uma juventude inquieta.',
    texto: `
      <p>Depois de uma vida de excessos e buscas filosóficas incessantes, Agostinho se converteu às lágrimas através das preces de sua mãe, Santa Mônica. Tornou-se Bispo de Hipona e um dos mais influentes teólogos da história, famoso por suas "Confissões".</p>
      <p>Antes da conversão, viveu anos entregue aos prazeres e a seitas filosóficas como o maniqueísmo, sempre em busca inquieta da verdade — busca que resumiu na célebre frase "Fizeste-nos, Senhor, para Ti, e o nosso coração está inquieto enquanto não repousa em Ti". Como bispo, escreveu obras que moldaram todo o pensamento cristão ocidental, como "A Cidade de Deus", e é considerado um dos maiores teólogos de todos os tempos.</p>
    `
  },
  {
    id: 'tomas-aquino',
    nome: 'São Tomás de Aquino',
    wiki: 'Tomás de Aquino',
    categoria: ['doutores'],
    festa: '01-28',
    resumo: 'O Doutor Angélico, cuja sabedoria uniu brilhantemente a fé e a razão.',
    texto: `
      <p>Frade dominicano de intelecto inigualável, Tomás de Aquino dedicou sua vida a explicar e defender a fé cristã através da filosofia. Sua obra-prima, a "Suma Teológica", é até hoje um pilar do estudo cristão.</p>
      <p>Nascido em família nobre italiana, escandalizou os parentes ao escolher entrar para os dominicanos — uma ordem mendicante — em vez da carreira eclesiástica de prestígio planejada para ele; os irmãos chegaram a mantê-lo preso por quase um ano tentando demovê-lo da ideia. Apesar do apelido de "boi mudo" que recebeu na juventude por sua quietude, seu mestre Alberto Magno profetizou que seu mugido ainda ecoaria pelo mundo inteiro — o que se confirmou com sua vastíssima obra, estudada em seminários até hoje.</p>
    `
  },
  {
    id: 'teresa-avila',
    nome: 'Santa Teresa de Ávila',
    wiki: 'Teresa de Ávila',
    categoria: ['doutores', 'grandes-santos'],
    festa: '10-15',
    resumo: 'Mística e reformadora do Carmelo, primeira mulher a ser declarada Doutora da Igreja.',
    texto: `
      <p>Mulher de personalidade forte e vida de profunda oração mental, Santa Teresa reformou a Ordem das Carmelitas enfrentando imensas dificuldades. Escreveu tratados espirituais grandiosos, como o "Castelo Interior".</p>
      <p>Entrou para o Carmelo ainda jovem, mas só depois de anos de vida religiosa mediana viveu uma conversão mais profunda, que a lançou numa intensa vida mística marcada por êxtases e visões. Viajou pela Espanha, muitas vezes doente e em condições precárias, fundando dezessete conventos reformados sempre com bom humor — dizia que "entre os pucheiros também anda o Senhor". Foi declarada Doutora da Igreja em 1970, a primeira mulher a receber esse título.</p>
    `
  },
  {
    id: 'antonio-padua',
    nome: 'Santo Antônio de Pádua',
    wiki: 'António de Lisboa',
    categoria: ['doutores', 'grandes-santos'],
    festa: '06-13',
    resumo: 'O santo dos milagres, grande pregador franciscano e Doutor da Igreja.',
    texto: `
      <p>Nascido em Lisboa, foi um teólogo brilhante. Ingressou na Ordem Franciscana e sua pregação era tão poderosa que atraía multidões. É o santo padroeiro dos pobres e conhecido como o "Arca do Testamento".</p>
      <p>Antes de se tornar franciscano, era cônego agostiniano dedicado ao estudo; mudou de ordem após ver os corpos de frades franciscanos martirizados no Marrocos, desejando também ele o martírio missionário — o que nunca aconteceu, mas sua vida se tornou um martírio silencioso de pregação incansável. Ficou conhecido por pregar até aos peixes quando os hereges se recusavam a ouvi-lo, e por sua devoção ao Menino Jesus, com quem é frequentemente representado nos braços.</p>
    `
  },
  {
    id: 'francisco-sales',
    nome: 'São Francisco de Sales',
    wiki: 'Francisco de Sales',
    categoria: ['doutores', 'grandes-santos'],
    festa: '01-24',
    resumo: 'Bispo da doçura, patrono dos jornalistas e escritor de profunda espiritualidade.',
    texto: `
      <p>Conhecido por sua paciência inesgotável e doçura de gênio, Francisco de Sales converteu milhares de calvinistas na região de Genebra através do amor e de panfletos explicativos (o que o tornou patrono dos jornalistas). É autor da célebre obra "Introdução à Vida Devota".</p>
      <p>Nascido em família nobre francesa, renunciou a uma carreira brilhante na advocacia e na política para se tornar padre, contrariando os planos do pai. Como bispo de Genebra, insistia que a santidade não era privilégio de religiosos, mas um caminho aberto a leigos em qualquer profissão — ideia revolucionária para sua época, que o tornou um dos grandes mestres espirituais voltados à vida comum das pessoas.</p>
    `
  },
  {
    id: 'catarina-sena',
    nome: 'Santa Catarina de Sena',
    wiki: 'Catarina de Sena',
    categoria: ['doutores', 'grandes-santos'],
    festa: '04-29',
    resumo: 'Mística leiga que, com sua coragem, convenceu um Papa a voltar para Roma.',
    texto: `
      <p>Filha de um tintureiro de Sena, Catarina consagrou-se a Deus ainda jovem e viveu uma vida de intensa oração e penitência, mesmo sem entrar em um convento, como terceira ordem dominicana. Recebeu os estigmas de forma invisível e dedicou-se ao cuidado dos doentes de peste e dos prisioneiros condenados à morte.</p>
      <p>Sua coragem espiritual ficou marcada na história quando, por meio de cartas e viagens, convenceu o Papa Gregório XI a encerrar o exílio da Sé em Avinhão e retornar a Roma. Deixou como legado o "Diálogo da Divina Providência" e é, ao lado de Santa Teresa de Ávila, uma das primeiras mulheres declaradas Doutoras da Igreja.</p>
    `
  },
  {
    id: 'jeronimo',
    nome: 'São Jerônimo',
    wiki: 'Jerônimo',
    categoria: ['doutores'],
    festa: '09-30',
    resumo: 'O sábio tradutor da Bíblia para o latim, que viveu como eremita no deserto.',
    texto: `
      <p>Erudito de temperamento forte e inquieto, Jerônimo dedicou décadas de sua vida ao estudo das Escrituras, chegando a viver como eremita no deserto da Síria para se aprofundar na oração e na penitência. Aprendeu hebraico e grego com rigor incomum para sua época.</p>
      <p>Seu maior legado é a Vulgata, a tradução da Bíblia inteira para o latim a partir dos textos originais, que se tornou a versão oficial usada pela Igreja por mais de mil anos. É considerado o patrono dos tradutores, bibliotecários e estudiosos da Palavra de Deus.</p>
    `
  },
  {
    id: 'ambrosio',
    nome: 'Santo Ambrósio de Milão',
    wiki: 'Ambrósio de Milão',
    categoria: ['doutores'],
    festa: '12-07',
    resumo: 'Bispo de Milão, grande orador que batizou Santo Agostinho.',
    texto: `
      <p>Governador romano ainda catecúmeno quando foi aclamado bispo de Milão pelo povo, Ambrósio precisou aprender teologia às pressas para assumir a missão que lhe foi confiada. Tornou-se um dos maiores pregadores de seu tempo, defendendo com firmeza a fé diante até mesmo de imperadores.</p>
      <p>Foi ele quem, com sua eloquência e exemplo de vida, conduziu à conversão o jovem professor de retórica Agostinho, batizando-o na noite de Páscoa de 387. Compôs também belos hinos litúrgicos que ainda hoje ecoam na tradição musical da Igreja.</p>
    `
  },
  {
    id: 'joao-crisostomo',
    nome: 'São João Crisóstomo',
    wiki: 'João Crisóstomo',
    categoria: ['doutores'],
    festa: '09-13',
    resumo: '"Boca de Ouro", o maior pregador da Igreja antiga.',
    texto: `
      <p>Patriarca de Constantinopla, João recebeu o apelido de "Crisóstomo" — Boca de Ouro — por sua extraordinária capacidade de pregar, unindo profundidade teológica a uma linguagem simples que tocava o coração do povo. Denunciava sem medo os excessos dos poderosos e a indiferença com os pobres.</p>
      <p>Essa coragem lhe custou caro: foi exilado duas vezes por ordem da imperatriz Eudóxia, que se sentiu atingida por suas homilias. Morreu no caminho de seu segundo exílio, deixando um extenso legado de comentários bíblicos e sermões que permanecem entre os mais lidos da Antiguidade cristã.</p>
    `
  },
  {
    id: 'gregorio-magno',
    nome: 'São Gregório Magno',
    wiki: 'Papa Gregório I',
    categoria: ['doutores'],
    festa: '09-03',
    resumo: 'O Papa que se autodenominou "servo dos servos de Deus" e reformou a liturgia.',
    texto: `
      <p>Nascido em uma família nobre romana, Gregório abandonou uma carreira política promissora para se tornar monge, mas foi chamado de volta à vida pública e eleito Papa em 590, em meio a fome, peste e invasões bárbaras em Roma. Cunhou para si o título de "servo dos servos de Deus", que os pontífices usam até hoje.</p>
      <p>Reorganizou o canto litúrgico — hoje chamado de canto gregoriano em sua homenagem — e enviou monges missionários para evangelizar a Inglaterra. Sua administração sábia e sua vasta obra escrita lhe renderam o título de "Magno", o Grande.</p>
    `
  },
  {
    id: 'boaventura',
    nome: 'São Boaventura',
    wiki: 'Boaventura de Bagnoregio',
    categoria: ['doutores'],
    festa: '07-15',
    resumo: 'O Doutor Seráfico, que guiou a Ordem Franciscana com sabedoria e amor.',
    texto: `
      <p>Segundo a tradição, foi curado ainda criança por São Francisco de Assis, que ao vê-lo restabelecido teria exclamado "Ó boa ventura!" — origem de seu nome religioso. Entrou para os franciscanos e tornou-se um dos maiores teólogos místicos de seu tempo, amigo próximo de Tomás de Aquino.</p>
      <p>Como Ministro Geral da Ordem, soube unir com equilíbrio o rigor da vida espiritual franciscana às exigências do crescimento da comunidade. Escreveu obras místicas profundas, como "A Jornada da Mente para Deus", e recebeu o título de Doutor Seráfico pela doçura e ardor de sua doutrina.</p>
    `
  },
  {
    id: 'alberto-magno',
    nome: 'Santo Alberto Magno',
    wiki: 'Alberto Magno',
    categoria: ['doutores'],
    festa: '11-15',
    resumo: 'O Doutor Universal, mestre de Tomás de Aquino e pioneiro no estudo da natureza.',
    texto: `
      <p>Frade dominicano de curiosidade insaciável, Alberto dedicou-se ao estudo de praticamente todos os ramos do conhecimento de sua época: filosofia, teologia, botânica, astronomia e mineralogia, o que lhe valeu o título de Doutor Universal. Acreditava que o estudo da criação era também um caminho para conhecer o Criador.</p>
      <p>Foi professor em Paris e Colônia, onde teve como aluno um jovem chamado Tomás de Aquino, cujo gênio soube reconhecer e defender quando outros o subestimavam. Por seu pioneirismo científico dentro da fé, é considerado o patrono dos cientistas.</p>
    `
  },
  {
    id: 'joao-da-cruz',
    nome: 'São João da Cruz',
    wiki: 'João da Cruz',
    categoria: ['doutores', 'grandes-santos'],
    festa: '12-14',
    resumo: 'Poeta místico e reformador do Carmelo ao lado de Santa Teresa de Ávila.',
    texto: `
      <p>Frade carmelita de estatura pequena e alma imensa, João uniu-se a Santa Teresa de Ávila na reforma da Ordem do Carmelo, o que lhe trouxe perseguição dos próprios irmãos religiosos: chegou a ser mantido preso e maltratado em uma cela minúscula em Toledo por meses.</p>
      <p>Foi justamente nesse cativeiro que compôs alguns de seus versos mais belos. Sua poesia mística — "Noite Escura", "Cântico Espiritual", "Chama Viva de Amor" — descreve com delicadeza incomparável o caminho da alma até a união com Deus, e continua a influenciar poetas e místicos de todas as tradições.</p>
    `
  },
  {
    id: 'hildegarda',
    nome: 'Santa Hildegarda de Bingen',
    wiki: 'Hildegarda de Bingen',
    categoria: ['doutores'],
    festa: '09-17',
    resumo: 'Abadessa visionária, compositora e estudiosa da natureza na Alemanha medieval.',
    texto: `
      <p>Entregue ainda menina a um mosteiro beneditino na Alemanha, Hildegarda relatava ter visões divinas desde a infância, que só passou a registrar por escrito já adulta, com a bênção da Igreja. Tornou-se abadessa e uma das vozes espirituais mais respeitadas de seu tempo, aconselhando papas e imperadores.</p>
      <p>Foi também compositora — suas melodias sacras são cantadas até hoje — e escreveu tratados detalhados sobre plantas medicinais e o corpo humano, um feito notável para uma mulher do século XII. Foi declarada Doutora da Igreja em 2012.</p>
    `
  },
  {
    id: 'afonso-ligorio',
    nome: 'Santo Afonso Maria de Ligório',
    wiki: 'Afonso Maria de Ligório',
    categoria: ['doutores'],
    festa: '08-01',
    resumo: 'Advogado que se tornou bispo e fundador dos Redentoristas, mestre da teologia moral.',
    texto: `
      <p>Brilhante advogado napolitano, Afonso abandonou a carreira jurídica após perder uma causa por um detalhe que havia lhe escapado, entendendo o episódio como um chamado de Deus. Ordenou-se padre dedicado sobretudo à evangelização dos mais pobres e abandonados do campo.</p>
      <p>Fundou a Congregação do Santíssimo Redentor (Redentoristas) e escreveu uma vastíssima obra sobre teologia moral, buscando sempre equilibrar o rigor com a misericórdia no acompanhamento das almas. É considerado o patrono dos confessores e moralistas.</p>
    `
  },
  {
    id: 'joao-henry-newman',
    nome: 'São John Henry Newman',
    wiki: 'John Henry Newman',
    categoria: ['doutores', 'grandes-santos'],
    festa: '10-09',
    resumo: 'Cardeal inglês convertido do anglicanismo, recentemente proclamado Doutor da Igreja.',
    texto: `
      <p>Um dos maiores intelectuais ingleses do século XIX, Newman era um respeitado clérigo e professor anglicano em Oxford quando, após anos de estudo e busca sincera pela verdade, converteu-se ao catolicismo em 1845 — um gesto que lhe custou amizades e prestígio, mas que ele descreveu como entrar finalmente em "porto seguro".</p>
      <p>Ordenado padre católico e depois nomeado cardeal, fundou o Oratório na Inglaterra e escreveu obras fundamentais sobre a consciência e o desenvolvimento da doutrina cristã. Canonizado em 2019, foi proclamado Doutor da Igreja pelo Papa Leão XIV em novembro de 2025, tornando-se copadroeiro de todos os que participam da educação, junto com São Tomás de Aquino.</p>
    `
  },

  {
    id: 'joao-paulo-ii',
    nome: 'São João Paulo II',
    wiki: 'Papa João Paulo II',
    categoria: ['grandes-santos'],
    festa: '10-22',
    resumo: 'O Papa peregrino que viajou o mundo levando a mensagem de Cristo aos jovens e às famílias.',
    texto: `
      <p>Karol Wojtyła, nascido na Polônia, guiou a Igreja Católica em um dos pontificados mais longos e marcantes da história. Criador das Jornadas Mundiais da Juventude, foi um incansável defensor da vida, da paz e do amor humano.</p>
      <p>Viveu a juventude sob a ocupação nazista da Polônia, trabalhando em uma pedreira e uma fábrica química para escapar da deportação, e depois sob o regime comunista, formando-se secretamente para o sacerdócio. Como papa, sobreviveu a um atentado a tiros em 1981 e, anos depois, visitou pessoalmente na prisão o homem que tentou matá-lo, perdoando-o. Viajou mais que qualquer papa anterior, levando a mensagem cristã a mais de cem países, e foi canonizado em 2014.</p>
    `
  },
  {
    id: 'francisco-assis',
    nome: 'São Francisco de Assis',
    wiki: 'Francisco de Assis',
    categoria: ['grandes-santos'],
    festa: '10-04',
    resumo: 'O Poverello de Assis, que renunciou à riqueza para esposar a Senhora Pobreza e amar a criação.',
    texto: `
      <p>Nascido em Assis, abriu mão de uma vida de festas e riquezas após uma profunda conversão ao abraçar um leproso. Fundou a Ordem Franciscana e via a Deus em toda a criação, compondo o Cântico das Criaturas e recebendo os estigmas antes de falecer em 1226.</p>
      <p>Filho de um rico comerciante de tecidos, vivia entregue às diversões da juventude até que uma doença e a experiência da guerra o levaram a repensar a vida; o momento decisivo veio diante de um crucifixo na capela de São Damião, que ele ouviu lhe dizer "Francisco, reconstrói minha Igreja". Entendeu literalmente a princípio, reformando capelas com as próprias mãos, até perceber que a missão era maior. Renunciou publicamente à herança do pai, despindo-se das próprias roupas na praça da cidade, e passou a viver na mais radical pobreza, atraindo companheiros e fundando uma das maiores famílias religiosas da história da Igreja.</p>
    `
  },
  {
    id: 'jose',
    nome: 'São José',
    wiki: 'José de Nazaré',
    categoria: ['sagrada-familia', 'grandes-santos'],
    festa: '03-19',
    resumo: 'O pai adotivo de Jesus, homem justo, padroeiro da Igreja Universal e modelo de operário.',
    texto: `
      <p>Silencioso e profundamente justo, acolheu Maria e protegeu o Menino Jesus, trabalhando com as mãos em Nazaré para prover o sustento da Sagrada Família. É o exemplo perfeito de paternidade, zelo e obediência à vontade divina.</p>
      <p>Os Evangelhos não registram nenhuma palavra sua — José é o santo do silêncio e da ação, não dos discursos. Um anjo o instrui em sonhos por três vezes: para não temer receber Maria como esposa, para fugir com a família para o Egito diante da ameaça de Herodes, e para depois retornar a Nazaré. Carpinteiro de ofício, ensinou seu próprio trabalho a Jesus. A Igreja o proclama padroeiro da Igreja Universal, dos operários e da boa morte, por se acreditar que faleceu nos braços de Jesus e Maria.</p>
    `
  },
  {
    id: 'padre-pio',
    nome: 'São Padre Pio de Pietrelcina',
    wiki: 'Padre Pio de Pietrelcina',
    categoria: ['grandes-santos'],
    festa: '09-23',
    resumo: 'Frade capuchinho que carregou os estigmas de Cristo e dedicou sua vida à confissão e à oração.',
    texto: `
      <p>Francesco Forgione nasceu em 1887 na Itália. Entrou para os capuchinhos adotando o nome de Pio. Foi um homem de oração e sofrimento profundo, que recebeu visivelmente os estigmas em 1918. Dedicava horas intermináveis no confessionário para reconciliar os pecadores com Deus.</p>
      <p>Passava até dezesseis horas por dia ouvindo confissões, e relatos de sua época contam que conseguia perceber pecados escondidos dos penitentes antes mesmo que os confessassem, levando muitos a uma conversão profunda apenas pelo encontro com ele. Apesar da fama e das multidões que o procuravam, viveu décadas sob suspeita e restrições da própria Igreja, que investigou por anos os fenômenos místicos ao seu redor — obedeceu sempre, mesmo quando isso significava sofrimento. Fundou também a "Casa Alívio do Sofrimento", um grande hospital para os pobres.</p>
    `
  },
  {
    id: 'faustina',
    nome: 'Santa Faustina Kowalska',
    wiki: 'Maria Faustina Kowalska',
    categoria: ['grandes-santos'],
    festa: '10-05',
    resumo: 'A apóstola da Divina Misericórdia, que recebeu visões de Jesus misericordioso.',
    texto: `
      <p>Religiosa polonesa com uma vida mística monumental. Jesus apareceu a ela confiando-lhe a missão de espalhar a devoção à Divina Misericórdia pelo mundo inteiro, resultando no quadro de Jesus Misericordioso e no Terço da Misericórdia.</p>
      <p>Filha de camponeses pobres, teve pouca instrução formal e trabalhou como empregada doméstica antes de conseguir entrar para a vida religiosa, sendo aceita como irmã leiga na Congregação das Irmãs de Nossa Senhora da Misericórdia. Registrou suas experiências místicas por ordem do confessor num diário, hoje publicado como "Diário: A Misericórdia Divina na Minha Alma". Foi por meio dela que o Papa João Paulo II, seu compatriota polonês, instituiu a Festa da Divina Misericórdia no domingo seguinte à Páscoa.</p>
    `
  },
  {
    id: 'dulce-pobres',
    nome: 'Santa Dulce dos Pobres',
    wiki: 'Irmã Dulce',
    categoria: ['grandes-santos'],
    festa: '08-13',
    resumo: 'O "Anjo bom da Bahia", primeira mulher nascida no Brasil a ser canonizada.',
    texto: `
      <p>Maria Rita dedicou toda a sua vida ao cuidado dos doentes e miseráveis. Começou abrigando doentes no galinheiro de seu convento, o que mais tarde se transformaria no maior hospital beneficente do Brasil (Obras Sociais Irmã Dulce).</p>
      <p>Faleceu em 13 de março de 1992, em plena Quaresma — por isso a Arquidiocese de Salvador, de acordo com o Vaticano, fixou sua festa litúrgica em 13 de agosto, data em que, ainda jovem, fez seus votos religiosos e recebeu o nome de Irmã Dulce.</p>
    `
  },
  {
    id: 'teresa-calcuta',
    nome: 'Santa Teresa de Calcutá',
    wiki: 'Teresa de Calcutá',
    categoria: ['grandes-santos'],
    festa: '09-05',
    resumo: 'A "Mãe dos Pobres", que serviu os mais abandonados nas ruas de Calcutá.',
    texto: `
      <p>Nascida Anjezë Gonxhe Bojaxhiu em 1910, em Skopje, ainda jovem sentiu o chamado para a vida religiosa e partiu para a Índia, onde lecionou por anos em um colégio de meninas em Calcutá. Foi ali, em 1946, que ouviu o que chamou de "um chamado dentro do chamado": deixar tudo para servir os mais pobres entre os pobres, nas ruas.</p>
      <p>Fundou as Missionárias da Caridade, congregação que hoje atua em mais de cem países recolhendo doentes, moribundos e abandonados de quem ninguém mais cuidava. Recebeu o Prêmio Nobel da Paz em 1979, doando todo o valor aos pobres. Canonizada em 2016, sua festa foi fixada em 5 de setembro, data de sua morte em 1997.</p>
    `
  },
  {
    id: 'bernadete',
    nome: 'Santa Bernadete Soubirous',
    wiki: 'Bernadette Soubirous',
    categoria: ['santos-jovens', 'grandes-santos'],
    festa: '04-16',
    resumo: 'A jovem vidente de Lourdes, que acolheu com humildade as aparições de Nossa Senhora.',
    texto: `
      <p>Uma jovem camponesa humilde e analfabeta de Lourdes, na França, a quem a Virgem Maria apareceu 18 vezes na Gruta de Massabielle. Apesar de todos os interrogatórios e desconfianças, Bernadete manteve-se firme, serena e humilde, vivendo depois como freira na congregação de Nevers.</p>
      <p>Doente de asma desde criança e vivendo em extrema pobreza, Bernadete não sabia nem ler quando teve a primeira aparição, em 1858, o que tornou seu testemunho ainda mais notável diante de autoridades céticas que a interrogaram repetidas vezes. Foi durante uma das aparições que a Senhora pediu que cavasse no chão — surgindo ali a fonte de água que até hoje atrai milhões de peregrinos em busca de cura. Só depois Bernadete revelou que a visão se identificara dizendo "Eu sou a Imaculada Conceição".</p>
    `
  },
  {
    id: 'joana-darc',
    nome: 'Santa Joana d\'Arc',
    wiki: 'Joana d\'Arc',
    categoria: ['santos-jovens', 'grandes-santos'],
    festa: '05-30',
    resumo: 'A Donzela de Orléans, heroína nacional e guerreira guiada por vozes celestes.',
    texto: `
      <p>Camponesa francesa que, guiada pelas vozes de São Miguel, Santa Catarina e Santa Margarida, liderou o exército francês contra a dominação inglesa durante a Guerra dos Cem Anos. Foi capturada, julgada injustamente por um tribunal político e queimada viva na fogueira aos 19 anos.</p>
      <p>Começou a ouvir as vozes celestes aos treze anos, e aos dezessete convenceu o príncipe herdeiro francês, Carlos VII, a lhe confiar tropas para libertar a cidade sitiada de Orléans — vitória que mudou o rumo da guerra. Capturada pelos borguinhões e vendida aos ingleses, foi condenada por heresia principalmente por vestir roupas masculinas em batalha. Vinte e cinco anos depois de sua morte, um novo julgamento a inocentou completamente; foi canonizada em 1920 e é hoje padroeira da França.</p>
    `
  },
  {
    id: 'lourenco',
    nome: 'São Lourenço',
    wiki: 'Lourenço de Roma',
    categoria: ['grandes-santos'],
    festa: '08-10',
    resumo: 'Diácono romano e mártir, famoso por seu bom humor diante do martírio.',
    texto: `
      <p>Diácono da Igreja em Roma encarregado dos bens da diocese e da ajuda aos pobres. Quando ordenado a entregar os tesouros da Igreja ao imperador romano, Lourenço apresentou os pobres, órfãos e doentes, dizendo que aqueles eram os verdadeiros tesouros. Foi martirizado queimado numa grelha.</p>
      <p>Diante da fúria do prefeito romano ao ouvir essa resposta, Lourenço foi condenado a um martírio lento sobre uma grelha de ferro em brasas. A tradição conta que, em meio ao suplício, ainda teve ânimo para dizer aos algozes "podem virar-me, deste lado já estou assado" — episódio que o tornou, com o tempo, patrono também dos cozinheiros. Sua coragem diante da morte impressionou tanto Roma que, em poucas décadas, seu culto já rivalizava com o dos próprios apóstolos Pedro e Paulo.</p>
    `
  },
  {
    id: 'inacio-loyola',
    nome: 'Santo Inácio de Loyola',
    wiki: 'Inácio de Loyola',
    categoria: ['grandes-santos'],
    festa: '07-31',
    resumo: 'O soldado espanhol ferido em batalha que se tornou fundador dos jesuítas.',
    texto: `
      <p>Cavaleiro espanhol vaidoso e ambicioso, Inácio teve a perna estraçalhada por uma bala de canhão na defesa de Pamplona. Durante a longa e dolorosa convalescença, sem outra leitura disponível, mergulhou em livros sobre a vida de Cristo e dos santos — e sua vida mudou de rumo por completo.</p>
      <p>Fundou a Companhia de Jesus, ordem marcada pela obediência, pela disciplina espiritual e pela missão. Seus "Exercícios Espirituais", fruto de sua própria conversão, continuam sendo um dos caminhos de oração mais praticados até hoje em todo o mundo.</p>
    `
  },
  {
    id: 'francisco-xavier',
    nome: 'São Francisco Xavier',
    wiki: 'Francisco Xavier',
    categoria: ['grandes-santos'],
    festa: '12-03',
    resumo: 'O grande missionário que levou o Evangelho à Índia, ao Japão e a toda a Ásia.',
    texto: `
      <p>Companheiro de Santo Inácio de Loyola desde os tempos de estudante em Paris, Francisco Xavier tornou-se um dos primeiros e mais ardorosos missionários jesuítas, partindo para a Índia em 1541 e nunca mais voltando à Europa.</p>
      <p>Percorreu Goa, as ilhas do sudeste asiático e o Japão, aprendendo línguas e costumes locais para anunciar a fé, e batizando, segundo a tradição, uma multidão de pessoas. Morreu à beira do litoral chinês, sonhando ainda em evangelizar aquele imenso país. É considerado o maior missionário desde os tempos apostólicos.</p>
    `
  },
  {
    id: 'vicente-paulo',
    nome: 'São Vicente de Paulo',
    wiki: 'Vicente de Paulo',
    categoria: ['grandes-santos'],
    festa: '09-27',
    resumo: 'O padre francês que dedicou toda a vida ao socorro dos pobres e abandonados.',
    texto: `
      <p>Filho de camponeses franceses, Vicente teve uma trajetória sacerdotal comum até que uma série de encontros com a miséria do campo transformou seu coração e sua missão: passou a viver inteiramente para o serviço dos pobres, dos presos e dos doentes.</p>
      <p>Fundou a Congregação da Missão (Padres Lazaristas) e, ao lado de Santa Luísa de Marillac, as Filhas da Caridade, uma das primeiras ordens femininas a atuar fora da clausura, diretamente entre os necessitados. É o patrono de todas as obras de caridade cristã.</p>
    `
  },
  {
    id: 'bento-nursia',
    nome: 'São Bento de Núrsia',
    wiki: 'Bento de Núrsia',
    categoria: ['grandes-santos'],
    festa: '07-11',
    resumo: 'O pai do monaquismo ocidental, autor da Regra que ainda guia mosteiros pelo mundo.',
    texto: `
      <p>Diante da decadência moral de Roma, o jovem Bento retirou-se para viver em oração e penitência em uma gruta isolada. Aos poucos, discípulos foram se juntando a ele, e assim nasceram os primeiros mosteiros beneditinos, entre eles o célebre Monte Cassino.</p>
      <p>Escreveu a Regra de São Bento, marcada pelo lema "ora et labora" (reza e trabalha), que equilibra oração, estudo e trabalho manual com bom senso e moderação. Sua irmã gêmea, Santa Escolástica, seguiu caminho semelhante fundando o ramo feminino da vida monástica. É considerado copadroeiro da Europa.</p>
    `
  },
  {
    id: 'cecilia',
    nome: 'Santa Cecília',
    wiki: 'Cecília de Roma',
    categoria: ['grandes-santos'],
    festa: '11-22',
    resumo: 'Jovem mártir romana, padroeira dos músicos e da música sacra.',
    texto: `
      <p>Jovem de família nobre romana, Cecília havia consagrado seu coração a Deus, mas foi dada em casamento contra sua vontade. Conta a tradição que, durante a própria festa de núpcias, enquanto os instrumentos tocavam, ela cantava a Deus em seu coração — episódio que a tornou, com o tempo, padroeira dos músicos.</p>
      <p>Conseguiu converter o marido e o cunhado à fé cristã antes de todos serem martirizados durante as perseguições romanas. Seu túmulo, redescoberto séculos depois com o corpo intacto, tornou-se um dos mais visitados de Roma.</p>
    `
  },
  {
    id: 'sebastiao',
    nome: 'São Sebastião',
    wiki: 'Sebastião de Narbona',
    categoria: ['grandes-santos'],
    festa: '01-20',
    resumo: 'Soldado romano martirizado com flechas, sobrevivente que se tornou símbolo de fortaleza.',
    texto: `
      <p>Oficial do exército do imperador Diocleciano, Sebastião usava sua posição para socorrer secretamente os cristãos perseguidos, até ser descoberto e condenado a morrer amarrado a um poste e crivado de flechas pelos próprios soldados.</p>
      <p>Segundo a tradição, sobreviveu graças aos cuidados de uma piedosa mulher chamada Irene, e voltou a se apresentar diante do imperador para denunciar a perseguição — sendo então martirizado definitivamente a golpes. É invocado como protetor contra epidemias e padroeiro dos atletas e soldados.</p>
    `
  },
  {
    id: 'judas-tadeu',
    nome: 'São Judas Tadeu',
    wiki: 'Judas Tadeu',
    categoria: ['grandes-santos'],
    festa: '10-28',
    resumo: 'Apóstolo de Jesus, hoje o mais popular intercessor das causas urgentes e impossíveis.',
    texto: `
      <p>Um dos doze apóstolos escolhidos por Jesus, Judas Tadeu percorreu diversas regiões pregando o Evangelho após a Ressurreição e o Pentecostes, sendo tradicionalmente associado também à Pérsia, onde teria sido martirizado ao lado de São Simão.</p>
      <p>Por sua semelhança de nome com Judas Iscariotes, durante séculos foi um dos apóstolos menos invocados — o que, segundo a devoção popular, o tornou especialmente disposto a atender quem recorre a ele em situações desesperadoras. Hoje é um dos santos mais queridos do Brasil, invocado nas causas urgentes e impossíveis.</p>
    `
  },
  {
    id: 'jorge',
    nome: 'São Jorge',
    wiki: 'São Jorge',
    categoria: ['grandes-santos'],
    festa: '04-23',
    resumo: 'O cavaleiro mártir cuja lenda do dragão simboliza a vitória do bem sobre o mal.',
    texto: `
      <p>Soldado romano de origem grega, Jorge serviu no exército do imperador Diocleciano até que a onda de perseguição aos cristãos o obrigou a escolher entre negar a fé ou morrer. Escolheu permanecer fiel e foi torturado e decapitado no início do século IV.</p>
      <p>A famosa lenda do cavaleiro que enfrenta um dragão para salvar uma princesa surgiu séculos depois, tornando-se símbolo da coragem cristã diante do mal. É padroeiro de soldados, escoteiros e de países como a Geórgia e a Inglaterra, e uma das devoções mais fervorosas do Rio de Janeiro.</p>
    `
  },
  {
    id: 'cristovao',
    nome: 'São Cristóvão',
    wiki: 'Cristóvão da Lícia',
    categoria: ['grandes-santos'],
    festa: '07-25',
    resumo: 'O lendário gigante que carregou o Menino Jesus e se tornou padroeiro dos viajantes.',
    texto: `
      <p>Segundo a bela tradição que cerca sua história, Cristóvão era um homem de força extraordinária que decidiu colocar-se a serviço do rei mais poderoso que encontrasse. Um eremita o aconselhou a servir a Deus, carregando viajantes através de um rio perigoso.</p>
      <p>Uma noite, carregou nos ombros uma criança que, no meio da travessia, foi ficando cada vez mais pesada — era o próprio Cristo, que levava sobre si o peso do mundo. Daí seu nome, "Cristóvão" (aquele que carrega Cristo). É invocado como protetor dos viajantes e motoristas.</p>
    `
  },
  {
    id: 'cosme-damiao',
    nome: 'Santos Cosme e Damião',
    wiki: 'Cosme e Damião',
    categoria: ['grandes-santos'],
    festa: '09-26',
    resumo: 'Irmãos gêmeos médicos que curavam gratuitamente em nome de Cristo.',
    texto: `
      <p>Nascidos na Arábia, Cosme e Damião estudaram medicina e passaram a atender gratuitamente os doentes que a eles recorriam, recusando qualquer pagamento — por isso ficaram conhecidos como "anárgiros", os que curam sem receber nada em troca. Sua fama de caridade e competência se espalhou rapidamente.</p>
      <p>Foram presos e martirizados durante as perseguições do imperador Diocleciano, permanecendo fiéis até o fim. Sua festa litúrgica oficial é em 26 de setembro, mas no Brasil a devoção popular costuma distribuir doces às crianças em 27 de setembro, em memória de sua generosidade.</p>
    `
  },
  {
    id: 'rita-cassia',
    nome: 'Santa Rita de Cássia',
    wiki: 'Rita de Cássia',
    categoria: ['grandes-santos'],
    festa: '05-22',
    resumo: 'A "santa dos casos impossíveis", que atravessou um casamento difícil até a vida religiosa.',
    texto: `
      <p>Rita sonhava desde menina com a vida religiosa, mas obedeceu aos pais e casou-se ainda jovem com um homem violento e infiel. Suportou o casamento com paciência e oração por quase vinte anos, conseguindo, antes de sua morte trágica, converter o coração do marido.</p>
      <p>Viúva, tentou por três vezes entrar num convento agostiniano até ser finalmente aceita. Já religiosa, recebeu na testa uma ferida dolorosa, como se fosse um espinho da coroa de Cristo, que carregou até o fim da vida. Tornou-se a grande padroeira dos casos considerados impossíveis.</p>
    `
  },
  {
    id: 'isabel-hungria',
    nome: 'Santa Isabel da Hungria',
    wiki: 'Isabel da Hungria',
    categoria: ['grandes-santos'],
    festa: '11-17',
    resumo: 'Princesa húngara que trocou o luxo da corte pelo cuidado direto dos pobres.',
    texto: `
      <p>Filha do rei da Hungria, Isabel foi criada na corte da Turíngia, onde se casou ainda jovem por amor com o landgrave Luís. Apesar da vida de privilégios, dedicava-se pessoalmente a levar pão, roupas e cuidados aos pobres do reino, o que não era bem visto por toda a nobreza.</p>
      <p>Segundo a tradição, um dia foi surpreendida pelo marido carregando pão escondido no manto para os necessitados; ao abri-lo diante dele, os pães haviam se transformado em rosas. Ficou viúva ainda jovem e passou a viver com simplicidade franciscana, construindo um hospital onde ela mesma cuidava dos doentes.</p>
    `
  },
  {
    id: 'monica',
    nome: 'Santa Mônica',
    wiki: 'Mônica de Hipona',
    categoria: ['grandes-santos'],
    festa: '08-27',
    resumo: 'A mãe que, com décadas de lágrimas e oração, alcançou a conversão do filho Agostinho.',
    texto: `
      <p>Casada com um homem pagão de temperamento difícil, Mônica viveu sua fé com paciência e firmeza, conseguindo, com o tempo, a conversão do marido e da sogra. Sua maior batalha, porém, foi acompanhar o filho, Agostinho, em anos de vida dispersa, longe da Igreja e da verdade.</p>
      <p>Ela o seguiu de perto em várias cidades, chorando e rezando incessantemente por sua conversão, até presenciar, já em Milão, o momento em que ele finalmente se voltou para Deus, guiado por Santo Ambrósio. É a grande padroeira das mães que perseveram na oração pelos filhos.</p>
    `
  },
  {
    id: 'expedito',
    nome: 'Santo Expedito',
    wiki: 'Santo Expedito',
    categoria: ['grandes-santos'],
    festa: '04-19',
    resumo: 'O santo das causas urgentes, invocado por quem precisa de uma resposta rápida.',
    texto: `
      <p>A tradição conta que Expedito era um soldado romano que, ao decidir se converter ao cristianismo, foi tentado pelo próprio demônio, disfarçado de corvo, a adiar a decisão para o dia seguinte. Expedito teria pisado o pássaro e respondido: "Hoje mesmo serei cristão!" — e assim o fez, sem demora.</p>
      <p>Essa determinação em não adiar o que é urgente tornou-se sua marca devocional: é hoje um dos santos mais invocados no Brasil para as causas que não podem esperar, sempre representado com uma cruz onde se lê a palavra latina "Hodie" (hoje).</p>
    `
  },
  {
    id: 'barbara',
    nome: 'Santa Bárbara',
    wiki: 'Bárbara de Nicomédia',
    categoria: ['grandes-santos'],
    festa: '12-04',
    resumo: 'Jovem mártir trancada por seu próprio pai, invocada contra tempestades e perigos súbitos.',
    texto: `
      <p>Segundo a tradição, Bárbara era filha de um rico pagão que, temendo perder o controle sobre sua beleza e inteligência, a manteve trancada em uma torre. Foi lá que ela, secretamente, conheceu a fé cristã e decidiu abraçá-la, mandando abrir uma terceira janela na torre em honra à Santíssima Trindade.</p>
      <p>Ao descobrir a conversão da filha, o próprio pai a entregou às autoridades e, segundo o relato popular, foi atingido por um raio logo depois de executá-la. Por isso, Santa Bárbara é invocada como protetora contra tempestades, raios e mortes repentinas.</p>
    `
  },
  {
    id: 'jose-anchieta',
    nome: 'São José de Anchieta',
    wiki: 'José de Anchieta',
    categoria: ['grandes-santos'],
    festa: '06-09',
    resumo: 'O "Apóstolo do Brasil", missionário jesuíta que ajudou a fundar São Paulo.',
    texto: `
      <p>Nascido nas Ilhas Canárias, José de Anchieta chegou ainda jovem ao Brasil como missionário jesuíta, dedicando-se de corpo e alma à evangelização dos povos indígenas. Aprendeu a língua tupi com tanta profundidade que escreveu sua primeira gramática, além de catecismos, poemas e peças de teatro para ensinar a fé.</p>
      <p>Participou da fundação do Colégio de São Paulo de Piratininga, origem da cidade de São Paulo, e ajudou a selar a paz entre portugueses e índios tamoios, oferecendo-se como refém. Foi canonizado em 2014 pelo Papa Francisco, tornando-se um dos grandes símbolos da fé no Brasil colonial.</p>
    `
  },
  {
    id: 'madre-paulina',
    nome: 'Santa Paulina do Coração Agonizante de Jesus',
    wiki: 'Madre Paulina',
    categoria: ['grandes-santos'],
    festa: '07-09',
    resumo: 'Imigrante italiana que se tornou a primeira pessoa ligada ao Brasil a ser canonizada.',
    texto: `
      <p>Amábile Lúcia Visintainer nasceu na Itália e emigrou ainda criança para Santa Catarina, no sul do Brasil, com sua família. Desde jovem sentiu o chamado para cuidar dos mais pobres, começando a acolher doentes em um pequeno casebre ao lado de sua casa.</p>
      <p>Fundou a Congregação das Irmãzinhas da Imaculada Conceição, adotando o nome de Madre Paulina, e mais tarde expandiu sua obra para São Paulo, cuidando de doentes, órfãos e ex-escravizados. Foi canonizada em 2002, tornando-se a primeira pessoa com vínculo direto ao Brasil elevada aos altares.</p>
    `
  },
  {
    id: 'edith-stein',
    nome: 'Santa Teresa Benedita da Cruz (Edith Stein)',
    wiki: 'Edith Stein',
    categoria: ['grandes-santos'],
    festa: '08-09',
    resumo: 'Filósofa judia convertida ao catolicismo, morta em Auschwitz por ser cristã e judia.',
    texto: `
      <p>Nascida em uma família judia praticante na Alemanha, Edith Stein tornou-se uma brilhante filósofa, discípula do fenomenólogo Edmund Husserl. Após anos de busca intelectual, a leitura da autobiografia de Santa Teresa de Ávila, numa única noite, mudou completamente o rumo de sua vida: converteu-se ao catolicismo.</p>
      <p>Entrou para o Carmelo, adotando o nome de Teresa Benedita da Cruz, mas, com a perseguição nazista aos judeus, foi presa junto com sua irmã e deportada para o campo de extermínio de Auschwitz, onde morreu em 1942. É reconhecida como mártir e copadroeira da Europa.</p>
    `
  },
  {
    id: 'joao-bosco',
    nome: 'São João Bosco',
    wiki: 'Dom Bosco',
    categoria: ['grandes-santos'],
    festa: '01-31',
    resumo: 'O "pai e mestre da juventude", que dedicou a vida à educação dos jovens pobres.',
    texto: `
      <p>Criado em uma família humilde do Piemonte italiano, João Bosco conheceu de perto a pobreza e a falta de oportunidades dos jovens de sua época. Já padre, começou a reunir meninos de rua para brincar, estudar e rezar, num projeto que ficou conhecido como Oratório.</p>
      <p>Fundou a Sociedade Salesiana, dedicada à educação e evangelização da juventude através de um método baseado na razão, na religião e na bondade amorosa — o chamado "sistema preventivo". Foi mentor espiritual de jovens santos, como Domingos Sávio, e deixou um legado educativo presente em escolas salesianas no mundo inteiro.</p>
    `
  },
  {
    id: 'frei-galvao',
    nome: 'Santo Antônio de Sant\'Ana Galvão (Frei Galvão)',
    wiki: 'Frei Galvão',
    categoria: ['grandes-santos'],
    festa: '10-25',
    resumo: 'O primeiro santo nascido em solo brasileiro, famoso por suas pílulas de papel com orações.',
    texto: `
      <p>Nascido em Guaratinguetá, no interior de São Paulo, Frei Galvão ingressou na Ordem Franciscana e viveu a maior parte de sua vida dedicado à oração, à construção e à direção espiritual em São Paulo. Fundou o Recolhimento de Nossa Senhora da Luz, hoje o Mosteiro da Luz.</p>
      <p>Ficou conhecido por escrever à mão pequenas orações em tiras de papel, entregues aos fiéis como as célebres "pílulas de Frei Galvão", ainda hoje distribuídas e associadas a curas e graças. Canonizado em 2007, tornou-se o primeiro santo nascido em terras brasileiras.</p>
    `
  },

  {
    id: 'teresinha',
    nome: 'Santa Teresinha do Menino Jesus',
    wiki: 'Teresa de Lisieux',
    categoria: ['santos-jovens', 'doutores', 'grandes-santos'],
    festa: '10-01',
    resumo: 'A jovem carmelita que ensinou o mundo a alcançar o céu através da sua "Pequena Via".',
    texto: `
      <p>Entrou para o Carmelo muito jovem e desenvolveu a "Pequena Via": fazer as coisas simples do dia a dia com extraordinário amor. Faleceu em 1897 aos 24 anos, deixando sua autobiografia "História de uma Alma" e sendo depois declarada Doutora da Igreja.</p>
      <p>Caçula de nove irmãos, perdeu a mãe aos quatro anos e foi criada pelas irmãs mais velhas, que uma a uma também entraram para a vida religiosa. Com insistência extraordinária para sua idade, chegou a pedir pessoalmente ao Papa Leão XIII e obteve permissão especial para entrar no Carmelo ainda aos quinze anos. Viveu uma vida oculta e simples dentro do convento, oferecendo cada pequeno gesto como oferta de amor a Deus, ensinando que não é preciso feitos grandiosos para alcançar a santidade. Morreu de tuberculose ainda jovem, prometendo "passar o céu fazendo o bem na terra".</p>
    `
  },
  {
    id: 'clara-assis',
    nome: 'Santa Clara de Assis',
    wiki: 'Clara de Assis',
    categoria: ['santos-jovens', 'grandes-santos'],
    festa: '08-11',
    resumo: 'A "plantinha de São Francisco" que fundou a ordem das Clarissas com radical amor à pobreza.',
    texto: `
      <p>Seguidora fiel de São Francisco, fugiu de casa para consagrar sua vida a Deus na absoluta pobreza, fundando a Ordem das Clarissas e protegendo seu convento com a imensa força espiritual do Santíssimo Sacramento.</p>
      <p>Nascida em família nobre de Assis, ouviu Francisco pregar ainda adolescente e decidiu, aos dezoito anos, fugir de casa numa noite para se juntar a ele, tendo os cabelos cortados diante do altar como sinal de consagração. Resistiu à fúria da família, que tentou arrastá-la de volta à força, e fundou o ramo feminino do movimento franciscano. Há um episódio famoso em que, com o convento cercado por soldados sarracenos, ela se ergueu à porta segurando a hóstia consagrada — e o exército, tomado de temor, recuou. Foi a primeira mulher da história a escrever uma regra religiosa para outras mulheres.</p>
    `
  },
  {
    id: 'carlo-acutis',
    nome: 'São Carlo Acutis',
    wiki: 'Carlo Acutis',
    categoria: ['santos-jovens', 'grandes-santos'],
    festa: '10-12',
    resumo: 'O jovem padroeiro da internet, apaixonado pela Eucaristia e pela tecnologia.',
    texto: `
      <h2>O Padroeiro da Internet e do Amor à Eucaristia</h2>
      <p>Desde cedo, Carlo demonstrou uma fé intensa, participando diariamente da missa. Era um garoto comum que adorava videogames e programação. Usou sua paixão pela tecnologia para criar um site catalogando milagres eucarísticos. Partiu aos 15 anos de leucemia, oferecendo seus sofrimentos à Igreja.</p>
      <p>Foi canonizado em 7 de setembro de 2025 pelo Papa Leão XIV, ao lado de São Pier Giorgio Frassati, tornando-se um dos primeiros santos nascidos na década de 1990. Sua festa, celebrada em 12 de outubro — data de sua morte —, coincide no Brasil com o dia de Nossa Senhora Aparecida, padroeira do país, uma coincidência que muitos devotos brasileiros consideram cheia de significado.</p>
    `
  },
  {
    id: 'chiara-luce',
    nome: 'Beata Chiara Luce Badano',
    wiki: 'Chiara Badano',
    categoria: ['beatos', 'santos-jovens'],
    festa: '10-29',
    resumo: 'Uma jovem radiante que transformou a dor de um câncer terminal em prova de amor a Deus.',
    texto: `
      <p>Chiara nasceu na Itália em 1971. Aos 16 anos, foi diagnosticada com um câncer ósseo agressivo. Em vez de se revoltar, acolheu a cruz com a frase: "Se é isso que Tu queres, Jesus, eu também quero". Faleceu aos 18 anos, deixando um testemunho de alegria inabalável.</p>
      <p>Antes da doença, era uma adolescente comum, apaixonada por tênis e dança, envolvida desde criança no Movimento dos Focolares. Uma dor no ombro, sentida numa partida de tênis, revelou o tumor. Durante o tratamento, recusou doses de morfina que a deixassem sonolenta, dizendo que queria viver conscientemente cada instante que lhe restava. Recebia amigos e outros jovens doentes com um sorriso constante, tornando-se conhecida por sua serenidade diante da dor. Foi beatificada em 2010, um dos rostos mais próximos de santidade para a juventude contemporânea.</p>
    `
  },
  {
    id: 'pier-giorgio',
    nome: 'São Pier Giorgio Frassati',
    wiki: 'Pier Giorgio Frassati',
    categoria: ['santos-jovens', 'grandes-santos'],
    festa: '07-04',
    resumo: 'Jovem montanhista que dedicou sua vida e recursos aos pobres e doentes de Turim.',
    texto: `
      <p>Nascido em uma família rica, Pier Giorgio destacou-se por sua enorme alegria, paixão pelo montanhismo e profundo engajamento social. Distribuía suas economias secretamente aos necessitados, até contrair poliomielite e falecer aos 24 anos.</p>
      <p>Foi canonizado em 7 de setembro de 2025 pelo Papa Leão XIV, na mesma cerimônia de São Carlo Acutis — os dois patronos da Jornada Mundial da Juventude de Lisboa 2023 elevados juntos aos altares, como modelos de santidade "da rua" para os jovens de hoje.</p>
    `
  },
  {
    id: 'domingos-savio',
    nome: 'São Domingos Sávio',
    wiki: 'Domingos Sávio',
    categoria: ['santos-jovens'],
    festa: '05-06',
    resumo: 'Aluno de Dom Bosco, um dos santos não-mártires mais jovens já canonizados.',
    texto: `
      <p>Filho de um humilde ferreiro do Piemonte italiano, Domingos foi levado ainda menino para estudar no Oratório de Dom Bosco, que logo reconheceu nele uma santidade fora do comum. Levava a sério cada gesto do dia a dia, buscando sempre alegrar os colegas e ajudar quem precisava.</p>
      <p>Fundou entre os colegas a "Companhia da Imaculada Conceição", incentivando outros jovens a viverem a fé com naturalidade e alegria. Morreu aos 14 anos, em 1857, e tornou-se um símbolo de que a santidade também é possível na infância e na adolescência.</p>
    `
  },
  {
    id: 'maria-goretti',
    nome: 'Santa Maria Goretti',
    wiki: 'Maria Goretti',
    categoria: ['santos-jovens'],
    festa: '07-06',
    resumo: 'Jovem camponesa italiana que perdoou, ainda em vida, quem atentou contra ela.',
    texto: `
      <p>Filha de camponeses muito pobres do interior da Itália, Maria cresceu ajudando a cuidar dos irmãos mais novos após a morte do pai. Aos 11 anos, resistiu bravamente a uma agressão de um vizinho, sendo golpeada várias vezes por se recusar a ceder.</p>
      <p>Antes de morrer, no hospital, perdoou explicitamente seu agressor e expressou o desejo de reencontrá-lo um dia no Céu. Anos depois, já arrependido, ele participou pessoalmente da cerimônia de canonização de Maria, em 1950. É a padroeira dos jovens e da pureza de vida.</p>
    `
  },
  {
    id: 'jose-sanchez-rio',
    nome: 'São José Sánchez del Río',
    wiki: 'José Luís Sánchez Del Río',
    categoria: ['santos-jovens'],
    festa: '02-10',
    resumo: 'O menino mexicano que preferiu morrer a negar sua fé, gritando "Viva Cristo Rei!".',
    texto: `
      <p>Durante a violenta perseguição religiosa vivida no México na década de 1920, o adolescente José pediu insistentemente para se alistar entre os cristeros, leigos que resistiam às leis que proibiam o culto católico. Capturado em combate aos 14 anos, foi torturado para que renegasse a fé e revelasse informações.</p>
      <p>Recusou-se terminantemente, respondendo aos carrascos apenas com orações e o grito "Viva Cristo Rei!". Foi morto a facadas e, por fim, a tiros, em fevereiro de 1928. Canonizado em 2016, é hoje padroeiro dos coroinhas e um símbolo da fidelidade juvenil à fé.</p>
    `
  },
  {
    id: 'kateri-tekakwitha',
    nome: 'Santa Kateri Tekakwitha',
    wiki: 'Kateri Tekakwitha',
    categoria: ['santos-jovens'],
    festa: '07-14',
    resumo: 'O "Lírio dos Mohawks", primeira indígena norte-americana canonizada.',
    texto: `
      <p>Filha de um chefe mohawk e de uma mãe algonquina cristã, Kateri sobreviveu ainda bebê a uma epidemia de varíola que a deixou com o rosto marcado e a visão fragilizada, além de matar seus pais. Cresceu entre parentes que se opunham fortemente à sua conversão ao cristianismo.</p>
      <p>Apesar da perseguição da própria comunidade, consagrou-se a Deus e dedicou-se a uma vida de intensa oração e penitência, sendo apelidada "Lírio dos Mohawks" por sua pureza. Testemunhas relataram que, ao morrer, as marcas de varíola em seu rosto desapareceram. Foi canonizada em 2012, tornando-se a primeira santa indígena da América do Norte.</p>
    `
  },
  {
    id: 'pastorinhos-fatima',
    nome: 'Francisco e Jacinta Marto',
    wiki: 'Jacinta Marto',
    categoria: ['santos-jovens'],
    festa: '02-20',
    resumo: 'Os pastorinhos de Fátima, testemunhas das aparições de Nossa Senhora em 1917.',
    texto: `
      <p>Irmãos pastores em Fátima, Portugal, Francisco e Jacinta, junto com a prima Lúcia, testemunharam em 1917 as aparições de Nossa Senhora na Cova da Iria, recebendo dela mensagens de oração, penitência e conversão que rapidamente se espalharam por Portugal e pelo mundo.</p>
      <p>Após as aparições, os dois irmãos ofereceram com generosidade seus pequenos sacrifícios diários por amor a Deus e aos pecadores, vivendo com intensa vida de oração. Morreram ainda crianças, vítimas da pandemia de gripe espanhola de 1918-1920, tornando-se, em 2017, os santos não-mártires mais jovens da história da Igreja.</p>
    `
  },
  {
    id: 'laura-vicuna',
    nome: 'Beata Laura Vicuña',
    wiki: 'Laura Vicuña',
    categoria: ['beatos', 'santos-jovens'],
    festa: '01-22',
    resumo: 'Jovem chilena que ofereceu a própria vida pela conversão de sua mãe.',
    texto: `
      <p>Nascida no Chile e criada na Argentina após a morte do pai, Laura viu de perto o sofrimento de sua mãe em um relacionamento abusivo. Educada por religiosas salesianas, tomou como modelo de vida o jovem Domingos Sávio, mesmo antes de sua canonização.</p>
      <p>Diante da impossibilidade de mudar a situação familiar por outros meios, ofereceu a Deus a própria vida em sacrifício pela conversão de sua mãe. Adoeceu gravemente e morreu aos 12 anos, tendo obtido, segundo relatos, a reconciliação de sua mãe com a fé pouco antes de partir. Foi beatificada em 1988.</p>
    `
  },

  {
    id: 'solanus-casey',
    nome: 'Beato Solanus Casey',
    wiki: 'Solanus Casey',
    categoria: ['beatos'],
    festa: '07-30',
    resumo: 'Frade capuchinho americano, conhecido por sua simplicidade e dom de cura.',
    texto: `
      <p>Filho de imigrantes irlandeses nos Estados Unidos, Solanus teve dificuldades nos estudos e, por isso, jamais foi autorizado a pregar ou ouvir confissões como padre comum. Tornou-se então "padre porteiro" de seu convento em Detroit, recebendo os visitantes que ali chegavam.</p>
      <p>Foi justamente nessa função aparentemente simples que floresceu sua santidade: milhares de pessoas o procuravam em busca de conselho, consolo e oração pelos doentes, muitos relatando curas inexplicáveis. Abriu também uma cozinha comunitária para alimentar os mais pobres durante a Grande Depressão. Foi beatificado em 2017.</p>
    `
  },
  {
    id: 'miguel-pro',
    nome: 'Beato Miguel Pro',
    wiki: 'Miguel Pro',
    categoria: ['beatos'],
    festa: '11-23',
    resumo: 'Padre jesuíta mexicano, executado sem julgamento durante a perseguição religiosa.',
    texto: `
      <p>Ordenado padre jesuíta em meio à violenta perseguição anticlerical no México, Miguel Pro exercia seu ministério clandestinamente, disfarçando-se das mais variadas formas para celebrar missas, batizados e confissões sem ser descoberto pelas autoridades — muitas vezes com bom humor apesar do perigo constante.</p>
      <p>Acusado injustamente de um atentado que não cometeu, foi condenado à morte sem julgamento formal. Diante do pelotão de fuzilamento, recusou a venda nos olhos, abriu os braços em forma de cruz e gritou "Viva Cristo Rei!" no instante de sua morte, em 1927. Foi beatificado em 1988.</p>
    `
  },

  {
    id: 'basilio-magno',
    nome: 'São Basílio Magno',
    wiki: 'Basílio de Cesareia',
    categoria: ['doutores'],
    festa: '01-02',
    resumo: 'Bispo grego que organizou a vida monástica oriental e defendeu a fé diante dos arianos.',
    texto: `<p>Um dos grandes Padres da Igreja do Oriente, Basílio organizou a vida monástica ao redor de comunidades dedicadas à oração e ao trabalho, além de fundar um enorme complexo de assistência aos pobres e doentes em Cesareia. Defendeu com firmeza a divindade de Cristo contra os arianos e é considerado Doutor da Igreja.</p>`
  },
  {
    id: 'isabel-ana-seton',
    nome: 'Santa Isabel Ana Seton',
    wiki: 'Elizabeth Ann Seton',
    categoria: ['grandes-santos'],
    festa: '01-04',
    resumo: 'Viúva americana que fundou as primeiras escolas paroquiais dos Estados Unidos.',
    texto: `<p>Nascida em uma família protestante de Nova York, converteu-se ao catolicismo após enviuvar jovem e com cinco filhos para criar. Fundou a primeira congregação de irmãs religiosas nascida nos Estados Unidos e organizou o sistema de escolas paroquiais católicas do país. Foi a primeira pessoa nascida nos Estados Unidos a ser canonizada.</p>`
  },
  {
    id: 'andre-bessette',
    nome: 'São André Bessette',
    wiki: 'André Bessette',
    categoria: ['grandes-santos'],
    festa: '01-06',
    resumo: 'Irmão leigo canadense, porteiro de convento conhecido por curas atribuídas à sua oração.',
    texto: `<p>De saúde frágil e pouca instrução, foi aceito como irmão leigo pela Congregação da Santa Cruz apenas para os serviços mais simples — passou décadas como porteiro de colégio. Sua fé simples e devoção a São José atraíam multidões em busca de cura, o que o levou a construir o Oratório de São José em Montreal, hoje um dos maiores santuários do mundo.</p>`
  },
  {
    id: 'raimundo-penafort',
    nome: 'São Raimundo de Peñafort',
    wiki: 'Raimundo de Penhafort',
    categoria: ['grandes-santos'],
    festa: '01-07',
    resumo: 'Frade dominicano espanhol que organizou o direito canônico da Igreja.',
    texto: `<p>Jurista de formação, entrou para os dominicanos já adulto e dedicou-se a organizar e sistematizar as leis da Igreja, produzindo uma coletânea de decretais que serviu de referência por séculos. Também se dedicou à conversão pacífica de muçulmanos e judeus na Espanha, incentivando o estudo de línguas para o diálogo.</p>`
  },
  {
    id: 'hilario-poitiers',
    nome: 'Santo Hilário de Poitiers',
    wiki: 'Hilário de Poitiers',
    categoria: ['doutores'],
    festa: '01-13',
    resumo: 'Bispo francês exilado por defender a divindade de Cristo contra o arianismo.',
    texto: `<p>Convertido do paganismo já adulto após estudar as Escrituras por conta própria, tornou-se bispo de Poitiers e um dos maiores defensores da fé em Cristo verdadeiro Deus, o que lhe custou anos de exílio imposto pelo imperador ariano Constâncio II. É considerado "Martelo dos Arianos" e Doutor da Igreja.</p>`
  },
  {
    id: 'antao-grande',
    nome: 'Santo Antão, o Grande',
    wiki: 'Antão, o Grande',
    categoria: ['grandes-santos'],
    festa: '01-17',
    resumo: 'O pai dos monges, que se retirou ao deserto egípcio em busca de Deus.',
    texto: `<p>Depois de ouvir na missa a passagem em que Jesus pede para vender tudo e segui-lo, Antão distribuiu toda a sua herança aos pobres e retirou-se para o deserto do Egito, vivendo décadas em solidão, oração e combate espiritual. Discípulos foram se juntando a ele, dando origem à vida monástica cristã. É invocado como protetor dos animais.</p>`
  },
  {
    id: 'ines-roma',
    nome: 'Santa Inês de Roma',
    wiki: 'Inês de Roma',
    categoria: ['santos-jovens'],
    festa: '01-21',
    resumo: 'Jovem mártir romana que preferiu a morte a trair sua consagração a Cristo.',
    texto: `<p>Ainda menina, consagrou sua virgindade a Cristo e recusou vários pretendentes de família nobre, o que a levou a ser denunciada como cristã durante as perseguições romanas. Enfrentou o martírio com serenidade impressionante para sua pouca idade, tornando-se, desde os primeiros séculos do cristianismo, um dos símbolos mais fortes de pureza e fidelidade.</p>`
  },
  {
    id: 'conversao-paulo',
    nome: 'Conversão de São Paulo Apóstolo',
    wiki: 'Paulo de Tarso',
    categoria: ['grandes-santos'],
    festa: '01-25',
    resumo: 'O perseguidor dos cristãos derrubado pela luz de Cristo no caminho de Damasco.',
    texto: `<p>Fariseu zeloso, Saulo de Tarso perseguia ferozmente os primeiros cristãos até ser derrubado por uma luz do céu no caminho de Damasco, ouvindo a voz de Cristo perguntar "por que me persegues?". Cego por três dias, foi batizado e tornou-se Paulo, o maior missionário da história do cristianismo, percorrendo o Império Romano e escrevendo boa parte do Novo Testamento.</p>`
  },
  {
    id: 'angela-merici',
    nome: 'Santa Ângela Merici',
    wiki: 'Ângela Merici',
    categoria: ['grandes-santos'],
    festa: '01-27',
    resumo: 'Fundadora da primeira ordem dedicada à educação de meninas.',
    texto: `<p>Órfã ainda jovem, Ângela dedicou-se a leigos consagrados dedicados à oração e ao ensino, fundando a Companhia de Santa Úrsula, primeira instituição voltada especificamente para a educação de meninas na Europa. Sua visão pioneira de que mulheres poderiam viver consagradas fora da clausura tradicional influenciou gerações de congregações educadoras.</p>`
  },

  {
    id: 'sao-bras',
    nome: 'São Brás',
    wiki: 'Brás de Sebaste' ,
    categoria: ['grandes-santos'],
    festa: '02-03',
    resumo: 'Bispo e médico mártir, invocado como protetor da garganta.',
    texto: `<p>Médico antes de se tornar bispo, Brás retirou-se para viver como eremita numa gruta, onde os animais selvagens o procuravam para serem curados. Preso durante as perseguições romanas, é lembrado por ter salvado, a caminho da prisão, uma criança que engasgava com uma espinha de peixe — por isso é invocado até hoje contra males de garganta.</p>`
  },
  {
    id: 'santa-agueda',
    nome: 'Santa Águeda',
    wiki: 'Ágata da Sicília',
    categoria: ['santos-jovens'],
    festa: '02-05',
    resumo: 'Jovem siciliana martirizada por recusar as investidas de um governador romano.',
    texto: `<p>De família nobre e consagrada a Deus desde jovem, Águeda foi perseguida por um governador romano que, rejeitado por ela, a denunciou como cristã durante a perseguição de Décio. Suportou torturas terríveis sem renegar a fé. É padroeira de enfermeiras e, por seu martírio, invocada contra doenças do peito.</p>`
  },
  {
    id: 'paulo-miki',
    nome: 'São Paulo Miki e Companheiros',
    wiki: 'Paulo Miki',
    categoria: ['grandes-santos'],
    festa: '02-06',
    resumo: 'Jesuíta japonês crucificado com 25 companheiros durante a perseguição aos cristãos no Japão.',
    texto: `<p>Jovem seminarista jesuíta japonês, Paulo Miki pregava com eloquência mesmo a caminho do próprio martírio: foi crucificado em Nagasaki ao lado de outros 25 cristãos — padres, religiosos e leigos, entre eles crianças — durante a violenta perseguição ao cristianismo no Japão de 1597. Do alto da cruz, ainda pregou perdão aos seus algozes.</p>`
  },
  {
    id: 'josefina-bakhita',
    nome: 'Santa Josefina Bakhita',
    wiki: 'Josefina Bakhita',
    categoria: ['grandes-santos'],
    festa: '02-08',
    resumo: 'Sequestrada e escravizada na infância no Sudão, tornou-se freira na Itália.',
    texto: `<p>Sequestrada ainda menina no Sudão e vendida como escrava, sofreu anos de maus-tratos até ser levada à Itália, onde finalmente conheceu a liberdade e a fé cristã. Tornou-se religiosa canossiana, vivendo o resto da vida com uma serenidade que impressionava a todos, apesar do sofrimento vivido. É padroeira do Sudão e símbolo da luta contra o tráfico de pessoas.</p>`
  },
  {
    id: 'cirilo-metodio',
    nome: 'São Cirilo e São Metódio',
    wiki: 'Cirilo e Metódio',
    categoria: ['grandes-santos'],
    festa: '02-14',
    resumo: 'Irmãos missionários que evangelizaram os povos eslavos e criaram seu alfabeto.',
    texto: `<p>Irmãos gregos enviados como missionários aos povos eslavos, criaram um alfabeto próprio para traduzir a Bíblia e a liturgia à língua do povo — origem do alfabeto cirílico usado até hoje. Enfrentaram forte resistência do clero que insistia no uso exclusivo do latim, mas seu trabalho lançou as bases da fé e da cultura escrita entre os eslavos. São copadroeiros da Europa.</p>`
  },
  {
    id: 'pedro-damiao',
    nome: 'São Pedro Damião',
    wiki: 'Pedro Damião',
    categoria: ['doutores'],
    festa: '02-21',
    resumo: 'Monge e cardeal italiano que trabalhou pela reforma da vida do clero.',
    texto: `<p>Órfão criado com dureza por um irmão mais velho, encontrou na vida monástica beneditina o rigor espiritual que buscava. Tornou-se conselheiro de vários papas, empenhando-se incansavelmente na reforma da disciplina e da moral do clero de sua época, mesmo quando isso significava enfrentar bispos e cardeais poderosos. Foi declarado Doutor da Igreja.</p>`
  },
  {
    id: 'policarpo',
    nome: 'São Policarpo',
    wiki: 'Policarpo de Esmirna',
    categoria: ['grandes-santos'],
    festa: '02-23',
    resumo: 'Discípulo do apóstolo João, bispo mártir condenado à fogueira por recusar negar a Cristo aos 86 anos.',
    texto: `<p>Ainda jovem, foi discípulo direto do apóstolo João, tornando-se elo vivo entre a geração apostólica e a Igreja seguinte como bispo de Esmirna. Já idoso, foi preso durante uma perseguição e, ao ser pressionado a amaldiçoar Cristo para salvar a vida, respondeu: "Há oitenta e seis anos o sirvo, e ele nunca me fez mal algum — como posso blasfemar contra meu Rei e Salvador?" Foi condenado à fogueira.</p>`
  },

  {
    id: 'cassimiro',
    nome: 'São Casimiro',
    wiki: 'Casimiro da Polônia',
    categoria: ['santos-jovens'],
    festa: '03-04',
    resumo: 'Príncipe polonês que recusou o trono e a guerra em nome da fé.',
    texto: `<p>Filho do rei da Polônia, recusou-se a liderar uma invasão militar que considerava injusta, preferindo a oração à ambição política. Viveu com simplicidade apesar do berço real, dedicando-se aos pobres e à devoção mariana, e morreu ainda jovem, de tuberculose. É padroeiro da Polônia e da Lituânia.</p>`
  },
  {
    id: 'perpetua-felicidade',
    nome: 'Santas Perpétua e Felicidade',
    wiki: 'Perpétua e Felicidade',
    categoria: ['grandes-santos'],
    festa: '03-07',
    resumo: 'Jovem nobre e sua escrava, martirizadas juntas na arena de Cartago.',
    texto: `<p>Perpétua, jovem mãe de família nobre, e Felicidade, sua escrava grávida, foram presas juntas em Cartago por serem cristãs e enfrentaram a arena lado a lado, recusando renegar a fé mesmo diante das súplicas do próprio pai de Perpétua. O relato de seu martírio, em parte escrito pela própria Perpétua na prisão, é um dos textos cristãos mais antigos que chegaram até hoje.</p>`
  },
  {
    id: 'joao-de-deus',
    nome: 'São João de Deus',
    wiki: 'João de Deus',
    categoria: ['grandes-santos'],
    festa: '03-08',
    resumo: 'Ex-soldado português que dedicou a vida ao cuidado dos doentes pobres.',
    texto: `<p>Depois de anos como soldado e uma vida errante, uma pregação de João de Ávila o levou a uma conversão radical. Passou a recolher e cuidar pessoalmente dos doentes mais pobres e abandonados das ruas, fundando hospitais que deram origem à Ordem Hospitaleira de São João de Deus, hoje presente em dezenas de países. É padroeiro dos hospitais e enfermeiros.</p>`
  },
  {
    id: 'francisca-romana',
    nome: 'Santa Francisca Romana',
    wiki: 'Francisca Romana',
    categoria: ['grandes-santos'],
    festa: '03-09',
    resumo: 'Nobre romana que conciliou a vida de esposa e mãe com intensa caridade e mística.',
    texto: `<p>Casada ainda adolescente contra sua vontade, tornou-se com o tempo uma esposa e mãe dedicada, sem abandonar a vida espiritual intensa: relata-se que via seu anjo da guarda constantemente. Fundou uma comunidade de mulheres leigas dedicadas à oração e à assistência aos pobres de Roma, mostrando que a santidade cabe também na vida familiar comum.</p>`
  },
  {
    id: 'sao-patricio',
    nome: 'São Patrício',
    wiki: 'Patrício da Irlanda',
    categoria: ['grandes-santos'],
    festa: '03-17',
    resumo: 'Escravizado ainda jovem na Irlanda, voltou como missionário e a converteu ao cristianismo.',
    texto: `<p>Sequestrado por piratas irlandeses aos dezesseis anos e vendido como escravo pastor de ovelhas, Patrício viveu anos de solidão que aprofundaram sua fé. Conseguiu fugir, mas anos depois sentiu o chamado de retornar como missionário à própria terra de seu cativeiro, evangelizando praticamente toda a Irlanda. É padroeiro do país e sua festa é celebrada por irlandeses no mundo inteiro.</p>`
  },
  {
    id: 'cirilo-jerusalem',
    nome: 'São Cirilo de Jerusalém',
    wiki: 'Cirilo de Jerusalém',
    categoria: ['doutores'],
    festa: '03-18',
    resumo: 'Bispo de Jerusalém, exilado três vezes por defender a fé ortodoxa contra os arianos.',
    texto: `<p>Bispo da cidade santa de Jerusalém, Cirilo dedicou-se sobretudo à instrução dos catecúmenos, deixando catequeses que são hoje fonte preciosa sobre a fé e a liturgia dos primeiros séculos. Sua fidelidade à doutrina ortodoxa lhe custou três exílios impostos por facções arianas, mas ele sempre retornou à sua sé. É Doutor da Igreja.</p>`
  },
  {
    id: 'turibio-mogrovejo',
    nome: 'São Turíbio de Mogrovejo',
    wiki: 'Turíbio de Mogrovejo',
    categoria: ['grandes-santos'],
    festa: '03-23',
    resumo: 'Bispo espanhol que percorreu a pé o Peru colonial evangelizando e defendendo os indígenas.',
    texto: `<p>Jurista leigo enviado inesperadamente como arcebispo de Lima, Turíbio percorreu a cavalo e a pé, por décadas, um território imenso do Peru colonial, aprendendo línguas indígenas e denunciando os abusos dos colonizadores contra a população nativa. Crismou, segundo a tradição, futuros santos como Rosa de Lima e Martín de Porres.</p>`
  },

  {
    id: 'francisco-paula',
    nome: 'São Francisco de Paula',
    wiki: 'Francisco de Paula',
    categoria: ['grandes-santos'],
    festa: '04-02',
    resumo: 'Eremita italiano fundador dos Mínimos, famoso por atravessar o mar sobre a própria capa.',
    texto: `<p>Viveu ainda menino como eremita numa gruta, dando início a uma vida de austeridade radical que atraiu discípulos e deu origem à Ordem dos Mínimos. A tradição popular conta que, recusado por um barqueiro, atravessou o Estreito de Messina sobre sua própria capa estendida na água. Tornou-se conselheiro espiritual de reis franceses.</p>`
  },
  {
    id: 'isidoro-sevilha',
    nome: 'Santo Isidoro de Sevilha',
    wiki: 'Isidoro de Sevilha',
    categoria: ['doutores'],
    festa: '04-04',
    resumo: 'Bispo espanhol que compilou todo o saber de seu tempo em uma enciclopédia.',
    texto: `<p>Um dos últimos grandes eruditos do mundo antigo, Isidoro escreveu as "Etimologias", uma vasta enciclopédia que reuniu e preservou o conhecimento greco-romano durante a Idade Média, quando tantas obras antigas se perdiam. Como bispo de Sevilha, também se dedicou à organização da liturgia hispânica. É considerado, por sua obra, patrono da internet.</p>`
  },
  {
    id: 'vicente-ferrer',
    nome: 'São Vicente Ferrer',
    wiki: 'Vicente Ferrer',
    categoria: ['grandes-santos'],
    festa: '04-05',
    resumo: 'Frade dominicano espanhol, pregador itinerante que percorreu a Europa chamando à conversão.',
    texto: `<p>Dominicano de eloquência extraordinária, Vicente Ferrer passou os últimos vinte anos de vida percorrendo a pé Espanha, França, Itália e Suíça, pregando ao ar livre para multidões sobre a conversão e o juízo final. Relata-se que, apesar de pregar apenas em valenciano, era compreendido por ouvintes de línguas diferentes.</p>`
  },
  {
    id: 'joao-batista-lasalle',
    nome: 'São João Batista de La Salle',
    wiki: 'João Batista de La Salle',
    categoria: ['grandes-santos'],
    festa: '04-07',
    resumo: 'Padre francês que fundou escolas gratuitas para meninos pobres.',
    texto: `<p>Sacerdote de família nobre, renunciou a benefícios eclesiásticos e à própria fortuna para se dedicar inteiramente à educação de meninos pobres, criando um método de ensino em turmas (em vez de aulas individuais) que se tornaria padrão nas escolas. Fundou os Irmãos das Escolas Cristãs. É considerado patrono dos professores.</p>`
  },
  {
    id: 'estanislau',
    nome: 'Santo Estanislau',
    wiki: 'Estanislau de Szczepanów',
    categoria: ['grandes-santos'],
    festa: '04-11',
    resumo: 'Bispo polonês martirizado pelo próprio rei por denunciar suas injustiças.',
    texto: `<p>Bispo de Cracóvia conhecido por sua coragem em denunciar publicamente as injustiças cometidas pelo rei Boleslau II, chegando a excomungá-lo. Em represália, foi morto pelo próprio rei enquanto celebrava a missa. Tornou-se símbolo da liberdade da Igreja diante do poder político e é padroeiro da Polônia.</p>`
  },
  {
    id: 'anselmo',
    nome: 'Santo Anselmo',
    wiki: 'Anselmo de Cantuária',
    categoria: ['doutores'],
    festa: '04-21',
    resumo: 'Monge beneditino italiano, considerado o pai da filosofia escolástica.',
    texto: `<p>Monge beneditino que se tornou arcebispo de Cantuária, Anselmo é lembrado como pioneiro do método escolástico, buscando compreender racionalmente as verdades da fé — resumiu sua busca no lema "fé em busca de entendimento". Enfrentou dois exílios por defender a independência da Igreja diante dos reis ingleses.</p>`
  },
  {
    id: 'fidelis-sigmaringen',
    nome: 'São Fidélis de Sigmaringen',
    wiki: 'Fidélis de Sigmaringen',
    categoria: ['grandes-santos'],
    festa: '04-24',
    resumo: 'Advogado alemão que se tornou frade capuchinho e missionário mártir.',
    texto: `<p>Advogado brilhante e bem-sucedido, Fidélis abandonou a carreira ao perceber a corrupção que via nos tribunais, tornando-se frade capuchinho dedicado aos pobres. Enviado como missionário para reconciliar protestantes calvinistas com a Igreja na Suíça, foi emboscado e morto por um grupo hostil à sua pregação.</p>`
  },
  {
    id: 'marcos-evangelista',
    nome: 'São Marcos Evangelista',
    wiki: 'Marcos, o Evangelista',
    categoria: ['grandes-santos'],
    festa: '04-25',
    resumo: 'Autor do segundo Evangelho, discípulo de Pedro e fundador da Igreja de Alexandria.',
    texto: `<p>Companheiro de Paulo, Barnabé e, sobretudo, intérprete de Pedro em Roma, Marcos registrou por escrito as pregações do apóstolo, dando origem ao Evangelho mais antigo do Novo Testamento. Tradição forte o identifica como fundador da Igreja de Alexandria, no Egito, onde teria sido martirizado. É representado por um leão alado e é padroeiro de Veneza.</p>`
  },

  {
    id: 'jose-operario',
    nome: 'São José Operário',
    wiki: 'José de Nazaré',
    categoria: ['sagrada-familia'],
    festa: '05-01',
    resumo: 'A mesma figura de São José, celebrada nesta data como padroeiro dos trabalhadores.',
    texto: `<p>Instituída pelo Papa Pio XII em 1955, esta segunda festa de São José no calendário — no Dia do Trabalhador — celebra especificamente sua dedicação ao trabalho manual como carpinteiro em Nazaré, apresentando-o como modelo e protetor de todos os operários e trabalhadores do mundo.</p>`
  },
  {
    id: 'atanasio',
    nome: 'Santo Atanásio',
    wiki: 'Atanásio de Alexandria',
    categoria: ['doutores'],
    festa: '05-02',
    resumo: 'Bispo de Alexandria, incansável defensor da divindade de Cristo contra o arianismo.',
    texto: `<p>Ainda jovem diácono, participou do Concílio de Niceia defendendo que Cristo é verdadeiramente Deus, contra a heresia ariana que negava isso. Como bispo de Alexandria, foi exilado cinco vezes por diferentes imperadores por sua firmeza doutrinal, chegando a passar anos escondido no deserto entre monges. É um dos maiores Doutores da Igreja oriental.</p>`
  },
  {
    id: 'filipe-tiago',
    nome: 'São Filipe e São Tiago Apóstolos',
    wiki: 'Filipe, o Apóstolo',
    categoria: ['grandes-santos'],
    festa: '05-03',
    resumo: 'Dois dos doze apóstolos de Jesus, celebrados juntos desde a Antiguidade.',
    texto: `<p>Filipe foi quem apresentou Natanael a Jesus e, na Última Ceia, pediu a Cristo: "Mostra-nos o Pai, e isso nos basta" — recebendo a resposta de que quem vê Jesus vê o Pai. Tiago, chamado "o Menor", liderou a Igreja de Jerusalém e é tradicionalmente identificado como autor da Carta de Tiago. Ambos deram a vida pregando o Evangelho após o Pentecostes.</p>`
  },
  {
    id: 'matias-apostolo',
    nome: 'Santo Matias Apóstolo',
    wiki: 'Matias, o Apóstolo',
    categoria: ['grandes-santos'],
    festa: '05-14',
    resumo: 'Escolhido por sorteio para substituir Judas Iscariotes entre os doze apóstolos.',
    texto: `<p>Segundo os Atos dos Apóstolos, depois da traição e morte de Judas Iscariotes, a comunidade cristã escolheu por sorteio, entre discípulos que haviam acompanhado Jesus desde o início, quem completaria novamente o número de doze apóstolos — e a sorte recaiu sobre Matias. A tradição situa sua pregação e martírio na região da atual Geórgia.</p>`
  },
  {
    id: 'isidro-lavrador',
    nome: 'Santo Isidro Lavrador',
    wiki: 'Isidro Lavrador',
    categoria: ['grandes-santos'],
    festa: '05-15',
    resumo: 'Camponês espanhol conhecido por sua vida de oração constante enquanto trabalhava a terra.',
    texto: `<p>Trabalhador rural humilde em Madri, Isidro era conhecido por rezar continuamente enquanto lavrava a terra, e relatos populares contam que anjos o ajudavam no arado enquanto ele orava. Casado com Santa Maria da Cabeça, viveu uma vida simples de trabalho, oração e caridade com os mais pobres. É padroeiro dos agricultores.</p>`
  },
  {
    id: 'bernardino-sena',
    nome: 'São Bernardino de Sena',
    wiki: 'Bernardino de Sena',
    categoria: ['grandes-santos'],
    festa: '05-20',
    resumo: 'Frade franciscano italiano famoso por sua pregação e devoção ao nome de Jesus.',
    texto: `<p>Depois de cuidar de doentes durante uma epidemia de peste, contraiu a própria doença e, ao se recuperar, decidiu entrar para os franciscanos. Tornou-se um dos maiores pregadores populares de seu tempo, difundindo a devoção às iniciais "IHS" (nome de Jesus em grego) como símbolo de reconciliação entre famílias e cidades rivais.</p>`
  },
  {
    id: 'beda-veneravel',
    nome: 'São Beda, o Venerável',
    wiki: 'Beda, o Venerável',
    categoria: ['doutores'],
    festa: '05-25',
    resumo: 'Monge inglês que escreveu a primeira grande história da Igreja na Inglaterra.',
    texto: `<p>Entregue ainda menino a um mosteiro na Nortúmbria, Beda praticamente nunca saiu dali, dedicando a vida inteira ao estudo, ao ensino e à escrita. Sua "História Eclesiástica do Povo Inglês" é a principal fonte sobre os primeiros séculos do cristianismo na Inglaterra. Foi também um dos primeiros a popularizar a contagem de anos a partir do nascimento de Cristo.</p>`
  },
  {
    id: 'filipe-neri',
    nome: 'São Filipe Néri',
    wiki: 'Filipe Néri',
    categoria: ['grandes-santos'],
    festa: '05-26',
    resumo: 'O "santo da alegria", que evangelizava Roma com bom humor e brincadeiras.',
    texto: `<p>Conhecido por seu jeito bem-humorado e brincalhão, Filipe Néri evangelizava os jovens de Roma reunindo-os para orações, música e passeios, convencido de que a alegria era caminho para a santidade, não obstáculo. Fundou o Oratório, congregação de padres seculares dedicados à formação espiritual através de encontros informais. É padroeiro de Roma e do humor.</p>`
  },

  {
    id: 'justino-martir',
    nome: 'São Justino Mártir',
    wiki: 'Justino, o Mártir',
    categoria: ['grandes-santos'],
    festa: '06-01',
    resumo: 'Filósofo pagão convertido, primeiro grande apologista cristão diante da cultura grega.',
    texto: `<p>Filósofo grego que peregrinou por diversas escolas de pensamento em busca da verdade, encontrou-a finalmente no cristianismo através do encontro com um ancião cristão. Continuou vestindo o manto de filósofo, agora para defender e explicar a fé cristã à cultura greco-romana em suas "Apologias". Foi decapitado em Roma por se recusar a sacrificar aos deuses pagãos.</p>`
  },
  {
    id: 'carlos-lwanga',
    nome: 'São Carlos Lwanga e Companheiros',
    wiki: 'Carlos Lwanga',
    categoria: ['santos-jovens'],
    festa: '06-03',
    resumo: 'Jovens mártires ugandenses, queimados vivos por se recusarem a abandonar a fé.',
    texto: `<p>Pajens da corte do rei de Buganda, Carlos Lwanga e um grupo de outros jovens cristãos foram condenados à morte por recusarem tanto abandonar sua fé quanto ceder às investidas do próprio rei. Muitos foram queimados vivos ainda adolescentes, enfrentando o martírio com uma coragem que impressionou toda a região e impulsionou o crescimento do cristianismo na África.</p>`
  },
  {
    id: 'bonifacio',
    nome: 'Santo Bonifácio',
    wiki: 'Bonifácio de Mogúncia',
    categoria: ['grandes-santos'],
    festa: '06-05',
    resumo: 'Monge inglês, "Apóstolo da Alemanha", martirizado já idoso evangelizando povos germânicos.',
    texto: `<p>Monge beneditino inglês que dedicou décadas a evangelizar os povos germânicos, organizando dioceses e mosteiros por toda a região. Ficou famoso por derrubar pessoalmente um carvalho sagrado dos pagãos em Geismar sem que nenhum raio divino o impedisse, provocando muitas conversões. Foi morto já idoso por um grupo hostil enquanto aguardava um grupo de catecúmenos para o crisma.</p>`
  },
  {
    id: 'barnabe-apostolo',
    nome: 'São Barnabé Apóstolo',
    wiki: 'Barnabé',
    categoria: ['grandes-santos'],
    festa: '06-11',
    resumo: 'Companheiro de Paulo nas primeiras viagens missionárias, chamado apóstolo pela tradição.',
    texto: `<p>Levita de Chipre que vendeu suas terras para colocar tudo aos pés dos apóstolos, Barnabé foi quem apresentou o recém-convertido Paulo à comunidade cristã de Jerusalém, ainda desconfiada dele. Tornou-se seu companheiro nas primeiras grandes viagens missionárias, sendo chamado de "apóstolo" mesmo sem ter feito parte do grupo original dos doze.</p>`
  },
  {
    id: 'luis-gonzaga',
    nome: 'São Luís Gonzaga',
    wiki: 'Luís Gonzaga',
    categoria: ['santos-jovens'],
    festa: '06-21',
    resumo: 'Jovem nobre italiano que renunciou ao título de marquês para servir os doentes de peste.',
    texto: `<p>Herdeiro de um marquesado italiano, Luís renunciou à sucessão e entrou para os jesuítas ainda adolescente, contra a vontade do pai. Durante uma epidemia em Roma, dedicou-se a carregar e cuidar pessoalmente de doentes moribundos recolhidos das ruas, contraindo a doença que o matou aos 23 anos. É padroeiro da juventude.</p>`
  },
  {
    id: 'tomas-more',
    nome: 'São Tomás More',
    wiki: 'Tomás Morus',
    categoria: ['grandes-santos'],
    festa: '06-22',
    resumo: 'Chanceler da Inglaterra, decapitado por Henrique VIII por não aceitar o rei como chefe da Igreja.',
    texto: `<p>Advogado, escritor e chanceler do rei Henrique VIII, Tomás More foi um dos homens mais respeitados de seu tempo. Renunciou ao cargo e depois foi preso por se recusar a jurar lealdade ao rei como novo chefe da Igreja na Inglaterra, negando validade ao divórcio real. Subiu ao cadafalso dizendo morrer "bom servo do rei, mas primeiro de Deus".</p>`
  },
  {
    id: 'nascimento-joao-batista',
    nome: 'Nascimento de São João Batista',
    wiki: 'João Batista',
    categoria: ['grandes-santos'],
    festa: '06-24',
    resumo: 'O precursor de Cristo, que "saltou de alegria" no ventre de sua mãe diante de Maria.',
    texto: `<p>Filho de Isabel e Zacarias, concebido já na velhice de seus pais como sinal do poder de Deus, João é o único santo, além de Jesus e Maria, cujo nascimento a Igreja celebra com festa própria — por ter sido santificado ainda no ventre materno, quando "saltou de alegria" ao ouvir a saudação de Maria grávida. Tornou-se o profeta que preparou o caminho do Messias.</p>`
  },
  {
    id: 'ireneu-lyon',
    nome: 'Santo Ireneu de Lyon',
    wiki: 'Ireneu de Lyon',
    categoria: ['doutores'],
    festa: '06-28',
    resumo: 'Bispo grego radicado na Gália, grande combatente das heresias gnósticas.',
    texto: `<p>Discípulo de Policarpo, que por sua vez fora discípulo do apóstolo João, Ireneu tornou-se bispo de Lyon, na Gália, e dedicou sua obra "Contra as Heresias" a refutar sistematicamente o gnosticismo, defendendo a unidade da fé transmitida pelos apóstolos. Trabalhou também pela paz entre Roma e as Igrejas do Oriente. Foi declarado Doutor da Igreja em 2022, com o título de "Doutor da Unidade".</p>`
  },
  {
    id: 'pedro-paulo-apostolos',
    nome: 'São Pedro e São Paulo Apóstolos',
    wiki: 'Pedro (apóstolo)',
    categoria: ['grandes-santos'],
    festa: '06-29',
    resumo: 'As duas maiores colunas da Igreja primitiva, celebradas juntos desde os primeiros séculos.',
    texto: `<p>Pedro, o pescador que Jesus chamou de "rocha" sobre a qual construiria sua Igreja, e Paulo, o perseguidor convertido em maior missionário, são celebrados na mesma data por serem, juntos, os dois maiores pilares da Igreja primitiva — ambos martirizados em Roma sob o imperador Nero, Pedro crucificado de cabeça para baixo por se considerar indigno de morrer como Cristo.</p>`
  },

  {
    id: 'junipero-serra',
    nome: 'São Junípero Serra',
    wiki: 'Junípero Serra',
    categoria: ['grandes-santos'],
    festa: '07-01',
    resumo: 'Frade franciscano espanhol, fundador das missões que deram origem a cidades da Califórnia.',
    texto: `<p>Professor de filosofia na Espanha, Junípero Serra deixou a vida acadêmica para se tornar missionário nas Américas, já com quase quarenta anos. Apesar de uma perna ferida que o acompanhou o resto da vida, caminhou milhares de quilômetros fundando missões na Califórnia que deram origem a cidades como San Diego e San Francisco.</p>`
  },
  {
    id: 'tome-apostolo',
    nome: 'São Tomé Apóstolo',
    wiki: 'Tomé (apóstolo)',
    categoria: ['grandes-santos'],
    festa: '07-03',
    resumo: 'O apóstolo que duvidou da ressurreição até tocar as chagas de Cristo.',
    texto: `<p>Ficou conhecido como "o incrédulo" por se recusar a acreditar no relato dos outros apóstolos sobre a ressurreição sem ver e tocar as chagas de Jesus com as próprias mãos — pedido que Cristo atendeu, levando Tomé à célebre confissão "Meu Senhor e meu Deus!". A tradição situa sua missão evangelizadora na Índia, onde teria fundado comunidades cristãs ainda existentes hoje.</p>`
  },
  {
    id: 'henrique-imperador',
    nome: 'Santo Henrique',
    wiki: 'Henrique II, Sacro Imperador Romano-Germânico',
    categoria: ['grandes-santos'],
    festa: '07-13',
    resumo: 'Imperador germânico que governou colocando a fé e a Igreja acima do poder pessoal.',
    texto: `<p>Imperador do Sacro Império Romano-Germânico, Henrique usou seu poder para fundar dioceses, mosteiros e igrejas, e é lembrado por ter vivido, junto com a esposa Santa Cunegunda, um casamento dedicado inteiramente a Deus. Empenhou-se em reformar a disciplina eclesiástica de seu tempo, sendo um raro exemplo de governante canonizado pela santidade de seu próprio governo.</p>`
  },
  {
    id: 'lourenco-brindes',
    nome: 'São Lourenço de Brindes',
    wiki: 'Lourenço de Brindes',
    categoria: ['doutores'],
    festa: '07-21',
    resumo: 'Frade capuchinho poliglota, pregador e diplomata a serviço da paz na Europa.',
    texto: `<p>Dotado de facilidade extraordinária para línguas — falava fluentemente cerca de dez idiomas —, Lourenço de Brindes pregava em cada região na própria língua do povo. Serviu como diplomata papal em várias cortes europeias, ajudando a organizar a resistência cristã contra invasões otomanas. Foi declarado Doutor da Igreja em 1959.</p>`
  },
  {
    id: 'maria-madalena',
    nome: 'Santa Maria Madalena',
    wiki: 'Maria Madalena',
    categoria: ['grandes-santos'],
    festa: '07-22',
    resumo: 'A primeira testemunha da ressurreição, chamada "apóstola dos apóstolos".',
    texto: `<p>Liberta por Jesus de um sofrimento profundo, Maria Madalena tornou-se uma de suas seguidoras mais fiéis, permanecendo ao pé da cruz quando quase todos os apóstolos haviam fugido. Foi a primeira pessoa a encontrar Jesus ressuscitado, sendo enviada por ele mesmo para anunciar a notícia aos apóstolos — por isso é chamada, desde os primeiros séculos, "apóstola dos apóstolos".</p>`
  },
  {
    id: 'brigida-suecia',
    nome: 'Santa Brígida da Suécia',
    wiki: 'Brígida da Suécia',
    categoria: ['grandes-santos'],
    festa: '07-23',
    resumo: 'Nobre e mística sueca, mãe de família que depois de viúva fundou uma nova ordem religiosa.',
    texto: `<p>Casada e mãe de oito filhos, entre eles Santa Catarina da Suécia, Brígida viveu décadas de intensa vida familiar antes de, já viúva, dedicar-se inteiramente à vida mística e fundar a Ordem do Santíssimo Salvador. Relatou numerosas revelações e visões místicas sobre a paixão de Cristo, registradas em seus escritos. É copadroeira da Europa.</p>`
  },
  {
    id: 'joaquim-ana',
    nome: 'São Joaquim e Sant\'Ana',
    wiki: 'Joaquim (pai de Maria)',
    categoria: ['sagrada-familia'],
    festa: '07-26',
    resumo: 'Os pais da Virgem Maria, avós de Jesus, segundo a tradição cristã.',
    texto: `<p>Não mencionados diretamente na Bíblia, Joaquim e Ana são conhecidos pela tradição cristã antiga como os pais de Maria, que teriam esperado longos anos por um filho antes de receberem, já idosos, o anúncio de sua chegada. São venerados como avós de Jesus e padroeiros dos avós e das famílias.</p>`
  },
  {
    id: 'marta-maria-lazaro',
    nome: 'Santas Marta, Maria e São Lázaro',
    wiki: 'Marta de Betânia',
    categoria: ['grandes-santos'],
    festa: '07-29',
    resumo: 'Os três irmãos de Betânia, amigos íntimos de Jesus, que ele ressuscitou dos mortos.',
    texto: `<p>Marta, Maria e Lázaro, de Betânia, formavam uma das famílias mais próximas de Jesus, que hospedava-se em sua casa. Marta é lembrada por seu zelo prático no serviço, Maria por sentar-se aos pés de Jesus para ouvi-lo, e Lázaro pelo maior dos milagres: foi ressuscitado por Jesus quatro dias depois de morto, diante de uma multidão.</p>`
  },

  {
    id: 'joao-maria-vianney',
    nome: 'São João Maria Vianney',
    wiki: 'João Maria Vianney',
    categoria: ['grandes-santos'],
    festa: '08-04',
    resumo: 'O "Cura d\'Ars", padre humilde que passava até 16 horas por dia no confessionário.',
    texto: `<p>Considerado fraco aluno no seminário, quase não foi ordenado padre, mas tornou-se um dos maiores confessores da história da Igreja. Enviado para a paróquia pobre e sem fé de Ars, na França, transformou-a por completo, atraindo mais de cem mil peregrinos por ano que vinham de toda a Europa só para se confessar com ele. É padroeiro dos padres.</p>`
  },
  {
    id: 'domingos-gusmao',
    nome: 'São Domingos de Gusmão',
    wiki: 'Domingos de Gusmão',
    categoria: ['grandes-santos'],
    festa: '08-08',
    resumo: 'Fundador da Ordem dos Pregadores (dominicanos), dedicada ao estudo e à pregação.',
    texto: `<p>Cônego espanhol que, ao encontrar-se com a heresia cátara no sul da França, percebeu que ela só seria combatida com pregação bem fundamentada e vida de pobreza radical — não com a força. Fundou a Ordem dos Pregadores, os dominicanos, unindo profundo estudo teológico à vida mendicante. É tradicionalmente associado também à difusão do Santo Rosário.</p>`
  },
  {
    id: 'maximiliano-kolbe',
    nome: 'São Maximiliano Kolbe',
    wiki: 'Maximiliano Kolbe',
    categoria: ['grandes-santos'],
    festa: '08-14',
    resumo: 'Frade franciscano polonês que se ofereceu para morrer no lugar de um pai de família em Auschwitz.',
    texto: `<p>Frade franciscano e jornalista, foi preso pelos nazistas e enviado ao campo de concentração de Auschwitz. Quando um prisioneiro foi sorteado para morrer de fome como punição por uma fuga, Kolbe se ofereceu para morrer em seu lugar, dizendo ser padre e não ter família. Sobreviveu semanas no bunker da fome e foi finalmente morto por injeção letal. É padroeiro dos jornalistas e das famílias em dificuldade.</p>`
  },
  {
    id: 'bernardo-claraval',
    nome: 'São Bernardo de Claraval',
    wiki: 'Bernardo de Claraval',
    categoria: ['doutores'],
    festa: '08-20',
    resumo: 'Monge cisterciense, "Doutor Mielado", conselheiro de papas e grande devoto de Maria.',
    texto: `<p>Entrou para o mosteiro de Cister levando consigo cerca de trinta parentes e amigos, tamanha era sua capacidade de persuasão. Fundou a abadia de Claraval, de onde se espalhariam dezenas de novos mosteiros cistercienses pela Europa. Foi conselheiro de papas e reis, e sua devoção terna à Virgem Maria lhe rendeu o apelido de "Doutor Mielado", por suas pregações tão doces quanto o mel.</p>`
  },
  {
    id: 'pio-x',
    nome: 'São Pio X',
    wiki: 'Papa Pio X',
    categoria: ['grandes-santos'],
    festa: '08-21',
    resumo: 'Papa de origem camponesa, conhecido por antecipar a idade da Primeira Comunhão das crianças.',
    texto: `<p>Nascido em família humilde de camponeses italianos, Giuseppe Sarto tornou-se papa sem nunca perder sua simplicidade de origem. É lembrado sobretudo por reduzir a idade mínima para a Primeira Comunhão, entendendo que as crianças não deveriam esperar tanto para receber a Eucaristia, e por reformar a música sacra e o catecismo da Igreja.</p>`
  },
  {
    id: 'rosa-lima',
    nome: 'Santa Rosa de Lima',
    wiki: 'Rosa de Lima',
    categoria: ['santos-jovens'],
    festa: '08-23',
    resumo: 'Primeira santa das Américas, mística peruana de vida austera dedicada aos doentes.',
    texto: `<p>De extraordinária beleza, que ela via como obstáculo à vida espiritual que desejava, Rosa viveu uma existência de intensa penitência e oração em Lima, dedicando-se ao cuidado de crianças, idosos e doentes indígenas em um pequeno quarto que construiu no jardim de casa. Foi a primeira pessoa nascida nas Américas a ser canonizada, em 1671.</p>`
  },
  {
    id: 'bartolomeu-apostolo',
    nome: 'São Bartolomeu Apóstolo',
    wiki: 'Bartolomeu (apóstolo)',
    categoria: ['grandes-santos'],
    festa: '08-24',
    resumo: 'Um dos doze apóstolos, tradicionalmente identificado com Natanael, esfolado vivo pela fé.',
    texto: `<p>Muitos estudiosos identificam Bartolomeu com Natanael, aquele que Jesus descreveu como "um israelita sem malícia" ao ser apresentado por Filipe. A tradição situa sua pregação missionária em terras distantes como a Armênia e a Índia, onde teria sido martirizado sendo esfolado vivo — martírio pelo qual é frequentemente representado nas artes, segurando a própria pele.</p>`
  },
  {
    id: 'luis-ix-franca',
    nome: 'São Luís IX da França',
    wiki: 'Luís IX de França',
    categoria: ['grandes-santos'],
    festa: '08-25',
    resumo: 'Rei da França que governou com profunda justiça e devoção cristã.',
    texto: `<p>Coroado rei ainda menino, Luís IX governou a França por décadas unindo firmeza política a uma fé profunda, ouvindo pessoalmente as queixas dos súditos mais simples debaixo de um carvalho e reformando as leis do reino em nome da justiça. Participou de cruzadas e é lembrado como modelo raro de governante que exerceu o poder a serviço do bem comum.</p>`
  },

  {
    id: 'pedro-claver',
    nome: 'São Pedro Cláver',
    wiki: 'Pedro Cláver',
    categoria: ['grandes-santos'],
    festa: '09-09',
    resumo: 'Jesuíta espanhol que dedicou a vida a acolher escravizados recém-chegados à América.',
    texto: `<p>Missionário jesuíta na Colômbia colonial, Pedro Cláver subia pessoalmente a bordo dos navios negreiros assim que atracavam em Cartagena, levando água, comida e cuidados médicos aos africanos escravizados amontoados em condições desumanas. Declarou-se "escravo dos escravos para sempre", batizando e defendendo a dignidade de milhares de pessoas ao longo de quatro décadas.</p>`
  },
  {
    id: 'cornelio-cipriano',
    nome: 'São Cornélio e São Cipriano',
    wiki: 'Cipriano de Cartago',
    categoria: ['grandes-santos'],
    festa: '09-16',
    resumo: 'Papa e bispo, amigos e mártires, que enfrentaram juntos crises de perseguição e cisma.',
    texto: `<p>Cornélio, papa em Roma, e Cipriano, bispo de Cartago, mantiveram intensa correspondência e amizade enquanto lidavam juntos com uma das maiores crises da Igreja primitiva: como acolher de volta cristãos que haviam renegado a fé sob perseguição. Ambos foram martirizados por sua liderança firme e caridosa nesses tempos difíceis.</p>`
  },
  {
    id: 'sao-januario',
    nome: 'São Januário',
    wiki: 'Januário',
    categoria: ['grandes-santos'],
    festa: '09-19',
    resumo: 'Bispo napolitano mártir, cujo sangue relicário até hoje intriga cientistas ao se liquefazer.',
    texto: `<p>Bispo de Benevento, na Itália, foi decapitado durante a perseguição de Diocleciano por se recusar a renegar a fé. Ficou famoso por um fenômeno que se repete há séculos em Nápoles: uma ampola com seu sangue, guardada como relíquia, aparentemente se liquefaz em datas específicas do ano, atraindo fiéis e curiosidade científica até hoje.</p>`
  },
  {
    id: 'andre-kim-taegon',
    nome: 'São André Kim Taegon e Companheiros',
    wiki: 'Andrew Kim Taegon',
    categoria: ['grandes-santos'],
    festa: '09-20',
    resumo: 'Primeiro padre coreano, martirizado com mais de cem companheiros leigos.',
    texto: `<p>Filho de uma família convertida ao cristianismo em segredo em uma Coreia hostil à fé cristã, André Kim tornou-se o primeiro padre nascido coreano, ordenado após estudar clandestinamente no exterior. Foi decapitado aos 25 anos, alguns anos depois do martírio do próprio pai, e é celebrado ao lado de mais de cem mártires coreanos, leigos em sua maioria, que deram a vida entre os séculos XVIII e XIX.</p>`
  },
  {
    id: 'mateus-apostolo',
    nome: 'São Mateus Apóstolo',
    wiki: 'Mateus, o Evangelista',
    categoria: ['grandes-santos'],
    festa: '09-21',
    resumo: 'Cobrador de impostos que largou tudo ao ouvir Jesus chamá-lo, tornando-se apóstolo e evangelista.',
    texto: `<p>Cobrador de impostos a serviço de Roma — profissão desprezada pelos judeus de sua época por servir ao invasor —, Mateus estava sentado à sua mesa de cobrança quando Jesus simplesmente disse "Segue-me", e ele largou tudo imediatamente. Tornou-se apóstolo e autor do primeiro Evangelho, escrito especialmente para mostrar aos judeus que Jesus era o Messias prometido nas Escrituras.</p>`
  },

  {
    id: 'anjos-guarda',
    nome: 'Santos Anjos da Guarda',
    wiki: 'Anjo da guarda',
    categoria: ['arcanjos'],
    festa: '10-02',
    resumo: 'A crença de que cada pessoa recebe um anjo próprio, designado por Deus para protegê-la.',
    texto: `<p>Desde os primeiros séculos, a Igreja ensina que cada pessoa recebe de Deus um anjo próprio, encarregado de guiá-la e protegê-la ao longo de toda a vida terrena. Jesus mesmo faz referência a essa crença no Evangelho, ao dizer que os anjos das crianças "sempre veem a face do Pai que está nos Céus". É costume rezar diariamente ao próprio anjo da guarda pedindo sua proteção.</p>`
  },
  {
    id: 'sao-bruno',
    nome: 'São Bruno',
    wiki: 'Bruno de Colônia',
    categoria: ['grandes-santos'],
    festa: '10-06',
    resumo: 'Professor alemão que abandonou tudo para viver em silêncio e fundar os cartuxos.',
    texto: `<p>Professor respeitado de teologia em Reims, Bruno abandonou a vida acadêmica de sucesso para se retirar, com alguns companheiros, a um vale isolado nos Alpes franceses, dando origem à Ordem dos Cartuxos — dedicada a um estilo de vida raro de silêncio quase absoluto e solidão contemplativa, combinando eremitismo com vida em comunidade.</p>`
  },
  {
    id: 'margarida-maria-alacoque',
    nome: 'Santa Margarida Maria Alacoque',
    wiki: 'Margarida Maria Alacoque',
    categoria: ['grandes-santos'],
    festa: '10-16',
    resumo: 'Freira francesa a quem Jesus revelou a devoção ao Sagrado Coração.',
    texto: `<p>Religiosa francesa da Visitação, relatou ter recebido diversas aparições de Jesus revelando seu Sagrado Coração como símbolo de seu amor infinito pela humanidade, pedindo que essa devoção fosse difundida por toda a Igreja. Enfrentou anos de desconfiança e oposição, inclusive de suas próprias superioras, antes que a devoção fosse reconhecida e se espalhasse pelo mundo.</p>`
  },
  {
    id: 'lucas-evangelista',
    nome: 'São Lucas Evangelista',
    wiki: 'Lucas (evangelista)',
    categoria: ['grandes-santos'],
    festa: '10-18',
    resumo: 'Médico grego, companheiro de Paulo, autor do terceiro Evangelho e dos Atos dos Apóstolos.',
    texto: `<p>Médico de formação grega e o único evangelista que não era judeu, Lucas acompanhou Paulo em várias de suas viagens missionárias, relatadas com riqueza de detalhes no livro dos Atos dos Apóstolos, que ele também escreveu. Seu Evangelho dá atenção especial aos pobres, às mulheres e à misericórdia de Deus. É considerado patrono dos médicos e também dos artistas, por antiga tradição de tê-lo como pintor.</p>`
  },
  {
    id: 'joao-brebeuf',
    nome: 'São João de Brébeuf e Companheiros',
    wiki: 'Jean de Brébeuf',
    categoria: ['grandes-santos'],
    festa: '10-19',
    resumo: 'Missionários jesuítas martirizados entre os povos indígenas do Canadá.',
    texto: `<p>Jesuíta francês de saúde frágil mas força de vontade extraordinária, João de Brébeuf dedicou décadas à missão entre os hurões no que é hoje o Canadá, aprendendo profundamente sua língua e costumes. Foi capturado e torturado até a morte junto com outros missionários jesuítas durante conflitos entre povos indígenas rivais. São os protomártires do Canadá.</p>`
  },
  {
    id: 'joao-capistrano',
    nome: 'São João de Capistrano',
    wiki: 'João de Capistrano',
    categoria: ['grandes-santos'],
    festa: '10-23',
    resumo: 'Frade franciscano e ex-juiz que liderou a defesa de Belgrado contra invasão otomana já idoso.',
    texto: `<p>Juiz de sucesso antes de se tornar frade franciscano, João de Capistrano se tornou pregador itinerante famoso por atrair multidões enormes. Já com 70 anos, ajudou a organizar e liderar espiritualmente a resistência cristã que defendeu a cidade de Belgrado de uma grande invasão otomana em 1456, morrendo poucos meses depois da vitória.</p>`
  },

  {
    id: 'martin-porres',
    nome: 'São Martín de Porres',
    wiki: 'Martín de Porres',
    categoria: ['grandes-santos'],
    festa: '11-03',
    resumo: 'Frade dominicano peruano, filho de escravizada, dedicado aos pobres, doentes e animais.',
    texto: `<p>Filho de um nobre espanhol e de uma mulher afroperuana liberta, Martín enfrentou o preconceito racial de sua época mesmo dentro do convento dominicano, sendo aceito inicialmente apenas como leigo auxiliar. Dedicou a vida ao cuidado dos doentes mais pobres de Lima, sem distinção de origem, e é lembrado também por seu cuidado extraordinário com animais.</p>`
  },
  {
    id: 'carlos-borromeu',
    nome: 'São Carlos Borromeu',
    wiki: 'Carlos Borromeu',
    categoria: ['grandes-santos'],
    festa: '11-04',
    resumo: 'Cardeal e arcebispo de Milão, figura central na reforma da Igreja após o Concílio de Trento.',
    texto: `<p>Sobrinho de um papa, tornou-se cardeal e arcebispo de Milão ainda jovem, mas dedicou-se com seriedade incomum à reforma da Igreja proposta pelo Concílio de Trento, criando seminários para melhor formação dos padres e reorganizando a vida pastoral da diocese. Durante uma peste em Milão, permaneceu na cidade cuidando pessoalmente dos doentes quando muitos fugiram.</p>`
  },
  {
    id: 'leao-magno',
    nome: 'São Leão Magno',
    wiki: 'Papa Leão I',
    categoria: ['doutores'],
    festa: '11-10',
    resumo: 'Papa que convenceu Átila, o Huno, a não invadir Roma, e defendeu a doutrina sobre Cristo.',
    texto: `<p>Um dos papas mais influentes da Antiguidade, Leão é lembrado por ter saído pessoalmente ao encontro de Átila, o Huno, convencendo-o a não avançar sobre Roma. Sua carta doutrinal sobre as duas naturezas de Cristo, humana e divina, foi decisiva no Concílio de Calcedônia. É Doutor da Igreja e é chamado "Magno" — o Grande.</p>`
  },
  {
    id: 'martinho-tours',
    nome: 'São Martinho de Tours',
    wiki: 'Martinho de Tours',
    categoria: ['grandes-santos'],
    festa: '11-11',
    resumo: 'Soldado romano que dividiu sua capa com um mendigo e depois se tornou bispo.',
    texto: `<p>Ainda soldado romano, Martinho cortou ao meio sua própria capa militar para dividi-la com um mendigo enregelado de frio numa noite de inverno; naquela noite, sonhou com Cristo vestindo a metade da capa que havia doado. Deixou o exército, tornou-se monge e depois bispo de Tours, sendo um dos primeiros santos venerados sem ter sido mártir.</p>`
  },
  {
    id: 'josafat',
    nome: 'São Josafat',
    wiki: 'Josafat Kuntsevych',
    categoria: ['grandes-santos'],
    festa: '11-12',
    resumo: 'Bispo ucraniano de rito oriental, martirizado por seu trabalho pela unidade da Igreja.',
    texto: `<p>Monge e depois bispo da Igreja Greco-Católica Ucraniana, Josafat dedicou-se incansavelmente a promover a comunhão entre os cristãos orientais de rito bizantino e Roma, o que gerava forte resistência de grupos contrários à união. Foi assassinado por uma multidão hostil enquanto visitava uma paróquia, tornando-se o primeiro santo oriental canonizado formalmente por Roma.</p>`
  },
  {
    id: 'frances-cabrini',
    nome: 'Santa Frances Xavier Cabrini',
    wiki: 'Francesca Xavier Cabrini',
    categoria: ['grandes-santos'],
    festa: '11-13',
    resumo: 'Freira italiana que fundou dezenas de instituições para imigrantes nos Estados Unidos.',
    texto: `<p>Apesar de ter medo de água por quase se afogar quando criança, Francesca Cabrini atravessou o oceano dezenas de vezes a serviço dos imigrantes italianos pobres nos Estados Unidos, fundando escolas, orfanatos e hospitais por todo o país. Naturalizou-se americana e foi a primeira cidadã dos Estados Unidos a ser canonizada.</p>`
  },
  {
    id: 'gertrudes',
    nome: 'Santa Gertrudes',
    wiki: 'Gertrudes, a Grande',
    categoria: ['grandes-santos'],
    festa: '11-16',
    resumo: 'Monja alemã mística, uma das grandes propagadoras da devoção ao Coração de Jesus.',
    texto: `<p>Entregue ainda criança a um mosteiro beneditino na Alemanha, Gertrudes recebeu excelente formação intelectual antes de viver, já adulta, uma profunda conversão mística que a levou a registrar por escrito suas experiências de união com Cristo. Seus escritos antecipam em séculos a devoção ao Sagrado Coração de Jesus, difundida depois por Santa Margarida Maria Alacoque.</p>`
  },
  {
    id: 'andre-dung-lac',
    nome: 'São André Dung-Lac e Companheiros',
    wiki: 'André Dũng-Lạc',
    categoria: ['grandes-santos'],
    festa: '11-24',
    resumo: 'Padre vietnamita, celebrado junto com mais de cem mártires do Vietnã.',
    texto: `<p>Padre vietnamita executado durante décadas de intensa perseguição aos cristãos no Vietnã, André Dung-Lac é celebrado ao lado de mais de cem outros mártires — padres, religiosos e leigos vietnamitas, além de missionários estrangeiros — que deram a vida entre os séculos XVII e XIX, recusando pisar sobre a cruz para provar que haviam renegado a fé.</p>`
  },
  {
    id: 'catarina-alexandria',
    nome: 'Santa Catarina de Alexandria',
    wiki: 'Catarina de Alexandria',
    categoria: ['santos-jovens'],
    festa: '11-25',
    resumo: 'Jovem erudita egípcia que debateu e converteu filósofos pagãos antes do martírio.',
    texto: `<p>Segundo a tradição, Catarina era uma jovem de extraordinária inteligência em Alexandria que, ainda adolescente, confrontou o imperador por perseguir os cristãos, debatendo e convertendo à fé um grupo de filósofos pagãos enviados para refutá-la. Recusou-se a casar com o imperador e foi martirizada. É padroeira dos estudantes, filósofos e bibliotecários.</p>`
  },
  {
    id: 'andre-apostolo',
    nome: 'Santo André Apóstolo',
    wiki: 'André (apóstolo)',
    categoria: ['grandes-santos'],
    festa: '11-30',
    resumo: 'O primeiro apóstolo chamado por Jesus, irmão de Pedro, crucificado em cruz em forma de X.',
    texto: `<p>Pescador como o irmão Simão Pedro, André foi discípulo de João Batista antes de ser um dos primeiros a seguir Jesus, sendo por isso chamado de "Protóclito" (o primeiro chamado). A tradição situa sua pregação e martírio na Grécia, crucificado numa cruz em forma de X que hoje leva seu nome. É padroeiro da Escócia, Grécia e Rússia.</p>`
  },

  {
    id: 'sao-nicolau',
    nome: 'São Nicolau',
    wiki: 'Nicolau de Myra',
    categoria: ['grandes-santos'],
    festa: '12-06',
    resumo: 'Bispo grego famoso por sua generosidade secreta, origem histórica do Papai Noel.',
    texto: `<p>Bispo de Myra, na atual Turquia, Nicolau ficou famoso por sua generosidade discreta — a tradição mais conhecida conta que jogou secretamente moedas de ouro pela janela de uma família pobre para salvar três irmãs de um destino cruel, sem querer ser reconhecido. Essa fama de doador secreto e protetor de crianças deu origem, ao longo dos séculos, à figura do Papai Noel.</p>`
  },
  {
    id: 'juan-diego',
    nome: 'São Juan Diego',
    wiki: 'Juan Diego',
    categoria: ['grandes-santos'],
    festa: '12-09',
    resumo: 'Indígena mexicano a quem Nossa Senhora de Guadalupe apareceu em 1531.',
    texto: `<p>Indígena convertido ao cristianismo no México colonial, Juan Diego foi quem recebeu as aparições de Nossa Senhora de Guadalupe na colina do Tepeyac, sendo enviado por ela para pedir ao bispo a construção de um santuário. Como sinal, sua tilma (manto) ficou impressa com a imagem de Maria, ainda venerada hoje por milhões de peregrinos. Foi o primeiro indígena das Américas canonizado.</p>`
  },
  {
    id: 'santa-luzia',
    nome: 'Santa Luzia',
    wiki: 'Luzia de Siracusa',
    categoria: ['santos-jovens'],
    festa: '12-13',
    resumo: 'Jovem siciliana mártir, invocada como protetora da visão.',
    texto: `<p>Jovem consagrada a Deus na Sicília, Luzia distribuía seu dote entre os pobres em vez de se casar, o que levou seu próprio noivo rejeitado a denunciá-la como cristã. Seu nome, ligado à palavra latina para "luz", fez com que a tradição popular a associasse à proteção dos olhos e da visão, sendo por isso uma das santas mais invocadas por quem sofre de problemas oculares.</p>`
  },
  {
    id: 'pedro-canisio',
    nome: 'São Pedro Canísio',
    wiki: 'Pedro Canísio',
    categoria: ['doutores'],
    festa: '12-21',
    resumo: 'Jesuíta holandês que escreveu catecismos decisivos na reforma católica.',
    texto: `<p>Um dos primeiros jesuítas, Pedro Canísio dedicou a vida a fortalecer a fé católica em regiões da Europa fortemente abaladas pela Reforma Protestante, sobretudo na Alemanha e na Áustria. Seus catecismos, escritos em linguagem clara e acessível, foram reeditados centenas de vezes e usados na formação de gerações de católicos. É Doutor da Igreja.</p>`
  },
  {
    id: 'estevao-protomartir',
    nome: 'Santo Estêvão, Protomártir',
    wiki: 'Estêvão (protomártir)',
    categoria: ['grandes-santos'],
    festa: '12-26',
    resumo: 'O primeiro mártir cristão, apedrejado enquanto perdoava seus algozes.',
    texto: `<p>Um dos primeiros diáconos escolhidos pela comunidade cristã de Jerusalém para cuidar dos pobres, Estêvão foi acusado de blasfêmia por seus discursos sobre Cristo e apedrejado até a morte por uma multidão enfurecida. Morreu perdoando seus algozes e orando por eles, diante de um jovem fariseu chamado Saulo que guardava as capas de quem o apedrejava — o mesmo Saulo que depois se tornaria São Paulo.</p>`
  },
  {
    id: 'joao-evangelista',
    nome: 'São João Evangelista',
    wiki: 'João, o Evangelista',
    categoria: ['grandes-santos'],
    festa: '12-27',
    resumo: 'O "discípulo amado", único apóstolo que não foi martirizado, autor do quarto Evangelho.',
    texto: `<p>Chamado de "o discípulo que Jesus amava", João foi o único apóstolo que permaneceu ao pé da cruz, recebendo de Jesus moribundo o cuidado de sua própria mãe. Autor do quarto Evangelho, de três cartas e do livro do Apocalipse, é o único entre os doze apóstolos que não foi martirizado, vivendo até idade avançada em Éfeso.</p>`
  },
  {
    id: 'tomas-becket',
    nome: 'São Tomás Becket',
    wiki: 'Thomas Becket',
    categoria: ['grandes-santos'],
    festa: '12-29',
    resumo: 'Arcebispo de Cantuária, assassinado dentro da própria catedral por defender a Igreja diante do rei.',
    texto: `<p>Amigo próximo e chanceler do rei Henrique II da Inglaterra, Tomás Becket surpreendeu a todos ao se tornar, como arcebispo de Cantuária, um firme defensor da independência da Igreja diante do poder real — o que rompeu sua amizade com o rei. Foi assassinado por cavaleiros dentro da própria catedral, tornando-se um dos símbolos mais fortes da liberdade da Igreja diante do Estado.</p>`
  },
  {
    id: 'charbel-makhlouf',
    nome: 'São Charbel Makhlouf',
    wiki: 'Charbel Makhlouf',
    categoria: ['grandes-santos'],
    festa: '07-24',
    resumo: 'O monge eremita do Líbano, conhecido pelo silêncio, pela oração e pelas curas junto ao seu túmulo.',
    texto: `
      <p>Youssef Antoun Makhlouf nasceu no Líbano em 1828. Ainda jovem, entrou para o mosteiro maronita de São Marão, em Annaya, e recebeu o nome de Charbel. Depois de muitos anos de vida comunitária, foi autorizado a viver como eremita, em 1875, numa pequena ermida ao lado do mosteiro.</p>
      <p>Passou o resto da vida em oração, silêncio, trabalho e penitência, com grande amor à Eucaristia. Morreu em 1898, e desde então muitos fiéis relatam graças e curas junto ao seu túmulo. Foi canonizado por Paulo VI em 1977 e é venerado por cristãos de todo o Oriente e do mundo inteiro.</p>
    `
  },
  {
    id: 'gianna-molla',
    nome: 'Santa Gianna Beretta Molla',
    wiki: 'Gianna Beretta Molla',
    categoria: ['grandes-santos'],
    festa: '04-28',
    resumo: 'A médica e mãe italiana que deu a vida para que sua filha pudesse nascer.',
    texto: `
      <p>Gianna Beretta nasceu na Itália em 1922 e se formou em Medicina e Cirurgia, com especialização em pediatria. Casou-se com Pietro Molla, teve filhos e continuou a exercer a profissão com muito carinho pelos pacientes, especialmente mães e crianças.</p>
      <p>Na quarta gravidez, descobriu um tumor no útero e, com plena consciência dos riscos, pediu que a vida do bebê fosse protegida. Em abril de 1962, nasceu sua filha Gianna Emanuela, e a mãe morreu uma semana depois. Foi canonizada por João Paulo II em 2004.</p>
    `
  },
  {
    id: 'damiao-molokai',
    nome: 'São Damião de Molokai',
    wiki: 'Damião de Molokai',
    categoria: ['grandes-santos'],
    festa: '05-10',
    resumo: 'O padre belga que serviu aos doentes de hanseníase na ilha havaiana de Molokai.',
    texto: `
      <p>Jozef De Veuster nasceu na Bélgica em 1840 e entrou na Congregação dos Sagrados Corações, tomando o nome de Damião. Foi enviado como missionário ao Havaí e, em 1873, ofereceu-se para servir aos doentes de hanseníase que viviam isolados na península de Kalaupapa, na ilha de Molokai.</p>
      <p>Ali ele cuidou dos doentes, construiu casas e uma igreja, organizou a comunidade e celebrou os sacramentos. Anos depois, contraiu a própria doença e morreu em 1889. Foi canonizado por Bento XVI em 2009 e é lembrado como exemplo de caridade sem medo.</p>
    `
  },
  {
    id: 'paulo-vi',
    nome: 'São Paulo VI',
    wiki: 'Papa Paulo VI',
    categoria: ['grandes-santos'],
    festa: '05-29',
    resumo: 'O papa que conduziu a Igreja durante e depois do Concílio Vaticano II.',
    texto: `
      <p>Giovanni Battista Montini nasceu na Itália em 1897 e foi ordenado sacerdote em 1920. Trabalhou na Secretaria de Estado do Vaticano, foi arcebispo de Milão e, em 1963, foi eleito papa com o nome de Paulo VI.</p>
      <p>Deu continuidade ao Concílio Vaticano II, encerrado em 1965, e fez viagens históricas, como as que realizou à Terra Santa e à sede da ONU. Governou a Igreja até sua morte, em 1978. Foi canonizado pelo Papa Francisco em 2018.</p>
    `
  },
  {
    id: 'joao-xxiii',
    nome: 'São João XXIII',
    wiki: 'Papa João XXIII',
    categoria: ['grandes-santos'],
    festa: '10-11',
    resumo: 'O "Papa Bom", que convocou o Concílio Vaticano II.',
    texto: `
      <p>Angelo Giuseppe Roncalli nasceu em 1881, numa família camponesa do norte da Itália. Foi sacerdote, diplomata a serviço da Santa Sé e patriarca de Veneza, até ser eleito papa em 1958, com o nome de João XXIII.</p>
      <p>Conhecido pela simplicidade e pela bondade, convocou o Concílio Vaticano II, que abriu em 1962. Morreu em 1963, antes do fim do Concílio. Foi canonizado em 2014, juntamente com João Paulo II, pelo Papa Francisco.</p>
    `
  },
  {
    id: 'oscar-romero',
    nome: 'São Óscar Romero',
    wiki: 'Óscar Romero',
    categoria: ['grandes-santos'],
    festa: '03-24',
    resumo: 'O arcebispo de San Salvador que defendeu os pobres e foi morto enquanto celebrava a Missa.',
    texto: `
      <p>Óscar Arnulfo Romero nasceu em El Salvador, em 1917. Foi sacerdote, bispo e, em 1977, tornou-se arcebispo de San Salvador. Diante da violência que atingia o povo de seu país, passou a denunciar as injustiças e a defender a dignidade dos mais pobres.</p>
      <p>Em 24 de março de 1980, foi assassinado enquanto celebrava a Missa numa capela de hospital. Foi beatificado em 2015 e canonizado pelo Papa Francisco em 2018.</p>
    `
  },
  {
    id: 'josemaria-escriva',
    nome: 'São Josemaria Escrivá',
    wiki: 'Josemaria Escrivá',
    categoria: ['grandes-santos'],
    festa: '06-26',
    resumo: 'O sacerdote espanhol que ensinou que o trabalho de cada dia pode ser caminho de santidade.',
    texto: `
      <p>Josemaria Escrivá nasceu na Espanha em 1902 e foi ordenado sacerdote em 1925. Em 2 de outubro de 1928, fundou o Opus Dei, obra que promove a busca da santidade no trabalho e nas tarefas comuns da vida.</p>
      <p>Ensinou que a vida diária, feita com amor e competência, pode ser oferecida a Deus. Morreu em Roma, em 1975, e foi canonizado por João Paulo II em 2002.</p>
    `
  },
  {
    id: 'camilo-lelis',
    nome: 'São Camilo de Lellis',
    wiki: 'Camilo de Lellis',
    categoria: ['grandes-santos'],
    festa: '07-14',
    resumo: 'O soldado que se converteu e dedicou a vida ao cuidado dos doentes.',
    texto: `
      <p>Camilo de Lellis nasceu na Itália em 1550 e, na juventude, foi soldado e jogador. Depois de uma conversão profunda, passou a trabalhar num hospital em Roma, onde percebeu como os doentes eram muitas vezes maltratados.</p>
      <p>Ordenado sacerdote, fundou a Ordem dos Ministros dos Enfermos, os camilianos, dedicados ao cuidado dos doentes, inclusive em tempos de peste. Morreu em 1614 e é padroeiro dos doentes, dos hospitais e dos profissionais de saúde.</p>
    `
  },
  {
    id: 'roberto-belarmino',
    nome: 'São Roberto Belarmino',
    wiki: 'Roberto Belarmino',
    categoria: ['doutores'],
    festa: '09-17',
    resumo: 'O jesuíta e cardeal, Doutor da Igreja, autor de um famoso catecismo.',
    texto: `
      <p>Roberto Belarmino nasceu na Itália em 1542 e entrou na Companhia de Jesus. Foi professor, escritor e teólogo, e tornou-se cardeal. Seus estudos sobre a fé católica foram muito importantes numa época de grandes debates religiosos.</p>
      <p>Escreveu catecismos simples, usados para ensinar a doutrina a crianças e adultos. Morreu em 1621 e foi declarado Doutor da Igreja em 1931.</p>
    `
  },
  {
    id: 'gemma-galgani',
    nome: 'Santa Gemma Galgani',
    wiki: 'Gemma Galgani',
    categoria: ['grandes-santos', 'santos-jovens'],
    festa: '04-11',
    resumo: 'A jovem mística de Lucca, conhecida pela oração e pelo amor à Paixão de Cristo.',
    texto: `
      <p>Gemma Galgani nasceu em Lucca, na Itália, em 1878. Ficou órfã ainda jovem e passou por muitas dificuldades de saúde e de dinheiro, vividas com fé e paciência.</p>
      <p>Era conhecida pela oração intensa e pela devoção à Paixão de Cristo. Morreu em 1903, aos 25 anos, e foi canonizada em 1940.</p>
    `
  },
  {
    id: 'gerardo-majela',
    nome: 'São Gerardo Majela',
    wiki: 'Gerardo Majela',
    categoria: ['grandes-santos', 'santos-jovens'],
    festa: '10-16',
    resumo: 'O irmão redentorista, padroeiro das mães que esperam bebê.',
    texto: `
      <p>Gerardo Majela nasceu na Itália em 1726, numa família humilde, e trabalhou desde jovem como aprendiz de alfaiate. Entrou para os Redentoristas como irmão leigo, fazendo serviços simples e cuidando dos necessitados.</p>
      <p>Morreu em 1755, com 29 anos. Foi canonizado em 1904 e é invocado como padroeiro das gestantes e das mães.</p>
    `
  },
  {
    id: 'leopoldo-mandic',
    nome: 'São Leopoldo Mandić',
    wiki: 'Leopoldo Mandić',
    categoria: ['grandes-santos'],
    festa: '05-12',
    resumo: 'O pequeno frade capuchinho que passava horas no confessionário.',
    texto: `
      <p>Bogdan Ivan Mandić nasceu em 1866, numa família croata de Herceg Novi, na costa da Dalmácia (hoje Montenegro), e entrou na Ordem dos Frades Menores Capuchinhos, tomando o nome de Leopoldo. Tinha baixa estatura e saúde frágil, mas grande bondade no trato com as pessoas.</p>
      <p>Viveu muitos anos em Pádua, na Itália, onde atendia confissões durante longas horas por dia. Morreu em 1942 e foi canonizado em 1983 por João Paulo II.</p>
    `
  },
  {
    id: 'maria-mazzarello',
    nome: 'Santa Maria Domingas Mazzarello',
    wiki: 'Maria Domenica Mazzarello',
    categoria: ['grandes-santos'],
    festa: '05-13',
    resumo: 'A cofundadora das Irmãs Salesianas, dedicada à educação de meninas.',
    texto: `
      <p>Maria Domingas Mazzarello nasceu na Itália em 1837, numa família de camponeses. Ainda jovem, dedicou-se a ensinar meninas do seu povoado, com trabalhos práticos e catequese.</p>
      <p>Com o apoio de São João Bosco, fundou o Instituto das Filhas de Maria Auxiliadora, as Irmãs Salesianas, voltado à educação de jovens. Morreu em 1881 e foi canonizada em 1951.</p>
    `
  },
  {
    id: 'luis-orione',
    nome: 'São Luís Orione',
    wiki: 'Luís Orione',
    categoria: ['grandes-santos'],
    festa: '03-12',
    resumo: 'O padre italiano dos pobres, fundador da Pequena Obra da Divina Providência.',
    texto: `
      <p>Luís Orione nasceu na Itália em 1872 e conheceu São João Bosco ainda menino. Depois de ordenado sacerdote, fundou a Pequena Obra da Divina Providência, que cuida de pobres, órfãos, doentes e idosos.</p>
      <p>Enviou missionários a vários países, inclusive ao Brasil. Morreu em 1940 e foi canonizado em 2004.</p>
    `
  },
  {
    id: 'edwiges',
    nome: 'Santa Edwiges',
    wiki: 'Edviges da Silésia',
    categoria: ['grandes-santos'],
    festa: '10-16',
    resumo: 'A duquesa da Silésia que ajudou os pobres e é invocada pelos endividados.',
    texto: `
      <p>Edwiges nasceu no século XII e casou-se com o duque Henrique I da Silésia. Mesmo sendo duquesa, vivia com simplicidade, fundou um mosteiro e ajudou muitos pobres e doentes.</p>
      <p>Depois da morte do marido, retirou-se para o mosteiro, onde viveu até morrer, em 1243. Foi canonizada em 1267 e, no Brasil, é muito invocada por pessoas com dificuldades financeiras.</p>
    `
  },
  {
    id: 'zita',
    nome: 'Santa Zita',
    wiki: 'Zita de Lucca',
    categoria: ['grandes-santos'],
    festa: '04-27',
    resumo: 'A empregada doméstica de Lucca, padroeira de quem trabalha nos serviços da casa.',
    texto: `
      <p>Zita nasceu na Itália, no século XIII, numa família pobre, e começou a trabalhar como empregada doméstica ainda menina. Serviu por décadas numa mesma casa, fazendo o trabalho de cada dia com cuidado e oração.</p>
      <p>Era generosa com os pobres e paciente com quem a tratava mal. Morreu em 1272 e é padroeira dos empregados domésticos.</p>
    `
  },
  {
    id: 'teresa-dos-andes',
    nome: 'Santa Teresa dos Andes',
    wiki: 'Teresa dos Andes',
    categoria: ['grandes-santos', 'santos-jovens'],
    festa: '04-12',
    resumo: 'A jovem carmelita chilena, primeira santa do Chile.',
    texto: `
      <p>Juanita Fernández Solar nasceu em Santiago do Chile, em 1900. Desde criança era alegre, gostava de esportes e de montar a cavalo, e tinha grande vida de oração.</p>
      <p>Aos 19 anos, entrou no Carmelo de Los Andes, recebendo o nome de Teresa de Jesus. Morreu em 1920, menos de um ano depois, e foi canonizada por João Paulo II em 1993, a primeira santa chilena.</p>
    `
  },
  {
    id: 'pedro-eymard',
    nome: 'São Pedro Julião Eymard',
    wiki: 'Pedro Julião Eymard',
    categoria: ['grandes-santos'],
    festa: '08-02',
    resumo: 'O sacerdote francês conhecido como apóstolo da Eucaristia.',
    texto: `
      <p>Pedro Julião Eymard nasceu na França em 1811 e foi ordenado sacerdote em 1834. Depois de alguns anos na Sociedade de Maria, sentiu-se chamado a difundir a adoração ao Santíssimo Sacramento.</p>
      <p>Fundou a Congregação do Santíssimo Sacramento e promoveu a adoração eucarística. Morreu em 1868 e foi canonizado em 1962.</p>
    `
  },
  {
    id: 'nha-chica',
    nome: 'Beata Nhá Chica',
    wiki: 'Nhá Chica',
    categoria: ['beatos'],
    festa: '06-14',
    resumo: 'A mulher simples de Baependi (MG), conselheira dos pobres e primeira beata leiga negra do Brasil.',
    texto: `
      <p>Francisca de Paula de Jesus, conhecida como Nhá Chica, nasceu por volta de 1808 em Minas Gerais. Não estudou, mas era muito procurada por sua sabedoria, seus conselhos e sua oração.</p>
      <p>Usou os poucos recursos que tinha para ajudar os pobres e construiu uma capela em Baependi. Morreu em 1895 e foi beatificada em 2013.</p>
    `
  },
  {
    id: 'albertina-berkenbrock',
    nome: 'Beata Albertina Berkenbrock',
    wiki: 'Albertina Berkenbrock',
    categoria: ['beatos', 'santos-jovens'],
    festa: '06-15',
    resumo: 'A menina catarinense de 12 anos, beatificada como mártir da pureza.',
    texto: `
      <p>Albertina Berkenbrock nasceu em Santa Catarina, em 1919, numa família de agricultores de origem alemã. Era uma menina piedosa, que ajudava a família e ia à igreja com frequência.</p>
      <p>Foi assassinada em 1931, aos 12 anos, ao defender sua dignidade. Foi beatificada em 2007, a primeira beata catarinense.</p>
    `
  },
  {
    id: 'catarina-laboure',
    nome: 'Santa Catarina Labouré',
    wiki: 'Catarina Labouré',
    categoria: ['grandes-santos'],
    festa: '11-28',
    resumo: 'A irmã vicentina a quem foi confiada a Medalha Milagrosa.',
    texto: `
      <p>Catarina Labouré nasceu na França em 1806, numa família de camponeses. Entrou na Companhia das Filhas da Caridade, em Paris, onde viveu com simplicidade cuidando de idosos.</p>
      <p>Em 1830, relatou aparições de Nossa Senhora, que lhe pediu para cunhar a Medalha Milagrosa. Morreu em 1876 e foi canonizada em 1947.</p>
    `
  },
  {
    id: 'isabel-portugal',
    nome: 'Santa Isabel de Portugal',
    wiki: 'Isabel de Aragão, Rainha de Portugal',
    categoria: ['grandes-santos'],
    festa: '07-04',
    resumo: 'A rainha portuguesa conhecida como pacificadora.',
    texto: `
      <p>Isabel de Aragão nasceu em 1271 e casou-se com o rei Dinis de Portugal. Como rainha, ajudou os pobres, fundou hospitais e obras de caridade e trabalhou pela paz entre familiares em conflito.</p>
      <p>Depois de ficar viúva, viveu junto ao convento de Santa Clara, em Coimbra. Morreu em 1336 e foi canonizada em 1625.</p>
    `
  },
  {
    id: 'nuno-alvares',
    nome: 'São Nuno de Santa Maria',
    wiki: 'Nuno Álvares Pereira',
    categoria: ['grandes-santos'],
    festa: '11-06',
    resumo: 'O condestável de Portugal que terminou a vida como frade carmelita.',
    texto: `
      <p>Nuno Álvares Pereira nasceu em 1360 e destacou-se como militar, defendendo a independência de Portugal, com vitórias como a de Aljubarrota, em 1385.</p>
      <p>Depois de cumprir seus deveres, distribuiu seus bens e entrou no Convento do Carmo, em Lisboa, como irmão Nuno de Santa Maria. Morreu em 1431 e foi canonizado em 2009.</p>
    `
  },
  {
    id: 'joao-de-britto',
    nome: 'São João de Britto',
    wiki: 'João de Brito',
    categoria: ['grandes-santos'],
    festa: '02-04',
    resumo: 'O jesuíta português mártir na Índia.',
    texto: `
      <p>João de Britto nasceu em Lisboa, em 1647, e foi criado na corte. Entrou para a Companhia de Jesus e partiu como missionário para a Índia.</p>
      <p>Adaptou-se à cultura local, vivendo com simplicidade. Foi morto em 1693 e canonizado em 1947.</p>
    `
  },
  {
    id: 'charles-foucauld',
    nome: 'São Carlos de Foucauld',
    wiki: 'Charles de Foucauld',
    categoria: ['grandes-santos'],
    festa: '12-01',
    resumo: 'O eremita do Saara que quis viver o Evangelho no silêncio e na amizade.',
    texto: `
      <p>Charles de Foucauld nasceu na França em 1858. Após uma juventude marcada pela vida militar, teve uma profunda conversão e viveu como monge, depois como sacerdote, no Saara argelino.</p>
      <p>Ali viveu entre os tuaregues, com humildade, amizade e oração. Foi morto em 1916 e canonizado pelo Papa Francisco em 2022.</p>
    `
  },
  {
    id: 'grignion-montfort',
    nome: 'São Luís Maria Grignion de Montfort',
    wiki: 'Luís Maria Grignion de Montfort',
    categoria: ['grandes-santos'],
    festa: '04-28',
    resumo: 'O missionário francês que ensinou a verdadeira devoção a Maria.',
    texto: `
      <p>Luís Maria Grignion de Montfort nasceu na França em 1673 e foi ordenado sacerdote em 1700. Pregou missões populares por muitas regiões do país, sempre com grande amor a Nossa Senhora.</p>
      <p>Escreveu o "Tratado da Verdadeira Devoção à Santíssima Virgem". Morreu em 1716 e foi canonizado em 1947.</p>
    `
  },
  {
    id: 'tarcisio',
    nome: 'São Tarcísio',
    wiki: 'Tarcísio',
    categoria: ['santos-jovens'],
    festa: '08-15',
    resumo: 'O menino romano que protegeu a Eucaristia, padroeiro dos coroinhas.',
    texto: `
      <p>Segundo a tradição, Tarcísio era um jovem cristão que vivia em Roma nos primeiros séculos da Igreja, no tempo das perseguições. Certa vez, foi encarregado de levar a Eucaristia a cristãos presos.</p>
      <p>No caminho, foi atacado e morreu protegendo o Santíssimo Sacramento. É venerado como padroeiro dos coroinhas e dos ministros extraordinários da Comunhão.</p>
    `
  }
];
let somDeBrilhoJaTocou = false;
let contextoDoBrilho = null;

function somDaAberturaLigado() {
  try { return localStorage.getItem('lumina-sancti-sem-som-abertura') !== '1'; } catch (e) { return true; }
}

function tocarSomDeBrilho(inicioDaEntrada) {
  if (somDeBrilhoJaTocou || contextoDoBrilho || !somDaAberturaLigado()) return;
  const aTempo = () => !inicioDaEntrada || performance.now() - inicioDaEntrada < 2400;
  if (!aTempo()) return;
  try {
    const AudioContextClasse = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClasse) return;
    const ctx = new AudioContextClasse();
    contextoDoBrilho = ctx;
    const tocar = () => {
      if (somDeBrilhoJaTocou) return;
      if (!aTempo() || ctx.state !== 'running') { ctx.close().catch(() => {}); return; }
      somDeBrilhoJaTocou = true;
      const agora = ctx.currentTime + 0.01;
      [1046.5, 1318.5, 1568.0, 2093.0].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const ganho = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const inicio = agora + i * 0.07;
        ganho.gain.setValueAtTime(0, inicio);
        ganho.gain.linearRampToValueAtTime(0.07, inicio + 0.03);
        ganho.gain.exponentialRampToValueAtTime(0.0001, inicio + 1.3);
        osc.connect(ganho);
        ganho.connect(ctx.destination);
        osc.start(inicio);
        osc.stop(inicio + 1.4);
      });
      setTimeout(() => ctx.close().catch(() => {}), 2200);
    };
    if (ctx.state === 'running') tocar();
    else {
      ctx.resume().then(tocar).catch(() => {});
      setTimeout(() => { if (!somDeBrilhoJaTocou) ctx.close().catch(() => {}); }, 900);
    }
  } catch (e) {
  }
}

const cacheImagens = {};

const PISTAS_DE_SANTO = [
  'santo', 'santa', 'são ', 'beat', 'mártir', 'martir', 'papa', 'bispo', 'arcebispo',
  'padre', 'sacerdote', 'freira', 'religios', 'monge', 'monja', 'abade', 'abadessa',
  'apóstol', 'apostol', 'arcanjo', 'anjo', 'virgem', 'jesuíta', 'jesuita', 'franciscan',
  'carmelit', 'beneditin', 'dominican', 'salesian', 'igreja', 'católic', 'catolic',
  'cristã', 'cristão', 'missionár', 'missionar', 'canoniz', 'venerável', 'diácono',
  'eremita', 'evangelista', 'profeta', 'teólog', 'convento', 'mosteiro', 'ordem religiosa',
  'jesus', 'cristo', 'nazaré', 'evangelho', 'bíblia', 'biblia', 'basílica', 'santuário',
  'devoção', 'devocao', 'milagre', 'relíquia', 'reliquia', 'oração', 'oracao', 'fiéis',
];
const PISTAS_ERRADAS = [
  'município', 'municipio', 'futebolista', 'jogador de futebol', 'cantor', 'cantora',
  'compositor', 'banda de', 'álbum', 'telenovela', 'freguesia', 'clube de futebol',
  'atleta', 'atriz', 'ator brasileiro', 'ator português', 'youtuber', 'humorista',
  'apresentador', 'político brasileiro', 'seleção brasileira', 'campeonato',
];

function pareceSanto(dados) {
  const texto = `${dados.title || ''} ${dados.description || ''} ${dados.extract || ''}`.toLowerCase();
  if (PISTAS_ERRADAS.some((p) => texto.includes(p))) return false;
  return PISTAS_DE_SANTO.some((p) => texto.includes(p));
}

function nomeSemTitulo(santo) {
  return santo.nome.replace(/^(São|Santa|Santo|Beato|Beata|Papa)\s+/i, '').trim();
}

async function resumoWiki(titulo) {
  if (!titulo) return null;
  try {
    const url = `https://pt.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(titulo)}`;
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const dados = await resp.json();
    if (dados.type === 'disambiguation') return null;
    if (!dados.thumbnail) return null;
    if (!pareceSanto(dados)) return null;
    return (dados.originalimage && dados.originalimage.source) || dados.thumbnail.source;
  } catch (e) {
    return null;
  }
}

function htmlDaFoto(url, nome, classe) {
  const endereco = String(url).replace(/"/g, '&quot;');
  const alt = String(nome).replace(/"/g, '&quot;');
  return `<img src="${endereco}" alt="" class="foto-fundo" aria-hidden="true" loading="lazy">` +
         `<img src="${endereco}" alt="${alt}" class="${classe}" loading="lazy">`;
}

async function buscarImagemSanto(santo, grande) {
  if (santo.imgUrl) return santo.imgUrl;
  const fixa = typeof enderecoDaFotoDoSanto === 'function' ? enderecoDaFotoDoSanto(santo.id, grande) : null;
  if (fixa) return fixa;
  if (cacheImagens[santo.id] !== undefined) return cacheImagens[santo.id];
  const imagem = await resumoWiki(santo.wiki || nomeSemTitulo(santo));
  cacheImagens[santo.id] = imagem;
  return imagem;
}

function tentarFotoDeNovo(evento) {
  const img = evento.target;
  if (!(img instanceof HTMLImageElement) || !/upload\.wikimedia\.org/.test(img.src)) return;
  if (!img.matches('.card-img, .bio-img, .padroeiro-img, .foto-fundo')) return;
  if (img.dataset.tentou) {
    const caixa = img.parentElement;
    if (caixa && img.classList.contains('foto-fundo')) { img.remove(); return; }
    if (caixa) caixa.innerHTML = '<svg class="card-img-placeholder" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><use href="#icon-aureola"></use></svg>';
    return;
  }
  img.dataset.tentou = '1';
  const original = img.src;
  setTimeout(() => { img.src = `${original}${original.includes('?') ? '&' : '?'}de-novo=1`; }, 2500);
}

document.addEventListener('error', tentarFotoDeNovo, true);

const cardsGrid = document.getElementById('cards-grid');
const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
const viewHome = document.getElementById('view-home');
const viewDetail = document.getElementById('view-detail');
const bioArticle = document.getElementById('bio-article');
const btnBack = document.getElementById('btn-back');
const navbar = document.getElementById('navbar');
const overlay = document.getElementById('overlay');

const menuBtn = document.getElementById('menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const sidebar = document.getElementById('sidebar');

const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const closeSearchBtn = document.getElementById('close-search-btn');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const bioContainer = document.getElementById('bio-container');

const btnShare = document.getElementById('btn-share');

const TRADUCOES = {
  pt: {
    hero_subtitulo: 'Luz dos Santos',
    hero_citacao: '"A santidade não é o luxo de alguns, mas um chamado silencioso e ardente ao coração de todos nós, iluminando o mundo em cada época."',
    sobre_titulo: 'Sobre o Lumina Sancti',
    sobre_texto: 'O <strong>Lumina Sancti</strong> (Luz dos Santos) nasceu de uma certeza: os santos não são personagens distantes. Foram pessoas de verdade, com medos, quedas e recomeços, que deixaram Deus transformar a vida delas. Aqui você conhece a história de cada um, aprende como num jogo, reza com quem ama e descobre, um passo de cada vez, que a santidade também é para você.',
    sobre_pilar_1_t: 'Conheça',
    sobre_pilar_1: 'A história completa de cada santo.',
    sobre_pilar_2_t: 'Aprenda',
    sobre_pilar_2: 'Trilhas com missões, medalhas e cartas.',
    sobre_pilar_3_t: 'Reze',
    sobre_pilar_3: 'Orações e terço, sozinho ou em família.',
    filtro_todos_curto: 'Todos',
    filtro_todos: 'Todos os Santos',
    nav_inicio: 'Início',
    filtro_favoritos: 'Favoritos',
    filtro_sagrada_familia: 'Sagrada Família',
    filtro_arcanjos: 'Arcanjos',
    filtro_doutores_curto: 'Doutores',
    filtro_doutores: 'Doutores da Igreja',
    filtro_grandes_santos: 'Grandes Santos',
    filtro_santos_jovens: 'Santos Jovens',
    filtro_beatos: 'Beatos',
    catalogo_titulo: 'Catálogo',
    pesquisar_titulo: 'Pesquisar Santo ou Beato',
    pesquisar_placeholder: 'Digite o nome do santo...',
    ia_titulo: 'Perguntar a uma IA',
    ia_descricao: 'Digite o nome de qualquer santo, beato, doutor da Igreja ou anjo — mesmo um que não esteja no nosso catálogo — e pergunte à IA do site. Ela só responde sobre esses temas.',
    ia_placeholder: 'Nome do santo...',
    ia_botao: 'Perguntar',
    voltar_inicio: 'Voltar para o início',
    aviso_traducao: 'Esta biografia ainda está disponível apenas em português. A tradução completa está a caminho.',
    conta_entrar: 'Entrar / Criar conta',
    conta_perfil: 'Meu perfil',
    conta_sair: 'Sair',
    conta_entrar_aba: 'Entrar',
    conta_cadastrar_aba: 'Criar conta',
    conta_email: 'E-mail',
    conta_senha: 'Senha',
    conta_nome: 'Nome',
    conta_entrar_botao: 'Entrar',
    conta_cadastrar_botao: 'Criar minha conta',
    conta_codigo_desc: 'Enviamos um código de 6 dígitos para o seu e-mail. Digite-o abaixo para confirmar sua conta.',
    conta_codigo_label: 'Código de confirmação',
    conta_codigo_botao: 'Confirmar código',
    conta_reenviar: 'Reenviar código',
    lumina_subtitulo: 'A assistente exclusiva do Lumina Sancti — só sobre santos, beatos, veneráveis, doutores e anjos.',
    lumina_precisa_login: 'Para conversar com a Lumina, entre na sua conta (é rápido e gratuito).',
    lumina_placeholder: 'Pergunte à Lumina...',
    perfil_titulo: 'Meu perfil',
    perfil_salvar: 'Salvar alterações',
    perfil_zona_perigo: 'Excluir conta',
    perfil_excluir_aviso: 'Isso apaga sua conta e todos os dados ligados a ela, para sempre. Não tem como desfazer.',
    perfil_excluir_botao: 'Excluir minha conta',
    footer_fale_conosco: 'Fale conosco: <a href="mailto:suporte@luminasancti.com">suporte@luminasancti.com</a>',
    nav_compartilhar: 'Compartilhar o site',
    trilhas_titulo: 'Trilhas dos Santos',
    trilhas_intro: 'Uma trilha para cada santo. Complete as missões para ganhar Fé, manter sua ofensiva e conquistar a insígnia e a medalha da virtude de cada um.',
    trilhas_insignias: 'Minhas medalhas',
    trilhas_ver_medalhas: 'Ver todas as medalhas',
    ouvir_biografia: 'Ouvir biografia',
    parar_leitura: 'Parar leitura',
    fazer_trilha: 'Fazer a trilha de {santo}',
    perguntar_lumina: 'Perguntar à Lumina sobre {santo}',
    voltar: 'Voltar',
    catalogo_interno_titulo: 'Catálogo dos Santos',
    nav_leitura: 'Leitura do dia',
    leitura_titulo: 'Leitura do dia',
    leitura_em_breve: 'Em breve estará disponível.',
    conta_google: 'Continuar com Google',
    conta_ou_email: 'ou com e-mail',
    conta_esqueci: 'Esqueci minha senha',
    conta_senha_dica: 'Pelo menos 8 caracteres, com letras e números.',
    conta_aceito: 'Li e aceito os',
    conta_politica: 'Política de Privacidade',
    conta_termos: 'Termos de Uso',
    conta_e_a: 'e a',
    conta_maioridade: 'Declaro que tenho 18 anos ou mais',
    conta_google_aviso: 'Ao continuar com o Google, você declara ter 18 anos ou mais e aceita os Termos de Uso e a Política de Privacidade.',
    conta_recuperar_desc: 'Digite o e-mail da sua conta. Vamos mandar um código para você criar uma senha nova.',
    conta_recuperar_botao: 'Enviar código',
    conta_voltar_entrar: 'Voltar para Entrar',
    conta_nova_senha: 'Nova senha',
    conta_nova_senha_botao: 'Salvar nova senha',
    auth_titulo_entrar: 'Que bom ter você aqui',
    auth_sub_entrar: 'Entre para guardar a Fé, as medalhas e o progresso de toda a família.',
    auth_titulo_cadastrar: 'Crie sua conta',
    auth_sub_cadastrar: 'É grátis. Depois é só criar os perfis da família.',
    auth_titulo_codigo: 'Confirme seu e-mail',
    auth_sub_codigo: 'Falta só um passo.',
    auth_titulo_recuperar: 'Esqueceu a senha?',
    auth_sub_recuperar: 'Acontece. Vamos resolver agora.',
    auth_titulo_nova_senha: 'Crie uma senha nova',
    auth_sub_nova_senha: 'Use o código que enviamos para o seu e-mail.',
  },
  en: {
    hero_subtitulo: 'Light of the Saints',
    hero_citacao: '"Holiness is not the luxury of a few, but a quiet, burning call in the heart of every one of us, lighting up the world in every age."',
    sobre_titulo: 'About Lumina Sancti',
    sobre_texto: '<strong>Lumina Sancti</strong> (Light of the Saints) was born from one conviction: the saints are not distant figures. They were real people, with fears, falls and new beginnings, who let God transform their lives. Here you get to know each one\'s story, learn as if playing a game, pray with those you love and discover, one step at a time, that holiness is for you too.',
    sobre_pilar_1_t: 'Discover',
    sobre_pilar_1: 'The full story of each saint.',
    sobre_pilar_2_t: 'Learn',
    sobre_pilar_2: 'Trails with missions, medals and cards.',
    sobre_pilar_3_t: 'Pray',
    sobre_pilar_3: 'Prayers and the rosary, alone or with family.',
    filtro_todos_curto: 'All',
    filtro_todos: 'All Saints',
    nav_inicio: 'Home',
    filtro_favoritos: 'Favorites',
    filtro_sagrada_familia: 'Holy Family',
    filtro_arcanjos: 'Archangels',
    filtro_doutores_curto: 'Doctors',
    filtro_doutores: 'Doctors of the Church',
    filtro_grandes_santos: 'Great Saints',
    filtro_santos_jovens: 'Young Saints',
    filtro_beatos: 'Blesseds',
    catalogo_titulo: 'Catalog',
    pesquisar_titulo: 'Search Saint or Blessed',
    pesquisar_placeholder: 'Type the saint\'s name...',
    ia_titulo: 'Ask an AI',
    ia_descricao: 'Type the name of any saint, blessed, doctor of the Church or angel — even one not in our catalog — and ask the site\'s AI. It only answers about these topics.',
    ia_placeholder: 'Saint\'s name...',
    ia_botao: 'Ask',
    voltar_inicio: 'Back to home',
    aviso_traducao: 'This biography is currently available in Portuguese only. Full translation is on its way.',
    conta_entrar: 'Sign in / Create account',
    conta_perfil: 'My profile',
    conta_sair: 'Sign out',
    conta_entrar_aba: 'Sign in',
    conta_cadastrar_aba: 'Create account',
    conta_email: 'Email',
    conta_senha: 'Password',
    conta_nome: 'Name',
    conta_entrar_botao: 'Sign in',
    conta_cadastrar_botao: 'Create my account',
    conta_codigo_desc: 'We sent a 6-digit code to your email. Enter it below to confirm your account.',
    conta_codigo_label: 'Confirmation code',
    conta_codigo_botao: 'Confirm code',
    conta_reenviar: 'Resend code',
    lumina_subtitulo: "Lumina Sancti's own assistant — only about saints, blesseds, venerables, doctors and angels.",
    lumina_precisa_login: 'To talk with Lumina, sign in to your account (it\'s quick and free).',
    lumina_placeholder: 'Ask Lumina...',
    perfil_titulo: 'My profile',
    perfil_salvar: 'Save changes',
    perfil_zona_perigo: 'Delete account',
    perfil_excluir_aviso: 'This permanently deletes your account and all data linked to it. This cannot be undone.',
    perfil_excluir_botao: 'Delete my account',
    footer_fale_conosco: 'Contact us: <a href="mailto:suporte@luminasancti.com">suporte@luminasancti.com</a>',
    nav_compartilhar: 'Share the site',
    trilhas_titulo: 'Trails of the Saints',
    trilhas_intro: 'One trail for each saint. Complete the missions to earn Faith, keep your streak and win each saint\'s badge and virtue medal.',
    trilhas_insignias: 'My medals',
    trilhas_ver_medalhas: 'See all medals',
    ouvir_biografia: 'Listen to the biography',
    parar_leitura: 'Stop reading',
    fazer_trilha: 'Do the trail of {santo}',
    perguntar_lumina: 'Ask Lumina about {santo}',
    voltar: 'Back',
    catalogo_interno_titulo: 'Catalog of Saints',
    nav_leitura: 'Daily readings',
    leitura_titulo: 'Daily readings',
    leitura_em_breve: 'Coming soon.',
    conta_google: 'Continue with Google',
    conta_ou_email: 'or with email',
    conta_esqueci: 'Forgot my password',
    conta_senha_dica: 'At least 8 characters, with letters and numbers.',
    conta_aceito: 'I have read and accept the',
    conta_politica: 'Privacy Policy',
    conta_termos: 'Terms of Use',
    conta_e_a: 'and the',
    conta_maioridade: 'I declare that I am 18 or older',
    conta_google_aviso: 'By continuing with Google, you declare that you are 18 or older and accept the Terms of Use and the Privacy Policy.',
    conta_recuperar_desc: 'Type the email of your account. We will send you a code to create a new password.',
    conta_recuperar_botao: 'Send code',
    conta_voltar_entrar: 'Back to Sign in',
    conta_nova_senha: 'New password',
    conta_nova_senha_botao: 'Save new password',
    auth_titulo_entrar: 'Good to have you here',
    auth_sub_entrar: 'Sign in to keep the Faith, medals and progress of the whole family.',
    auth_titulo_cadastrar: 'Create your account',
    auth_sub_cadastrar: 'It is free. Then just create the family profiles.',
    auth_titulo_codigo: 'Confirm your email',
    auth_sub_codigo: 'Just one more step.',
    auth_titulo_recuperar: 'Forgot your password?',
    auth_sub_recuperar: 'It happens. Let us fix it now.',
    auth_titulo_nova_senha: 'Create a new password',
    auth_sub_nova_senha: 'Use the code we sent to your email.',
  },
  es: {
    hero_subtitulo: 'Luz de los Santos',
    hero_citacao: '"La santidad no es el lujo de unos pocos, sino un llamado silencioso y ardiente en el corazón de todos nosotros, iluminando el mundo en cada época."',
    sobre_titulo: 'Sobre Lumina Sancti',
    sobre_texto: '<strong>Lumina Sancti</strong> (Luz de los Santos) nació de una certeza: los santos no son personajes lejanos. Fueron personas de verdad, con miedos, caídas y nuevos comienzos, que dejaron que Dios transformara su vida. Aquí conoces la historia de cada uno, aprendes como en un juego, rezas con quienes amas y descubres, paso a paso, que la santidad también es para ti.',
    sobre_pilar_1_t: 'Conoce',
    sobre_pilar_1: 'La historia completa de cada santo.',
    sobre_pilar_2_t: 'Aprende',
    sobre_pilar_2: 'Rutas con misiones, medallas y cartas.',
    sobre_pilar_3_t: 'Reza',
    sobre_pilar_3: 'Oraciones y rosario, solo o en familia.',
    filtro_todos_curto: 'Todos',
    filtro_todos: 'Todos los Santos',
    nav_inicio: 'Inicio',
    filtro_favoritos: 'Favoritos',
    filtro_sagrada_familia: 'Sagrada Familia',
    filtro_arcanjos: 'Arcángeles',
    filtro_doutores_curto: 'Doctores',
    filtro_doutores: 'Doctores de la Iglesia',
    filtro_grandes_santos: 'Grandes Santos',
    filtro_santos_jovens: 'Santos Jóvenes',
    filtro_beatos: 'Beatos',
    catalogo_titulo: 'Catálogo',
    pesquisar_titulo: 'Buscar Santo o Beato',
    pesquisar_placeholder: 'Escribe el nombre del santo...',
    ia_titulo: 'Preguntar a una IA',
    ia_descricao: 'Escribe el nombre de cualquier santo, beato, doctor de la Iglesia o ángel — incluso uno que no esté en nuestro catálogo — y pregunta a la IA del sitio. Ella solo responde sobre estos temas.',
    ia_placeholder: 'Nombre del santo...',
    ia_botao: 'Preguntar',
    voltar_inicio: 'Volver al inicio',
    aviso_traducao: 'Esta biografía todavía está disponible solo en portugués. La traducción completa está en camino.',
    conta_entrar: 'Entrar / Crear cuenta',
    conta_perfil: 'Mi perfil',
    conta_sair: 'Salir',
    conta_entrar_aba: 'Entrar',
    conta_cadastrar_aba: 'Crear cuenta',
    conta_email: 'Correo electrónico',
    conta_senha: 'Contraseña',
    conta_nome: 'Nombre',
    conta_entrar_botao: 'Entrar',
    conta_cadastrar_botao: 'Crear mi cuenta',
    conta_codigo_desc: 'Enviamos un código de 6 dígitos a tu correo. Escríbelo abajo para confirmar tu cuenta.',
    conta_codigo_label: 'Código de confirmación',
    conta_codigo_botao: 'Confirmar código',
    conta_reenviar: 'Reenviar código',
    lumina_subtitulo: 'La asistente exclusiva de Lumina Sancti — solo sobre santos, beatos, venerables, doctores y ángeles.',
    lumina_precisa_login: 'Para hablar con Lumina, entra en tu cuenta (es rápido y gratis).',
    lumina_placeholder: 'Pregunta a Lumina...',
    perfil_titulo: 'Mi perfil',
    perfil_salvar: 'Guardar cambios',
    perfil_zona_perigo: 'Eliminar cuenta',
    perfil_excluir_aviso: 'Esto elimina tu cuenta y todos los datos asociados, para siempre. No se puede deshacer.',
    perfil_excluir_botao: 'Eliminar mi cuenta',
    footer_fale_conosco: 'Contáctanos: <a href="mailto:suporte@luminasancti.com">suporte@luminasancti.com</a>',
    nav_compartilhar: 'Compartir el sitio',
    trilhas_titulo: 'Senderos de los Santos',
    trilhas_intro: 'Un sendero para cada santo. Completa las misiones para ganar Fe, mantener tu racha y conquistar la insignia y la medalla de la virtud de cada uno.',
    trilhas_insignias: 'Mis medallas',
    trilhas_ver_medalhas: 'Ver todas las medallas',
    ouvir_biografia: 'Escuchar la biografía',
    parar_leitura: 'Detener la lectura',
    fazer_trilha: 'Hacer el sendero de {santo}',
    perguntar_lumina: 'Preguntar a Lumina sobre {santo}',
    voltar: 'Volver',
    catalogo_interno_titulo: 'Catálogo de los Santos',
    nav_leitura: 'Lecturas del día',
    leitura_titulo: 'Lecturas del día',
    leitura_em_breve: 'Próximamente disponible.',
    conta_google: 'Continuar con Google',
    conta_ou_email: 'o con correo',
    conta_esqueci: 'Olvidé mi contraseña',
    conta_senha_dica: 'Al menos 8 caracteres, con letras y números.',
    conta_aceito: 'He leído y acepto los',
    conta_politica: 'Política de Privacidad',
    conta_termos: 'Términos de Uso',
    conta_e_a: 'y la',
    conta_maioridade: 'Declaro que tengo 18 años o más',
    conta_google_aviso: 'Al continuar con Google, declaras que tienes 18 años o más y aceptas los Términos de Uso y la Política de Privacidad.',
    conta_recuperar_desc: 'Escribe el correo de tu cuenta. Te enviaremos un código para crear una contraseña nueva.',
    conta_recuperar_botao: 'Enviar código',
    conta_voltar_entrar: 'Volver a Entrar',
    conta_nova_senha: 'Contraseña nueva',
    conta_nova_senha_botao: 'Guardar contraseña nueva',
    auth_titulo_entrar: 'Qué bueno tenerte aquí',
    auth_sub_entrar: 'Entra para guardar la Fe, las medallas y el progreso de toda la familia.',
    auth_titulo_cadastrar: 'Crea tu cuenta',
    auth_sub_cadastrar: 'Es gratis. Después solo crea los perfiles de la familia.',
    auth_titulo_codigo: 'Confirma tu correo',
    auth_sub_codigo: 'Falta solo un paso.',
    auth_titulo_recuperar: '¿Olvidaste la contraseña?',
    auth_sub_recuperar: 'Pasa. Vamos a resolverlo ahora.',
    auth_titulo_nova_senha: 'Crea una contraseña nueva',
    auth_sub_nova_senha: 'Usa el código que enviamos a tu correo.',
  },
};

const CHAVE_IDIOMA = 'lumina-sancti-idioma';
let idiomaAtual = 'pt';

const biografiasCarregadas = {};

function carregarBiografiasDoIdioma(codigo) {
  if (codigo === 'pt') return Promise.resolve();
  if (biografiasCarregadas[codigo]) return biografiasCarregadas[codigo];
  biografiasCarregadas[codigo] = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = `biografias-${codigo}.js`;
    script.onload = () => resolve();
    script.onerror = () => { delete biografiasCarregadas[codigo]; resolve(); };
    (document.head || document.body).appendChild(script);
  });
  return biografiasCarregadas[codigo];
}

function textoDoSanto(santo) {
  const todas = typeof window !== 'undefined' ? window.BIOGRAFIAS_TRADUZIDAS : null;
  const traducao = idiomaAtual !== 'pt' && todas && todas[idiomaAtual] ? todas[idiomaAtual][santo.id] : null;
  if (!traducao) {
    return { nome: santo.nome, resumo: santo.resumo, texto: santo.texto, traduzido: idiomaAtual === 'pt' };
  }
  return {
    nome: traducao.nome || santo.nome,
    resumo: traducao.resumo || santo.resumo,
    texto: traducao.texto || santo.texto,
    traduzido: true,
  };
}

function reaplicarTextosDosSantos() {
  if (typeof cardsGrid !== 'undefined' && cardsGrid) renderGrid(filtroAtual);
  renderSantoDoDia();
  const campoDoPadroeiro = document.getElementById('padroeiro-input');
  if (campoDoPadroeiro && typeof mostrarTemasDoPadroeiro === 'function') {
    mostrarTemasDoPadroeiro(campoDoPadroeiro);
    refazerBuscaDoPadroeiro(campoDoPadroeiro);
  }
  const detalhe = document.getElementById('view-detail');
  if (detalhe && detalhe.style.display === 'block' && bioArticle.dataset.santoId) showDetail(bioArticle.dataset.santoId);
}

function getIdiomaSalvo() {
  try {
    return localStorage.getItem(CHAVE_IDIOMA) || 'pt';
  } catch (e) {
    return 'pt';
  }
}

function aplicarIdioma(codigo) {
  if (!codigo || !TRADUCOES[codigo]) return;
  const dicionario = TRADUCOES[codigo];
  const idiomaAnterior = idiomaAtual;
  idiomaAtual = codigo;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const chave = el.dataset.i18n;
    if (dicionario[chave] !== undefined) {
      el.innerHTML = dicionario[chave];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const chave = el.dataset.i18nPlaceholder;
    if (dicionario[chave] !== undefined) {
      el.setAttribute('placeholder', dicionario[chave]);
    }
  });

  document.documentElement.lang = codigo === 'pt' ? 'pt-BR' : codigo;

  document.querySelectorAll('#idioma-menu .idioma-opcao, .side-idioma').forEach(btn => {
    btn.classList.toggle('idioma-ativa', btn.dataset.lang === codigo);
  });
  const botaoDoIdioma = document.getElementById('idioma-btn');
  const bandeiraAtual = document.querySelector(`#idioma-menu .idioma-opcao[data-lang="${codigo}"] .bandeira`);
  const htmlDaBandeira = bandeiraAtual && typeof bandeiraAtual.outerHTML === 'string' ? bandeiraAtual.outerHTML : '';
  if (botaoDoIdioma && htmlDaBandeira) {
    botaoDoIdioma.innerHTML = htmlDaBandeira.replace(/bandeira-(luz|recorte)-/g, 'bandeira-$1-topo-');
    botaoDoIdioma.classList.add('com-bandeira');
  }
  document.querySelectorAll('[data-idioma]').forEach(btn => {
    const ativa = btn.dataset.idioma === codigo;
    btn.classList.toggle('ativa', ativa);
    btn.setAttribute('aria-pressed', ativa ? 'true' : 'false');
  });

  try {
    localStorage.setItem(CHAVE_IDIOMA, codigo);
  } catch (e) {
  }

  if (codigo !== idiomaAnterior) {
    if (typeof aplicarIdiomaNasTelas === 'function') aplicarIdiomaNasTelas(codigo);
    const trilhasTraduzidas = typeof carregarTraducoesDasTrilhas === 'function' ? carregarTraducoesDasTrilhas(codigo) : null;
    Promise.all([carregarBiografiasDoIdioma(codigo), trilhasTraduzidas]).then(() => {
      reaplicarTextosDosSantos();
      if (typeof aoMudarIdiomaDasTrilhas === 'function') aoMudarIdiomaDasTrilhas();
    });
  }
  if (typeof atualizarSelosLiturgicos === 'function') atualizarSelosLiturgicos();
  atualizarTitulosDoLogin();
  atualizarBotaoVoltarDaBiografia();
}

function textoDaInterface(chave, valores) {
  const dicionario = TRADUCOES[idiomaAtual] || TRADUCOES.pt;
  const texto = dicionario[chave] !== undefined ? dicionario[chave] : TRADUCOES.pt[chave];
  if (!valores || typeof texto !== 'string') return texto;
  return texto.replace(/\{(\w+)\}/g, (marca, nome) => (valores[nome] !== undefined ? valores[nome] : marca));
}

function iniciarSeletorDeIdioma() {
  const botao = document.getElementById('idioma-btn');
  const menu = document.getElementById('idioma-menu');
  if (!botao || !menu) return;

  botao.addEventListener('click', (e) => {
    e.stopPropagation();
    const abrindo = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abrindo);
    botao.setAttribute('aria-expanded', abrindo ? 'true' : 'false');
  });

  menu.querySelectorAll('.idioma-opcao').forEach(opcao => {
    opcao.addEventListener('click', () => {
      aplicarIdioma(opcao.dataset.lang);
      menu.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', () => {
    menu.classList.remove('aberto');
    botao.setAttribute('aria-expanded', 'false');
  });

  document.querySelectorAll('.side-idioma').forEach(opcao => {
    opcao.addEventListener('click', () => aplicarIdioma(opcao.dataset.lang));
  });

  aplicarIdioma(getIdiomaSalvo());
}

const SUPABASE_URL = 'https://upvualhciytwypmwtpye.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_l0gk1FiRoSUuuMLjylGsmQ_P5llyDPM';

const LOGIN_COM_GOOGLE_ATIVO = true;

const TURNSTILE_SITE_KEY = '';

const supabaseCliente = (SUPABASE_URL.includes('SEU-PROJETO') || SUPABASE_ANON_KEY.includes('SUA-CHAVE') || !window.supabase)
  ? null
  : window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

let sessaoAtual = null;
let promessaDaSessaoDoAparelho = null;

function marcarVistaAtiva() {
  const ativa = document.querySelector('.view.active');
  if (ativa && document.body.dataset.vista !== ativa.id) document.body.dataset.vista = ativa.id;
}

(() => {
  if (typeof MutationObserver !== 'function') return;
  const observador = new MutationObserver(marcarVistaAtiva);
  document.querySelectorAll('.view').forEach((vista) => observador.observe(vista, { attributes: true, attributeFilter: ['class'] }));
  marcarVistaAtiva();
})();

if (supabaseCliente && supabaseCliente.auth && typeof supabaseCliente.auth.signOut === 'function') {
  const sairDeVerdade = supabaseCliente.auth.signOut.bind(supabaseCliente.auth);
  supabaseCliente.auth.signOut = (...opcoes) => {
    window.__saidaPedida = true;
    return sairDeVerdade(...opcoes);
  };
}

function esperarSessaoDoAparelho(limite) {
  return new Promise((resolver) => {
    let terminou = false;
    let inscricao = null;
    let relogio = null;
    let prazo = null;
    let tentar = null;
    const terminar = (sessao) => {
      if (terminou) return;
      terminou = true;
      clearInterval(relogio);
      clearTimeout(prazo);
      if (tentar) window.removeEventListener('online', tentar);
      if (inscricao) inscricao.unsubscribe();
      resolver(sessao || null);
    };
    const resposta = supabaseCliente.auth.onAuthStateChange((evento, sessao) => {
      if (sessao) terminar(sessao);
      else if (evento === 'SIGNED_OUT') terminar(null);
    });
    inscricao = resposta && resposta.data ? resposta.data.subscription : null;
    tentar = () => {
      if (terminou || (typeof navigator !== 'undefined' && navigator.onLine === false)) return;
      try {
        supabaseCliente.auth.refreshSession()
          .then(({ data }) => { if (data && data.session) terminar(data.session); })
          .catch(() => {});
      } catch (e) {
        terminar(null);
      }
    };
    relogio = setInterval(tentar, 4000);
    prazo = setTimeout(() => terminar(null), limite);
    window.addEventListener('online', tentar);
    tentar();
  });
}

async function loginAindaValeNoAparelho() {
  if (!supabaseCliente) return false;
  try {
    const { data } = await supabaseCliente.auth.refreshSession();
    if (data && data.session) {
      sessaoAtual = data.session;
      return true;
    }
  } catch (e) {
  }
  try {
    const { data } = await supabaseCliente.auth.getSession();
    return !!(data && data.session);
  } catch (e) {
    return true;
  }
}

function sessaoConfirmadaDoAparelho() {
  if (!supabaseCliente) return Promise.resolve(null);
  if (!promessaDaSessaoDoAparelho) {
    promessaDaSessaoDoAparelho = supabaseCliente.auth.getSession()
      .then(({ data }) => {
        if (data && data.session) return data.session;
        if (typeof temSessaoGuardada === 'function' && temSessaoGuardada()) return esperarSessaoDoAparelho(20000);
        return null;
      })
      .catch(() => null);
  }
  return promessaDaSessaoDoAparelho;
}

function guardarDadosDoSiteNoAparelho() {
  try {
    if (!navigator.storage || !navigator.storage.persist) return;
    const instalado = typeof appJaInstalado === 'function' && appJaInstalado();
    const comAvisos = typeof Notification !== 'undefined' && Notification.permission === 'granted';
    const pedeSemPerguntar = !/Firefox\//.test(navigator.userAgent || '');
    if (!instalado && !comAvisos && !pedeSemPerguntar) return;
    navigator.storage.persisted().then((jaGuardado) => { if (!jaGuardado) navigator.storage.persist(); }).catch(() => {});
  } catch (e) {
  }
}

async function iniciarAutenticacao() {
  if (!supabaseCliente) return;

  sessaoAtual = await sessaoConfirmadaDoAparelho();
  atualizarInterfaceDeConta();
  verificarCadastroCompleto();
  if (sessaoAtual) guardarDadosDoSiteNoAparelho();
  mostrarContasSalvas();
  if (sessaoAtual) lembrarConta(sessaoAtual);
  conferirAparelho();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) conferirAparelho();
  });

  supabaseCliente.auth.onAuthStateChange((evento, sessao) => {
    if (evento === 'SIGNED_OUT' && sessaoAtual && !window.__saidaPedida && typeof enviarErroDoSite === 'function') enviarErroDoSite('Saiu da conta sem pedir', 'sessao');
    if (evento === 'SIGNED_IN') window.__saidaPedida = false;
    sessaoAtual = sessao;
    atualizarInterfaceDeConta();
    verificarCadastroCompleto();
    if (sessao && evento === 'SIGNED_IN') {
      guardarDadosDoSiteNoAparelho();
      lembrarConta(sessao);
      setTimeout(conferirAparelho, 0);
    }
  });
}

const CHAVE_INSTALACAO = 'lumina-sancti-instalacao';

function idDaInstalacao() {
  try {
    let id = localStorage.getItem(CHAVE_INSTALACAO);
    if (!id || id.length < 16) {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      id = 'web-' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
      localStorage.setItem(CHAVE_INSTALACAO, id);
    }
    return id;
  } catch (e) {
    return 'web-' + Date.now().toString(16) + Math.random().toString(16).slice(2, 14);
  }
}

const CHAVE_CONTAS_SALVAS = 'lumina-sancti-contas';
let conferenciaDoAparelho = { quem: null, quando: 0 };

function contasSalvas() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE_CONTAS_SALVAS) || '[]');
    return Array.isArray(lista) ? lista.filter((c) => c && typeof c.email === 'string').slice(0, 5) : [];
  } catch (e) {
    return [];
  }
}

function guardarContasSalvas(lista) {
  try {
    localStorage.setItem(CHAVE_CONTAS_SALVAS, JSON.stringify(lista.slice(0, 5)));
  } catch (e) {
  }
}

function lembrarConta(sessao) {
  const usuario = sessao && sessao.user;
  if (!usuario || !usuario.email) return;
  const dados = usuario.user_metadata || {};
  const nome = String(dados.nome || dados.full_name || dados.name || '').slice(0, 60);
  guardarContasSalvas([{ email: usuario.email, nome }, ...contasSalvas().filter((c) => c.email !== usuario.email)]);
  mostrarContasSalvas();
}

function esquecerConta(email) {
  guardarContasSalvas(contasSalvas().filter((c) => c.email !== email));
  mostrarContasSalvas();
}

function mostrarContasSalvas() {
  const formulario = document.getElementById('auth-form-entrar');
  if (!formulario) return;
  let caixa = document.getElementById('contas-salvas');
  if (!caixa) {
    caixa = document.createElement('div');
    caixa.id = 'contas-salvas';
    caixa.className = 'contas-salvas';
    formulario.prepend(caixa);
    caixa.addEventListener('click', (evento) => {
      const tirar = evento.target.closest('[data-esquecer]');
      if (tirar) {
        esquecerConta(tirar.dataset.esquecer);
        return;
      }
      const usar = evento.target.closest('[data-usar]');
      if (!usar) return;
      document.getElementById('entrar-email').value = usar.dataset.usar;
      document.getElementById('entrar-senha').focus();
    });
  }
  const lista = contasSalvas();
  caixa.hidden = !lista.length;
  caixa.textContent = '';
  if (!lista.length) return;
  const titulo = document.createElement('p');
  titulo.textContent = 'Contas neste aparelho';
  caixa.appendChild(titulo);
  lista.forEach((conta) => {
    const linha = document.createElement('div');
    linha.className = 'conta-salva';
    const usar = document.createElement('button');
    usar.type = 'button';
    usar.className = 'conta-salva-usar';
    usar.dataset.usar = conta.email;
    usar.setAttribute('translate', 'no');
    const letra = document.createElement('i');
    letra.textContent = (conta.nome || conta.email).charAt(0).toUpperCase();
    const textos = document.createElement('span');
    const nome = document.createElement('strong');
    nome.textContent = conta.nome || conta.email;
    textos.appendChild(nome);
    if (conta.nome) {
      const email = document.createElement('small');
      email.textContent = conta.email;
      textos.appendChild(email);
    }
    usar.append(letra, textos);
    const tirar = document.createElement('button');
    tirar.type = 'button';
    tirar.className = 'conta-salva-tirar';
    tirar.dataset.esquecer = conta.email;
    tirar.setAttribute('aria-label', 'Esquecer esta conta');
    tirar.textContent = '×';
    linha.append(usar, tirar);
    caixa.appendChild(linha);
  });
}

function mostrarAparelhoBloqueado(dados) {
  let tela = document.getElementById('aparelho-bloqueado');
  if (!tela) {
    tela = document.createElement('div');
    tela.id = 'aparelho-bloqueado';
    tela.className = 'aparelho-bloqueado';
    tela.setAttribute('role', 'alertdialog');
    document.body.appendChild(tela);
  }
  tela.textContent = '';
  const caixa = document.createElement('div');
  const linha = (etiqueta, texto) => {
    const item = document.createElement(etiqueta);
    item.textContent = texto;
    caixa.appendChild(item);
  };
  linha('h2', 'Este aparelho foi bloqueado');
  linha('p', 'A equipe do Lumina Sancti bloqueou o acesso neste aparelho.');
  if (dados.motivo) linha('p', tr('Motivo: {motivo}', { motivo: dados.motivo }));
  if (dados.fim) linha('p', tr('Vale até {data}.', { data: new Date(dados.fim).toLocaleDateString() }));
  linha('p', 'Se achar que foi um engano, escreva para suporte@luminasancti.com.');
  tela.appendChild(caixa);
}

async function conferirAparelho(forcar) {
  if (!supabaseCliente) return false;
  const quem = (sessaoAtual && sessaoAtual.user && sessaoAtual.user.id) || 'visitante';
  if (!forcar && conferenciaDoAparelho.quem === quem && Date.now() - conferenciaDoAparelho.quando < 600000) return false;
  conferenciaDoAparelho = { quem, quando: Date.now() };
  try {
    const { data, error } = await supabaseCliente.rpc('aparelho_conferir', { _install_id: idDaInstalacao() });
    if (error || !data) return false;
    if (!data.banido) {
      const tela = document.getElementById('aparelho-bloqueado');
      if (tela) tela.remove();
      return false;
    }
    mostrarAparelhoBloqueado(data);
    window.__saidaPedida = true;
    try {
      await supabaseCliente.auth.signOut({ scope: 'local' });
    } catch (e) {
    }
    return true;
  } catch (e) {
    return false;
  }
}

async function aparelhoJaTemConta(instalacao) {
  try {
    const { data, error } = await supabaseCliente.rpc('install_status', { _install_id: instalacao });
    if (error) return false;
    return data === 'claimed';
  } catch (e) {
    return false;
  }
}

async function entrarComGoogle() {
  const feedback = document.getElementById('auth-feedback');
  if (!supabaseCliente) {
    if (feedback) feedback.textContent = 'Contas ainda não configuradas neste site.';
    return;
  }
  if (typeof guardarUltimoAcesso === 'function') guardarUltimoAcesso('google');
  const { error } = await supabaseCliente.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin + window.location.pathname,
      queryParams: { prompt: 'select_account' },
    },
  });
  if (error && feedback) feedback.textContent = 'Não foi possível abrir o login do Google agora.';
}

function avisarErroDoGoogle() {
  const endereco = `${window.location.search || ''}&${(window.location.hash || '').replace(/^#/, '')}`;
  if (!/error_description=|error=/.test(endereco)) return;
  if (typeof irParaLogin === 'function') irParaLogin();
  const feedback = document.getElementById('auth-feedback');
  if (feedback) {
    feedback.textContent = 'Não foi possível entrar com o Google agora. Crie sua conta com e-mail e senha, ou tente de novo mais tarde.';
  }
  try { history.replaceState(null, '', window.location.pathname); } catch (e) {  }
}

function cadastroCompleto(usuario) {
  if (!usuario) return true;
  const dados = usuario.user_metadata || {};
  if (dados.cadastro_completo === true) return true;
  const provedor = usuario.app_metadata && usuario.app_metadata.provider;
  return provedor === 'email' && !!dados.nome;
}

function verificarCadastroCompleto() {
  if (!sessaoAtual || cadastroCompleto(sessaoAtual.user)) return;
  const campo = document.getElementById('completar-nome');
  const feedback = document.getElementById('completar-feedback');
  if (campo) campo.value = '';
  if (feedback) feedback.textContent = '';
  mudarDeView('view-completar');
}

async function concluirCadastro(evento) {
  evento.preventDefault();
  const nome = document.getElementById('completar-nome').value.trim();
  const feedback = document.getElementById('completar-feedback');
  if (nome.length < 2) {
    feedback.textContent = 'Digite o seu nome.';
    return;
  }
  feedback.textContent = 'Salvando...';
  const { error } = await supabaseCliente.auth.updateUser({ data: { nome, cadastro_completo: true } });
  if (error) {
    feedback.textContent = 'Não foi possível salvar agora. Tente de novo.';
    return;
  }
  feedback.textContent = '';
  enviarEmailDeBoasVindas();
  irDepoisDeEntrar();
}

async function usarOutraConta() {
  if (supabaseCliente) await supabaseCliente.auth.signOut({ scope: 'local' });
  irParaLogin();
}

function atualizarInterfaceDeConta() {
  const logado = !!sessaoAtual;
  const infantil = logado && document.body.classList.contains('modo-kids');
  const mostrar = (id, visivel) => {
    const botao = document.getElementById(id);
    if (botao) botao.style.display = visivel ? '' : 'none';
  };
  mostrar('conta-menu-entrar', !logado);
  mostrar('conta-menu-perfil', logado && !infantil);
  mostrar('conta-menu-sair', logado && !infantil);
  mostrar('conta-menu-perfis', logado && !infantil);
  mostrar('conta-menu-config-perfis', logado && !infantil);
  mostrar('conta-menu-sair-kids', infantil);
  preencherCabecaDoMenuDaConta(logado && !infantil);

  const precisaLogin = document.getElementById('lumina-precisa-login');
  const chatArea = document.getElementById('lumina-chat-area');
  if (precisaLogin && chatArea) {
    precisaLogin.style.display = logado ? 'none' : 'block';
    chatArea.style.display = logado ? '' : 'none';
    const botaoDasConversas = document.getElementById('lumina-conversas');
    if (botaoDasConversas) botaoDasConversas.hidden = !logado;
  }
}

function mudarDeView(idNovaView, opcoes) {
  if (typeof paginaSoParaAdultos === 'function' && paginaSoParaAdultos(idNovaView)) return;
  if (typeof limparPecasArrastadas === 'function') limparPecasArrastadas();
  if (typeof atualizarMusicaDosJogos === 'function') atualizarMusicaDosJogos(idNovaView);
  if (typeof paginaBloqueadaPelaSuspensao === 'function' && paginaBloqueadaPelaSuspensao(idNovaView)) return;
  if (idNovaView === 'view-home' && typeof avisarFestaDosSantosPessoais === 'function') setTimeout(avisarFestaDosSantosPessoais, 1800);
  if (idNovaView === 'view-home' && typeof desenharAdventoNoInicio === 'function') desenharAdventoNoInicio();
  if (idNovaView === 'view-home' && typeof desenharDevocoesNoInicio === 'function') desenharDevocoesNoInicio();
  if (idNovaView === 'view-home' && typeof desenharRetrospectivaNoInicio === 'function') desenharRetrospectivaNoInicio();
  if (idNovaView !== 'view-dormir' && typeof pararHistoriaParaDormir === 'function') pararHistoriaParaDormir();
  if (idNovaView !== 'view-exame' && typeof marcasDoExame !== 'undefined') { marcasDoExame = new Set(); const exame = document.getElementById('exame-conteudo'); if (exame) setTimeout(() => { if (!document.getElementById('view-exame').classList.contains('active')) exame.innerHTML = ''; }, 400); }
  const todasAsViews = Array.from(document.querySelectorAll('.view[id]')).map((v) => v.id);
  const viewAtual = todasAsViews.map(id => document.getElementById(id)).find(v => v && v.classList.contains('active'));
  if (idNovaView !== 'view-licao' && typeof pararVozInfantil === 'function') pararVozInfantil(false);
  if (idNovaView !== 'view-cursos' && typeof pararVideoDoCurso === 'function') pararVideoDoCurso();
  const catalogoInterno = idNovaView === 'view-home' && Boolean(opcoes && opcoes.catalogoInterno);

  const trocar = () => {
    todasAsViews.forEach(id => {
      const v = document.getElementById(id);
      if (v) v.style.display = 'none';
    });
    document.body.classList.toggle('catalogo-interno', catalogoInterno);
    if (typeof aplicarTemaDaPagina === 'function') aplicarTemaDaPagina(idNovaView);
    if (typeof atualizarBarraDoApp === 'function') atualizarBarraDoApp(idNovaView);
    fundoDoLogin(idNovaView);
    const proxima = document.getElementById(idNovaView);
    if (proxima) {
      proxima.style.display = 'block';
      setTimeout(() => proxima.classList.add('active'), 20);
    }
    setTimeout(conferirMarcaDoTopo, 60);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (viewAtual) {
    viewAtual.classList.remove('active');
    setTimeout(trocar, 250);
  } else {
    trocar();
  }
}

function fundoDoLogin(idDaView) {
  [['view-auth', 'auth-video'], ['view-perfis', 'perfis-video']].forEach(([idDaTela, idDoVideo]) => {
    const video = document.getElementById(idDoVideo);
    if (!video || typeof video.play !== 'function') return;
    if (idDaView !== idDaTela) {
      if (!video.paused) video.pause();
      return;
    }
    tocarVideoDeFundo(video);
  });
}

async function mostrarVersaoDoApp() {
  const lugar = document.getElementById('meu-perfil-versao');
  if (!lugar || typeof caches === 'undefined') return;
  try {
    const nomes = await caches.keys();
    const numero = (n) => n.replace('lumina-sancti-', '').split('.').map(Number);
    const nome = nomes.filter((n) => /^lumina-sancti-\d+\.\d+\.\d+$/.test(n)).sort((a, b) => { const x = numero(a); const y = numero(b); return (y[0] - x[0]) || (y[1] - x[1]) || (y[2] - x[2]); })[0];
    if (nome) lugar.textContent = `Lumina Sancti · ${typeof tr === 'function' ? tr('versão') : 'versão'} ${nome.replace('lumina-sancti-', '')}`;
  } catch (e) {
  }
}

function tocarVideoDeFundo(video) {
  if (document.body.classList.contains('app-novo') && video.id === 'perfis-video') return;
  const semMovimento = (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('menos-movimento');
  const economia = navigator.connection && navigator.connection.saveData;
  const toca = typeof video.canPlayType === 'function' && video.canPlayType('video/webm; codecs="vp9"');
  if (semMovimento || economia || !toca) return;
  if (!video.dataset.ligado) {
    video.dataset.ligado = '1';
    video.addEventListener('playing', () => video.classList.add('tocando'));
    video.src = window.matchMedia('(max-width: 900px)').matches ? 'fundo-login-pequeno.webm' : 'fundo-login.webm';
  }
  const tocando = video.play();
  if (tocando && typeof tocando.catch === 'function') tocando.catch(() => {});
}

async function cadastrosFechados() {
  try {
    const { data, error } = await supabaseCliente.from('app_config').select('value').eq('key', 'cadastros_abertos').maybeSingle();
    return !error && data && data.value === false;
  } catch (e) {
    return false;
  }
}

function irParaLogin() {
  mostrarFormularioDeLogin('entrar');
  if (typeof abrirEntradaDoLogin === 'function') abrirEntradaDoLogin();
  mudarDeView('view-auth');
}

let voltarDaPrivacidadePara = 'view-home';

const DOMINIOS_DE_EMAIL_DESCARTAVEL = ['mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org', 'sharklasers.com', 'grr.la', '10minutemail.com', '10minutemail.net', 'temp-mail.org', 'tempmail.com', 'tempmail.net', 'tempmailo.com', 'temp-mail.io', 'tempmail.dev', 'yopmail.com', 'yopmail.fr', 'yopmail.net', 'getnada.com', 'nada.email', 'dispostable.com', 'trashmail.com', 'trashmail.de', 'trashmail.net', 'maildrop.cc', 'mailnesia.com', 'mintemail.com', 'mohmal.com', 'emailondeck.com', 'fakeinbox.com', 'throwawaymail.com', 'mytemp.email', 'tempinbox.com', 'mailcatch.com', 'spamgourmet.com', 'mailpoof.com', 'burnermail.io', 'moakt.com', 'tmail.ws', 'tmpmail.org', 'tmpmail.net', 'emailfake.com', 'fakemail.net', 'luxusmail.org', 'inboxkitten.com', 'mail.tm', 'mail.gw', 'tempm.com', 'linshiyouxiang.net', 'disposablemail.com', 'byom.de', 'mailforspam.com', 'spambox.us', 'jetable.org', 'tempr.email', 'discard.email', 'cs.email', 'email-temp.com', 'correotemporal.org', 'emailtemporal.org', 'tempail.com', 'minuteinbox.com'];

function emailDescartavel(email) {
  const dominio = String(email || '').split('@')[1] || '';
  const d = dominio.trim().toLowerCase();
  return !!d && DOMINIOS_DE_EMAIL_DESCARTAVEL.some((x) => d === x || d.endsWith(`.${x}`));
}

function abrirPrivacidade() {
  const atual = typeof idDaPaginaVisivel === 'function' ? idDaPaginaVisivel() : null;
  voltarDaPrivacidadePara = atual && atual !== 'view-privacidade' ? atual : 'view-home';
  mudarDeView('view-privacidade');
}

let voltarDosTermosPara = 'view-home';

function abrirTermosDaAssinatura() {
  const atual = typeof idDaPaginaVisivel === 'function' ? idDaPaginaVisivel() : null;
  voltarDosTermosPara = atual && atual !== 'view-termos' ? atual : 'view-home';
  mudarDeView('view-termos');
}

const widgetsDoCaptcha = {};

function captchaLigado() {
  return Boolean(TURNSTILE_SITE_KEY);
}

function desenharCaptcha(area) {
  if (!window.turnstile || widgetsDoCaptcha[area.dataset.captcha] !== undefined) return;
  widgetsDoCaptcha[area.dataset.captcha] = window.turnstile.render(area, {
    sitekey: TURNSTILE_SITE_KEY,
    theme: 'dark',
    language: idiomaAtual === 'pt' ? 'pt-br' : idiomaAtual,
    callback: (token) => { area.dataset.token = token; },
    'expired-callback': () => { delete area.dataset.token; },
    'error-callback': () => { delete area.dataset.token; },
  });
}

function carregarCaptcha() {
  if (!captchaLigado()) return;
  if (window.turnstile) {
    document.querySelectorAll('.auth-captcha').forEach(desenharCaptcha);
    return;
  }
  if (window.__captchaCarregando) return;
  window.__captchaCarregando = true;
  window.aoCarregarCaptcha = () => document.querySelectorAll('.auth-captcha').forEach(desenharCaptcha);
  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=aoCarregarCaptcha';
  script.async = true;
  document.head.appendChild(script);
}

function tokenDoCaptcha(nome) {
  if (!captchaLigado()) return undefined;
  const area = document.querySelector(`.auth-captcha[data-captcha="${nome}"]`);
  return area && area.dataset.token ? area.dataset.token : null;
}

function renovarCaptcha(nome) {
  if (!captchaLigado() || !window.turnstile) return;
  const area = document.querySelector(`.auth-captcha[data-captcha="${nome}"]`);
  if (area) delete area.dataset.token;
  if (widgetsDoCaptcha[nome] !== undefined) window.turnstile.reset(widgetsDoCaptcha[nome]);
}

function avisoDeLogin(texto, tipo) {
  const feedback = document.getElementById('auth-feedback');
  if (!feedback) return;
  feedback.textContent = texto || '';
  feedback.classList.toggle('erro', tipo === 'erro');
  feedback.classList.toggle('certo', tipo === 'certo');
}

const FORMULARIOS_DE_LOGIN = {
  entrar: 'auth-form-entrar',
  cadastrar: 'auth-form-cadastrar',
  codigo: 'auth-form-codigo',
  recuperar: 'auth-form-recuperar',
  'nova-senha': 'auth-form-nova-senha',
};

let formularioDeLoginAtual = 'entrar';

function atualizarTitulosDoLogin() {
  const chave = formularioDeLoginAtual.replace('-', '_');
  const titulo = document.getElementById('auth-titulo');
  const subtitulo = document.getElementById('auth-subtitulo');
  if (titulo) titulo.textContent = textoDaInterface(`auth_titulo_${chave}`);
  if (subtitulo) subtitulo.textContent = textoDaInterface(`auth_sub_${chave}`);
}

function mostrarFormularioDeLogin(nome) {
  formularioDeLoginAtual = nome;
  const telaDeEntrada = document.getElementById('view-auth');
  if (telaDeEntrada) telaDeEntrada.classList.remove('entrada-aberta');
  Object.entries(FORMULARIOS_DE_LOGIN).forEach(([chave, id]) => {
    const formulario = document.getElementById(id);
    if (formulario) formulario.style.display = chave === nome ? 'flex' : 'none';
  });
  const comAbas = nome === 'entrar' || nome === 'cadastrar';
  const abas = document.getElementById('auth-tabs');
  if (abas) abas.style.display = comAbas ? '' : 'none';
  ['auth-google', 'auth-google-aviso', 'auth-divisor'].forEach((id) => {
    const elemento = document.getElementById(id);
    if (elemento) elemento.style.display = comAbas && LOGIN_COM_GOOGLE_ATIVO ? '' : 'none';
  });
  const abaEntrar = document.getElementById('auth-tab-entrar');
  const abaCadastrar = document.getElementById('auth-tab-cadastrar');
  if (abaEntrar) abaEntrar.classList.toggle('active', nome === 'entrar');
  if (abaCadastrar) abaCadastrar.classList.toggle('active', nome === 'cadastrar');
  atualizarTitulosDoLogin();
  avisoDeLogin('');
  carregarCaptcha();
}

function ligarBotoesDeMostrarSenha() {
  document.querySelectorAll('.auth-olho').forEach((botao) => {
    botao.addEventListener('click', () => {
      const campo = document.getElementById(botao.dataset.alvo);
      if (!campo) return;
      const mostrando = campo.type === 'text';
      campo.type = mostrando ? 'password' : 'text';
      botao.setAttribute('aria-pressed', mostrando ? 'false' : 'true');
      botao.setAttribute('aria-label', mostrando ? 'Mostrar senha' : 'Esconder senha');
    });
  });
}

async function confirmarCodigoDeCadastro(email, codigo) {
  let { error } = await supabaseCliente.auth.verifyOtp({ email, token: codigo, type: 'email' });
  if (error) {
    ({ error } = await supabaseCliente.auth.verifyOtp({ email, token: codigo, type: 'signup' }));
  }
  return error;
}

async function enviarEmailDeBoasVindas() {
  try {
    if (!supabaseCliente) return;
    const { data } = await supabaseCliente.auth.getSession();
    const token = data.session && data.session.access_token;
    if (!token) return;
    await fetch(`${SUPABASE_URL}/functions/v1/enviar-boas-vindas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    });
  } catch (e) {
  }
}

function irDepoisDeEntrar() {
  if (typeof aposEntrarNaConta === 'function') aposEntrarNaConta();
  else mudarDeView('view-home');
}

let emailAguardandoConfirmacao = '';

let emailDaSenhaNova = '';

function iniciarPaginaDeAutenticacao() {
  const abaEntrar = document.getElementById('auth-tab-entrar');
  const abaCadastrar = document.getElementById('auth-tab-cadastrar');
  const formEntrar = document.getElementById('auth-form-entrar');
  const formCadastrar = document.getElementById('auth-form-cadastrar');
  const formCodigo = document.getElementById('auth-form-codigo');
  const formRecuperar = document.getElementById('auth-form-recuperar');
  const formNovaSenha = document.getElementById('auth-form-nova-senha');
  if (!abaEntrar) return;

  ligarBotoesDeMostrarSenha();
  abaEntrar.addEventListener('click', () => mostrarFormularioDeLogin('entrar'));
  abaCadastrar.addEventListener('click', () => mostrarFormularioDeLogin('cadastrar'));
  document.querySelectorAll('.auth-voltar-entrar').forEach((b) => b.addEventListener('click', () => mostrarFormularioDeLogin('entrar')));

  const esqueci = document.getElementById('auth-esqueci');
  if (esqueci) esqueci.addEventListener('click', () => {
    const email = document.getElementById('entrar-email').value.trim();
    mostrarFormularioDeLogin('recuperar');
    document.getElementById('recuperar-email').value = email;
  });

  const verPrivacidade = document.getElementById('auth-ver-privacidade');
  if (verPrivacidade) verPrivacidade.addEventListener('click', abrirPrivacidade);
  const verTermos = document.getElementById('auth-ver-termos');
  if (verTermos) verTermos.addEventListener('click', abrirTermosDaAssinatura);

  formEntrar.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!supabaseCliente) { avisoDeLogin('Contas ainda não configuradas neste site.', 'erro'); return; }
    const email = document.getElementById('entrar-email').value.trim();
    const senha = document.getElementById('entrar-senha').value;
    const captchaToken = tokenDoCaptcha('entrar');
    if (captchaToken === null) { avisoDeLogin('Confirme que você não é um robô.', 'erro'); return; }
    avisoDeLogin('Entrando...');
    const { error } = await supabaseCliente.auth.signInWithPassword({ email, password: senha, options: { captchaToken } });
    renovarCaptcha('entrar');
    if (error) {
      if (/not confirmed/i.test(String(error.message || ''))) {
        emailAguardandoConfirmacao = email;
        mostrarFormularioDeLogin('codigo');
        document.getElementById('codigo-confirmacao').value = '';
        avisoDeLogin('Seu e-mail ainda não foi confirmado. Digite o código que enviamos, ou peça outro.', 'erro');
        return;
      }
      avisoDeLogin('E-mail ou senha incorretos.', 'erro');
      return;
    }
    avisoDeLogin('');
    if (typeof guardarUltimoAcesso === 'function') guardarUltimoAcesso('email');
    irDepoisDeEntrar();
  });

  formCadastrar.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!supabaseCliente) { avisoDeLogin('Contas ainda não configuradas neste site.', 'erro'); return; }
    const nome = document.getElementById('cadastrar-nome').value.trim();
    const email = document.getElementById('cadastrar-email').value.trim();
    const senha = document.getElementById('cadastrar-senha').value;
    const aceitou = document.getElementById('cadastrar-aceite').checked;
    const maior = document.getElementById('cadastrar-maioridade') ? document.getElementById('cadastrar-maioridade').checked : true;
    if (nome.length < 2) { avisoDeLogin('Digite o seu nome.', 'erro'); return; }
    if (senha.length < 8) { avisoDeLogin('A senha precisa ter pelo menos 8 caracteres.', 'erro'); return; }
    if (!/[A-Za-zÀ-ÿ]/.test(senha) || !/[0-9]/.test(senha)) { avisoDeLogin('A senha precisa ter pelo menos uma letra e um número.', 'erro'); return; }
    if (emailDescartavel(email)) { avisoDeLogin('Use um e-mail permanente. E-mails temporários não são aceitos.', 'erro'); return; }
    if (!aceitou) { avisoDeLogin('Para criar a conta, marque que leu e aceita os Termos de Uso e a Política de Privacidade.', 'erro'); return; }
    if (!maior) { avisoDeLogin('A conta só pode ser criada por quem tem 18 anos ou mais. As crianças usam os perfis infantis criados pelos pais.', 'erro'); return; }
    const captchaToken = tokenDoCaptcha('cadastrar');
    if (captchaToken === null) { avisoDeLogin('Confirme que você não é um robô.', 'erro'); return; }
    avisoDeLogin('Criando sua conta...');
    if (await cadastrosFechados()) {
      avisoDeLogin('Os cadastros novos estão pausados por alguns minutos. Tente de novo mais tarde.', 'erro');
      return;
    }
    const instalacao = idDaInstalacao();
    if (await conferirAparelho(true)) return;
    if (await aparelhoJaTemConta(instalacao)) {
      avisoDeLogin('Este aparelho já tem uma conta do Lumina Sancti. Entre com ela na aba Entrar.', 'erro');
      return;
    }
    const { data, error } = await supabaseCliente.auth.signUp({
      email,
      password: senha,
      options: {
        data: { nome, cadastro_completo: true, install_id: instalacao, locale: 'pt-BR', privacidade_aceita_em: new Date().toISOString(), termos_aceitos_em: new Date().toISOString(), maioridade_declarada_em: new Date().toISOString() },
        captchaToken,
      },
    });
    renovarCaptcha('cadastrar');
    if (error) {
      const mensagem = String(error.message || '');
      avisoDeLogin(mensagem.includes('already registered')
        ? 'Esse e-mail já tem uma conta. Entre na aba Entrar.'
        : /password/i.test(mensagem)
          ? 'Essa senha é fraca ou já apareceu em vazamentos de dados. Escolha outra.'
          : mensagem.includes('Database error')
            ? 'Não foi possível criar a conta neste aparelho. Se você já tem uma conta, entre com ela na aba Entrar.'
            : 'Não foi possível criar a conta. Tente de novo.', 'erro');
      return;
    }
    if (data.session) {
      avisoDeLogin('');
      enviarEmailDeBoasVindas();
      irDepoisDeEntrar();
    } else {
      emailAguardandoConfirmacao = email;
      mostrarFormularioDeLogin('codigo');
      document.getElementById('codigo-confirmacao').value = '';
      avisoDeLogin(tr('Enviamos um código para {email}. Confira sua caixa de entrada (e o spam, só por garantia).', { email }), 'certo');
    }
  });

  async function confirmarCodigo() {
    if (!supabaseCliente || !emailAguardandoConfirmacao) return;
    const codigo = document.getElementById('codigo-confirmacao').value.trim();
    avisoDeLogin('Confirmando...');
    const erro = await confirmarCodigoDeCadastro(emailAguardandoConfirmacao, codigo);
    if (erro) {
      avisoDeLogin('Código incorreto ou expirado. Confira e tente de novo, ou peça um novo código.', 'erro');
      return;
    }
    avisoDeLogin('');
    emailAguardandoConfirmacao = '';
    enviarEmailDeBoasVindas();
    irDepoisDeEntrar();
  }

  formCodigo.addEventListener('submit', (e) => {
    e.preventDefault();
    confirmarCodigo();
  });
  document.getElementById('codigo-confirmacao').addEventListener('input', (e) => {
    const campo = e.target;
    campo.value = campo.value.replace(/\D/g, '').slice(0, 6);
    if (campo.value.length === 6) confirmarCodigo();
  });

  const btnReenviar = document.getElementById('reenviar-codigo-btn');
  if (btnReenviar) {
    btnReenviar.addEventListener('click', async () => {
      if (!emailAguardandoConfirmacao) return;
      avisoDeLogin('Enviando novo código...');
      const { error } = await supabaseCliente.auth.resend({ type: 'signup', email: emailAguardandoConfirmacao });
      avisoDeLogin(error ? 'Não foi possível reenviar agora. Tente novamente em instantes.' : 'Novo código enviado!', error ? 'erro' : 'certo');
    });
  }

  formRecuperar.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!supabaseCliente) { avisoDeLogin('Contas ainda não configuradas neste site.', 'erro'); return; }
    const email = document.getElementById('recuperar-email').value.trim();
    const captchaToken = tokenDoCaptcha('recuperar');
    if (captchaToken === null) { avisoDeLogin('Confirme que você não é um robô.', 'erro'); return; }
    avisoDeLogin('Enviando código...');
    const { error } = await supabaseCliente.auth.resetPasswordForEmail(email, { captchaToken });
    renovarCaptcha('recuperar');
    if (error) {
      avisoDeLogin('Não foi possível enviar o código agora. Espere um pouco e tente de novo.', 'erro');
      return;
    }
    emailDaSenhaNova = email;
    mostrarFormularioDeLogin('nova-senha');
    document.getElementById('recuperar-codigo').value = '';
    document.getElementById('nova-senha').value = '';
    document.getElementById('nova-senha-desc').textContent = tr('Se existir uma conta com {email}, enviamos um código de 6 números para ele. Digite o código e a senha nova.', { email });
  });

  formNovaSenha.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!supabaseCliente || !emailDaSenhaNova) return;
    const codigo = document.getElementById('recuperar-codigo').value.trim();
    const senha = document.getElementById('nova-senha').value;
    if (senha.length < 8) { avisoDeLogin('A senha precisa ter pelo menos 8 caracteres.', 'erro'); return; }
    if (!/[A-Za-zÀ-ÿ]/.test(senha) || !/[0-9]/.test(senha)) { avisoDeLogin('A senha precisa ter pelo menos uma letra e um número.', 'erro'); return; }
    avisoDeLogin('Conferindo o código...');
    const { error: erroCodigo } = await supabaseCliente.auth.verifyOtp({ email: emailDaSenhaNova, token: codigo, type: 'recovery' });
    if (erroCodigo) {
      avisoDeLogin('Código incorreto ou expirado. Confira e tente de novo.', 'erro');
      return;
    }
    const { error: erroSenha } = await supabaseCliente.auth.updateUser({ password: senha });
    if (erroSenha) {
      avisoDeLogin(/password/i.test(String(erroSenha.message || ''))
        ? 'Essa senha é fraca, igual à anterior ou já apareceu em vazamentos. Escolha outra.'
        : 'Não foi possível salvar a senha nova. Tente de novo.', 'erro');
      return;
    }
    emailDaSenhaNova = '';
    avisoDeLogin('Senha nova salva!', 'certo');
    irDepoisDeEntrar();
  });

  const voltarPrivacidade = document.getElementById('btn-back-privacidade');
  if (voltarPrivacidade) voltarPrivacidade.addEventListener('click', () => mudarDeView(voltarDaPrivacidadePara));
  const rodapePrivacidade = document.getElementById('footer-privacidade');
  if (rodapePrivacidade) rodapePrivacidade.addEventListener('click', abrirPrivacidade);
  const voltarDosTermos = document.getElementById('btn-back-termos');
  if (voltarDosTermos) voltarDosTermos.addEventListener('click', () => mudarDeView(voltarDosTermosPara));
  const rodapeTermos = document.getElementById('footer-termos');
  if (rodapeTermos) rodapeTermos.addEventListener('click', abrirTermosDaAssinatura);

  mostrarFormularioDeLogin('entrar');
}

async function carregarPaginaDePerfil() {
  const feedback = document.getElementById('perfil-feedback');
  if (!supabaseCliente || !sessaoAtual) { irParaLogin(); return; }

  document.getElementById('perfil-email').textContent = sessaoAtual.user.email;
  const dadosDaConta = sessaoAtual.user.user_metadata || {};
  document.getElementById('perfil-nome').value = dadosDaConta.nome || dadosDaConta.full_name || '';
  if (feedback) feedback.textContent = '';
  if (typeof atualizarSecaoDoPin === 'function') atualizarSecaoDoPin();
  if (typeof renderizarMeuPerfil === 'function') renderizarMeuPerfil();
}

function iniciarPaginaDePerfil() {
  const form = document.getElementById('perfil-form');
  const feedback = document.getElementById('perfil-feedback');
  if (!form) return;

  const privacidade = document.getElementById('meu-perfil-privacidade');
  if (privacidade) privacidade.addEventListener('click', abrirPrivacidade);
  const termos = document.getElementById('meu-perfil-termos');
  if (termos) termos.addEventListener('click', abrirTermosDaAssinatura);
  const indicar = document.getElementById('meu-perfil-indicar');
  if (indicar) indicar.addEventListener('click', compartilharSite);
  mostrarVersaoDoApp();
  const sair = document.getElementById('meu-perfil-sair');
  if (sair) {
    sair.addEventListener('click', async () => {
      if (supabaseCliente) await supabaseCliente.auth.signOut({ scope: 'local' });
      mudarDeView('view-home');
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const novoNome = document.getElementById('perfil-nome').value.trim();
    const { error } = await supabaseCliente.auth.updateUser({ data: { nome: novoNome } });
    feedback.textContent = error ? 'Não foi possível salvar agora.' : 'Salvo!';
  });

  document.getElementById('perfil-excluir-btn').addEventListener('click', async () => {
    const assinatura = typeof estadoDaAssinatura !== 'undefined' && estadoDaAssinatura ? estadoDaAssinatura.assinatura : null;
    if (assinatura && assinatura.vale && assinatura.origem === 'google_play' && !assinatura.cancela_no_fim) {
      feedback.textContent = 'Antes de excluir a conta, cancele a sua assinatura na Google Play. Depois volte aqui.';
      return;
    }
    const comAssinatura = !!(assinatura && assinatura.vale && assinatura.origem === 'stripe' && !assinatura.cancela_no_fim);
    const primeira = await perguntarNoSite(comAssinatura
      ? 'Tem certeza que quer excluir sua conta do Lumina Sancti? A sua assinatura será cancelada agora e não haverá novas cobranças. Essa ação não pode ser desfeita.'
      : 'Tem certeza que quer excluir sua conta do Lumina Sancti? Essa ação não pode ser desfeita.');
    if (!primeira) return;
    const segunda = await perguntarNoSite('Só para confirmar de novo: excluir sua conta APAGA TUDO para sempre. Continuar mesmo assim?');
    if (!segunda) return;

    feedback.textContent = 'Excluindo sua conta...';
    try {
      const { data: sessaoDados } = await supabaseCliente.auth.getSession();
      const token = sessaoDados.session?.access_token;
      const resp = await fetch(`${SUPABASE_URL}/functions/v1/excluir-conta`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      });
      const dados = await resp.json().catch(() => null);
      if (dados && dados.erro === 'cancele_no_google_play') {
        feedback.textContent = 'Antes de excluir a conta, cancele a sua assinatura na Google Play. Depois volte aqui.';
        return;
      }
      if (!resp.ok || !dados?.sucesso) throw new Error('falha');
      esquecerConta(sessaoDados.session?.user?.email);
      await supabaseCliente.auth.signOut();
      mudarDeView('view-home');
    } catch (e) {
      feedback.textContent = 'Não foi possível excluir a conta agora. Tente novamente.';
    }
  });
}

const AI_FUNCTION_URL = () => 'https://lumina-ia.5dh6gl58df5c.workers.dev/perguntar';

function historicoDaConversaComLumina(area) {
  return Array.from(area.querySelectorAll('.lumina-mensagem'))
    .map((bloco) => ({ papel: bloco.classList.contains('lumina-mensagem-pergunta') ? 'pessoa' : 'lumina', texto: bloco.textContent.trim() }))
    .filter((m) => m.texto)
    .slice(-6);
}

let FRASES_DA_LUMINA_PENSANDO = ['Pensando'];
let temporizadorDaLuminaPensando = null;
const CUMPRIMENTOS_DA_LUMINA = /^(oi+|ola|olá|oie|eai|e ai|e aí|bom dia|boa tarde|boa noite|tudo bem|td bem|obrigad[oa]|valeu|amem|amém|hello|hi|hey|thanks|thank you|hola|buenos dias|buenas|gracias)\b/i;

function luminaSoCumprimento(pergunta) {
  const texto = String(pergunta || '').trim();
  return texto.length <= 28 && CUMPRIMENTOS_DA_LUMINA.test(texto);
}

function frasesParaAPergunta(pergunta) {
  const texto = typeof normalizarBuscaDoCatalogo === 'function' ? normalizarBuscaDoCatalogo(pergunta) : String(pergunta || '').toLowerCase();
  if (luminaSoCumprimento(pergunta)) return ['Pensando'];
  let citados = [];
  try { citados = typeof santosCitadosPelaLumina === 'function' ? santosCitadosPelaLumina(pergunta) : []; } catch (e) {
    citados = [];
  }
  if (citados.length) return [tr('Lendo sobre {nome}', { nome: citados[0].nome }), 'Preparando a resposta'];
  if (/\b(oracao|oracoes|rezar|reza|terco|rosario|novena|ladainha|pai nosso|ave maria)\b/.test(texto)) return ['Buscando a oração', 'Preparando a resposta'];
  if (/\b(biblia|evangelho|versiculo|salmo|apostolo|profeta|genesis|apocalipse)\b/.test(texto)) return ['Abrindo a Bíblia', 'Preparando a resposta'];
  if (/\b(missa|sacramento|confissao|batismo|eucaristia|crisma|catecismo|igreja|papa|pecado)\b/.test(texto)) return ['Consultando o Catecismo', 'Preparando a resposta'];
  if (/\b(santo|santa|sao|beato|beata|martir|padroeir)/.test(texto)) return ['Procurando na vida dos santos', 'Preparando a resposta'];
  return ['Pensando', 'Preparando a resposta'];
}

function tempoDaLuminaPensar(pergunta) {
  if (luminaSoCumprimento(pergunta)) return 500 + Math.round(Math.random() * 300);
  return 1100 + Math.round(Math.random() * 600);
}

function criarIndicadorPensando(pergunta) {
  esconderIndicadorPensando();
  FRASES_DA_LUMINA_PENSANDO = frasesParaAPergunta(pergunta);
  const area = document.getElementById('lumina-resposta-area');
  if (!area) return;
  const bolha = document.createElement('div');
  bolha.className = 'lumina-pensando-bolha';
  bolha.id = 'lumina-pensando-bolha';
  bolha.setAttribute('role', 'status');
  bolha.innerHTML = `<span class="lumina-pensando-estrela" aria-hidden="true"><svg viewBox="0 0 100 100"><path d="M50 0C52 35 65 48 100 50C65 52 52 65 50 100C48 65 35 52 0 50C35 48 48 35 50 0Z"/></svg></span><span class="lumina-pensando-texto">${tr(FRASES_DA_LUMINA_PENSANDO[0])}</span><span class="lumina-pensando-pontos" aria-hidden="true"><i></i><i></i><i></i></span>`;
  area.appendChild(bolha);
  try { bolha.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {  }
  let frase = 0;
  temporizadorDaLuminaPensando = setInterval(() => {
    const texto = bolha.querySelector('.lumina-pensando-texto');
    if (!texto) return;
    frase = (frase + 1) % FRASES_DA_LUMINA_PENSANDO.length;
    texto.classList.remove('trocando');
    void texto.offsetWidth;
    texto.textContent = tr(FRASES_DA_LUMINA_PENSANDO[frase]);
    texto.classList.add('trocando');
  }, 1400);
  const primeira = bolha.querySelector('.lumina-pensando-texto');
  if (primeira) primeira.textContent = tr(FRASES_DA_LUMINA_PENSANDO[0]);
}
function esconderIndicadorPensando() {
  clearInterval(temporizadorDaLuminaPensando);
  temporizadorDaLuminaPensando = null;
  const bolha = document.getElementById('lumina-pensando-bolha');
  if (bolha) bolha.remove();
}

function efeitoMaquinaDeEscrever(elemento, textoCompleto) {
  return new Promise((resolve) => {
    const texto = String(textoCompleto || '');
    const duracao = Math.min(1500, Math.max(300, texto.length * 2));
    const inicio = Date.now();
    elemento.textContent = '';
    elemento.classList.add('cursor-digitando', 'escrevendo');
    function escrever() {
      const fracao = Math.min(1, (Date.now() - inicio) / duracao);
      elemento.textContent = texto.slice(0, Math.ceil(texto.length * fracao));
      if (fracao < 1) {
        setTimeout(escrever, 16);
      } else {
        elemento.classList.remove('cursor-digitando', 'escrevendo');
        resolve();
      }
    }
    escrever();
  });
}

async function enviarPerguntaLumina() {
  const input = document.getElementById('lumina-input');
  const botaoEnviar = document.getElementById('lumina-enviar');
  const areaResposta = document.getElementById('lumina-resposta-area');
  const erroEl = document.getElementById('lumina-erro');
  const restantesEl = document.getElementById('lumina-restantes');

  const pergunta = input.value.trim();
  if (!pergunta) { input.focus(); return; }
  if (!sessaoAtual) { irParaLogin(); return; }

  const daCasa = typeof respostaDaCasaDaLumina === 'function' ? respostaDaCasaDaLumina(pergunta) : null;
  if (daCasa) {
    erroEl.textContent = '';
    input.value = '';
    await responderDaCasaDaLumina(pergunta, daCasa);
    return;
  }

  erroEl.textContent = '';
  input.value = '';
  input.disabled = true;
  botaoEnviar.disabled = true;
  mostrarConversaDaLumina(true);
  areaResposta.querySelectorAll('.lumina-seguir').forEach((bloco) => bloco.remove());
  const historico = historicoDaConversaComLumina(areaResposta);
  const perfilDaPergunta = typeof perfilAdultoAtivo === 'function' ? perfilAdultoAtivo() : null;

  const blocoPergunta = document.createElement('div');
  blocoPergunta.className = 'lumina-mensagem lumina-mensagem-pergunta';
  blocoPergunta.textContent = pergunta;
  areaResposta.appendChild(blocoPergunta);
  areaResposta.scrollTop = areaResposta.scrollHeight;

  criarIndicadorPensando(pergunta);

  try {
    const { data: sessaoDaPergunta } = await supabaseCliente.auth.getSession();
    const token = sessaoDaPergunta.session ? sessaoDaPergunta.session.access_token : '';
    const [resp] = await Promise.all([
      fetch(AI_FUNCTION_URL(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ pergunta, historico, idioma: idiomaAtual, perfil: perfilDaPergunta ? perfilDaPergunta.id : null }),
      }),
      esperarDaLumina(tempoDaLuminaPensar(pergunta)),
    ]);
    const dados = await resp.json().catch(() => null);

    esconderIndicadorPensando();

    if (!resp.ok || !dados?.resposta) {
      if (dados?.precisaLogin && !(await loginAindaValeNoAparelho())) {
        irParaLogin();
        return;
      }
      erroEl.textContent = dados?.precisaLogin ? tr('Não consegui falar com a Lumina agora. Tente de novo em instantes.') : (dados?.erro || 'Não consegui falar com a Lumina agora. Tente de novo em instantes.');
      return;
    }

    const blocoResposta = document.createElement('div');
    blocoResposta.className = 'lumina-mensagem';
    areaResposta.appendChild(blocoResposta);
    await efeitoMaquinaDeEscrever(blocoResposta, dados.resposta);
    acrescentarAcoesDaLumina(areaResposta, dados.resposta);
    areaResposta.scrollTop = areaResposta.scrollHeight;
    salvarConversaDaLumina();

    if (typeof dados.perguntasRestantes === 'number') {
      restantesEl.textContent = dados.periodo === 'semana'
        ? tr('{n} pergunta(s) restante(s) nesta semana', { n: dados.perguntasRestantes })
        : tr('{n} pergunta(s) restante(s) hoje', { n: dados.perguntasRestantes });
    }
  } catch (e) {
    esconderIndicadorPensando();
    erroEl.textContent = 'Não consegui falar com a Lumina agora. Verifique sua internet e tente de novo.';
  } finally {
    input.disabled = false;
    botaoEnviar.disabled = false;
    input.focus();
  }
}

const SUGESTOES_DA_LUMINA = [
  { icone: 'estrela', pergunta: 'Quem foi São Francisco de Assis?', resposta: 'São Francisco de Assis nasceu na Itália, por volta de 1182, numa família rica. Depois de uma conversão profunda, deixou tudo para viver o Evangelho na pobreza e na alegria. Cuidava dos pobres e dos doentes, chamava todas as criaturas de irmãs e fundou os frades franciscanos. Morreu em 1226 e é o padroeiro da ecologia. A festa dele é em 4 de outubro.' },
  { icone: 'capelo', pergunta: 'Qual santo me ajuda numa prova?', resposta: 'Para os estudos, muitos católicos pedem a ajuda de São Tomás de Aquino, padroeiro dos estudantes, e de Santa Catarina de Alexandria, padroeira dos estudantes e dos filósofos. Antes de estudar, você pode rezar assim: São Tomás de Aquino, rogai por mim, para que eu aprenda com calma e faça o meu melhor. E lembre: o santo ajuda, mas a parte de estudar é sua!' },
  { icone: 'coracao', pergunta: 'Me conte sobre um santo jovem.', resposta: 'Que tal São Carlo Acutis? Ele nasceu em 1991 e cresceu em Milão, na Itália. Gostava de videogames e de computadores, mas o centro da vida dele era a Eucaristia, que chamava de minha autoestrada para o céu. Usou a internet para montar uma exposição sobre milagres eucarísticos. Morreu em 2006, com apenas 15 anos, e foi canonizado em 2025.' },
  { icone: 'livro', pergunta: 'O que é um doutor da Igreja?', resposta: 'Doutor da Igreja é um título que o Papa dá a santos que ensinaram a fé com uma sabedoria especial, e cujos escritos ajudam toda a Igreja até hoje. São poucos, menos de quarenta em toda a história. Entre eles estão Santo Agostinho, São Tomás de Aquino, Santa Teresa de Ávila e Santa Teresinha do Menino Jesus.' },
];

function esperarDaLumina(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

async function responderComRespostaPronta(item) {
  const area = document.getElementById('lumina-resposta-area');
  const input = document.getElementById('lumina-input');
  const enviar = document.getElementById('lumina-enviar');
  if (!area || !input || input.disabled) return;
  const pergunta = tr(item.pergunta);
  const resposta = tr(item.resposta);
  input.disabled = true;
  if (enviar) enviar.disabled = true;
  mostrarConversaDaLumina(true);
  area.querySelectorAll('.lumina-seguir').forEach((bloco) => bloco.remove());
  const blocoPergunta = document.createElement('div');
  blocoPergunta.className = 'lumina-mensagem lumina-mensagem-pergunta';
  blocoPergunta.textContent = pergunta;
  area.appendChild(blocoPergunta);
  criarIndicadorPensando(pergunta);
  await esperarDaLumina(tempoDaLuminaPensar(pergunta));
  esconderIndicadorPensando();
  const blocoResposta = document.createElement('div');
  blocoResposta.className = 'lumina-mensagem';
  area.appendChild(blocoResposta);
  await efeitoMaquinaDeEscrever(blocoResposta, resposta);
  acrescentarAcoesDaLumina(area, resposta);
  input.disabled = false;
  if (enviar) enviar.disabled = false;
  salvarConversaDaLumina();
}

let conversaDaLuminaId = null;
let salvandoConversaDaLumina = Promise.resolve();

function perfilDasConversasDaLumina() {
  if (typeof sessaoAtual !== 'undefined' && !sessaoAtual) return null;
  const perfil = typeof perfilAdultoAtivo === 'function' ? perfilAdultoAtivo() : null;
  return perfil && typeof supabaseCliente !== 'undefined' && supabaseCliente ? perfil : null;
}

function mensagensDaConversaDaLumina() {
  const area = document.getElementById('lumina-resposta-area');
  if (!area) return [];
  return Array.from(area.querySelectorAll('.lumina-mensagem')).map((bloco) => ({
    papel: bloco.classList.contains('lumina-mensagem-pergunta') ? 'pessoa' : 'lumina',
    texto: bloco.textContent.trim(),
  })).filter((m) => m.texto);
}

function salvarConversaDaLumina() {
  const perfil = perfilDasConversasDaLumina();
  const mensagens = mensagensDaConversaDaLumina();
  if (!perfil || !mensagens.some((m) => m.papel === 'lumina')) return salvandoConversaDaLumina;
  salvandoConversaDaLumina = salvandoConversaDaLumina.then(async () => {
    try {
      const { data, error } = await supabaseCliente.rpc('lumina_conversa_salvar', { _pid: perfil.id, _id: conversaDaLuminaId, _mensagens: mensagens });
      if (!error && data) conversaDaLuminaId = data;
    } catch (e) {
      return;
    }
  });
  return salvandoConversaDaLumina;
}

function dataDaConversaDaLumina(quando) {
  const data = new Date(quando);
  if (Number.isNaN(data.getTime())) return '';
  const local = typeof localDoIdioma === 'function' ? localDoIdioma() : 'pt-BR';
  const hoje = new Date();
  if (data.toDateString() === hoje.toDateString()) return data.toLocaleTimeString(local, { hour: '2-digit', minute: '2-digit' });
  return data.toLocaleDateString(local, { day: 'numeric', month: 'short' });
}

function fecharHistoricoDaLumina() {
  const historico = document.getElementById('lumina-historico');
  if (historico) historico.hidden = true;
  document.body.classList.remove('lumina-historico-aberto');
}

async function abrirHistoricoDaLumina() {
  const historico = document.getElementById('lumina-historico');
  const lista = document.getElementById('lumina-historico-lista');
  const perfil = perfilDasConversasDaLumina();
  if (!historico || !lista) return;
  historico.hidden = false;
  document.body.classList.add('lumina-historico-aberto');
  if (!perfil) { lista.innerHTML = `<p class="lumina-historico-vazio">${tr('Entre num perfil de adulto para ver as conversas.')}</p>`; return; }
  lista.innerHTML = `<p class="lumina-historico-vazio">${tr('Carregando...')}</p>`;
  await salvandoConversaDaLumina;
  let conversas = [];
  try {
    const { data, error } = await supabaseCliente.rpc('lumina_conversas_lista', { _pid: perfil.id });
    if (error) throw error;
    conversas = Array.isArray(data) ? data : [];
  } catch (e) {
    lista.innerHTML = `<p class="lumina-historico-vazio">${tr('Não deu para carregar as conversas agora.')}</p>`;
    return;
  }
  if (!conversas.length) { lista.innerHTML = `<div class="amigo-vazio">${typeof htmlDoAmigoDaTelaVazia === 'function' ? htmlDoAmigoDaTelaVazia('lumina') : ''}<p class="lumina-historico-vazio">${tr('Nenhuma conversa ainda.')}</p></div>`; return; }
  lista.innerHTML = conversas.map((c) => `
    <div class="lumina-historico-item${c.id === conversaDaLuminaId ? ' atual' : ''}">
      <button type="button" class="lumina-historico-abrir" data-conversa="${escaparTextoDeOracao(c.id)}">
        <strong>${escaparTextoDeOracao(c.titulo)}</strong>
        <small>${escaparTextoDeOracao(dataDaConversaDaLumina(c.atualizada_em))}</small>
      </button>
      <button type="button" class="lumina-historico-apagar" data-apagar="${escaparTextoDeOracao(c.id)}" aria-label="${escaparTextoDeOracao(tr('Apagar conversa'))}"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-lixeira"></use></svg></button>
    </div>`).join('');
  lista.querySelectorAll('[data-conversa]').forEach((botao) => botao.addEventListener('click', () => abrirConversaSalvaDaLumina(botao.dataset.conversa)));
  lista.querySelectorAll('[data-apagar]').forEach((botao) => botao.addEventListener('click', async () => {
    if (!(await perguntarNoSite(tr('Apagar esta conversa?')))) return;
    botao.disabled = true;
    try {
      await supabaseCliente.rpc('lumina_conversa_apagar', { _pid: perfil.id, _id: botao.dataset.apagar });
      if (botao.dataset.apagar === conversaDaLuminaId) limparConversaDaLumina();
    } catch (e) {
      botao.disabled = false;
    }
    abrirHistoricoDaLumina();
  }));
}

function limparConversaDaLumina() {
  if (typeof pararVozDaLumina === 'function') pararVozDaLumina();
  const area = document.getElementById('lumina-resposta-area');
  if (area) area.innerHTML = '';
  const erro = document.getElementById('lumina-erro');
  if (erro) erro.textContent = '';
  conversaDaLuminaId = null;
  mostrarConversaDaLumina(false);
}

async function abrirConversaSalvaDaLumina(id) {
  const perfil = perfilDasConversasDaLumina();
  const area = document.getElementById('lumina-resposta-area');
  if (!perfil || !area) return;
  try {
    const { data, error } = await supabaseCliente.rpc('lumina_conversa_abrir', { _pid: perfil.id, _id: id });
    if (error || !data) throw error || new Error('sem_conversa');
    limparConversaDaLumina();
    const mensagens = Array.isArray(data.mensagens) ? data.mensagens : [];
    mensagens.forEach((m) => {
      const bloco = document.createElement('div');
      bloco.className = m.papel === 'pessoa' ? 'lumina-mensagem lumina-mensagem-pergunta' : 'lumina-mensagem';
      bloco.textContent = m.texto;
      area.appendChild(bloco);
    });
    const ultima = mensagens.filter((m) => m.papel === 'lumina').pop();
    if (ultima) acrescentarAcoesDaLumina(area, ultima.texto);
    conversaDaLuminaId = data.id;
    mostrarConversaDaLumina(true);
    fecharHistoricoDaLumina();
    area.scrollTop = area.scrollHeight;
  } catch (e) {
    const lista = document.getElementById('lumina-historico-lista');
    if (lista) lista.insertAdjacentHTML('afterbegin', `<p class="lumina-historico-vazio">${tr('Não deu para abrir esta conversa.')}</p>`);
  }
}

function mostrarConversaDaLumina(comConversa) {
  const boasVindas = document.getElementById('lumina-boas-vindas');
  const nova = document.getElementById('lumina-nova');
  if (boasVindas) boasVindas.hidden = comConversa;
  if (nova) nova.hidden = !comConversa;
}

function perguntarParaLumina(texto) {
  const campo = document.getElementById('lumina-input');
  if (!campo || campo.disabled) return;
  campo.value = texto;
  enviarPerguntaLumina();
}

function santosCitadosPelaLumina(texto) {
  const resposta = normalizarBuscaDoCatalogo(texto);
  return santosData
    .map((santo) => ({ santo, nome: textoDoSanto(santo).nome }))
    .filter(({ nome }) => nome.length > 5 && resposta.includes(normalizarBuscaDoCatalogo(nome)))
    .sort((a, b) => b.nome.length - a.nome.length)
    .slice(0, 3);
}

function pararVozDaLumina() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  document.querySelectorAll('.lumina-acao-ouvir.falando').forEach((botao) => botao.classList.remove('falando'));
}

function ouvirRespostaDaLumina(botao, texto) {
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance !== 'function') return;
  const jaFalava = botao.classList.contains('falando');
  pararVozDaLumina();
  if (jaFalava) return;
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = { en: 'en-US', es: 'es-ES' }[idiomaAtual] || 'pt-BR';
  fala.onend = () => botao.classList.remove('falando');
  botao.classList.add('falando');
  window.speechSynthesis.speak(fala);
  const vigia = setInterval(() => {
    const naPagina = document.getElementById('view-ia') && document.getElementById('view-ia').classList.contains('active');
    if (!botao.classList.contains('falando')) clearInterval(vigia);
    else if (!naPagina) { pararVozDaLumina(); clearInterval(vigia); }
  }, 500);
}

function acrescentarAcoesDaLumina(area, resposta) {
  const citados = santosCitadosPelaLumina(resposta);
  const acoes = document.createElement('div');
  acoes.className = 'lumina-acoes';
  acoes.innerHTML = `
    <button type="button" class="lumina-acao lumina-acao-copiar"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-lapis"></use></svg><span>${tr('Copiar')}</span></button>
    <button type="button" class="lumina-acao lumina-acao-ouvir"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-som"></use></svg><span>${tr('Ouvir')}</span></button>`;
  area.appendChild(acoes);
  acoes.querySelector('.lumina-acao-copiar').addEventListener('click', async (evento) => {
    const rotulo = evento.currentTarget.querySelector('span');
    try {
      await navigator.clipboard.writeText(resposta);
      rotulo.textContent = tr('Copiado!');
      setTimeout(() => { rotulo.textContent = tr('Copiar'); }, 1500);
    } catch (e) {
      rotulo.textContent = tr('Copiar');
    }
  });
  acoes.querySelector('.lumina-acao-ouvir').addEventListener('click', (evento) => ouvirRespostaDaLumina(evento.currentTarget, resposta));
  if (typeof atalhosDaRespostaDaLumina === 'function') atalhosDaRespostaDaLumina(area, resposta);
  if (!citados.length) return;
  const seguir = document.createElement('div');
  seguir.className = 'lumina-seguir';
  const principal = citados[0].nome;
  seguir.innerHTML = `
    ${citados.map(({ santo, nome }) => `<button type="button" class="lumina-santo" data-santo="${santo.id}"><span class="lumina-santo-foto" id="lumina-santo-${santo.id}"></span><span>${tr('Conhecer {nome}', { nome: escaparTextoDeOracao(nome) })}</span></button>`).join('')}
    <button type="button" class="lumina-sugestao" data-pergunta="${escaparTextoDeOracao(tr('Como posso imitar {nome}?', { nome: principal }))}">${escaparTextoDeOracao(tr('Como posso imitar {nome}?', { nome: principal }))}</button>`;
  area.appendChild(seguir);
  citados.forEach(({ santo }) => {
    buscarImagemSanto(santo).then((url) => {
      const foto = document.getElementById(`lumina-santo-${santo.id}`);
      if (url && foto) foto.innerHTML = `<img src="${url}" alt="">`;
    });
  });
  seguir.addEventListener('click', (evento) => {
    const santo = evento.target.closest('[data-santo]');
    if (santo) { showDetail(santo.dataset.santo); return; }
    const pergunta = evento.target.closest('[data-pergunta]');
    if (pergunta) perguntarParaLumina(pergunta.dataset.pergunta);
  });
}

function desenharSugestoesDaLumina() {
  const lugar = document.getElementById('lumina-sugestoes');
  if (!lugar) return;
  const daVez = typeof sugestoesDaVez === 'function' ? sugestoesDaVez() : [0, 1, 2, 3];
  lugar.innerHTML = daVez.map((i) => [SUGESTOES_DA_LUMINA[i], i]).filter(([item]) => !!item).map(([item, i]) => `<button type="button" class="lumina-pronta" data-pronta="${i}" style="--i:${i}"><span class="lumina-pronta-icone"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-${item.icone}"></use></svg></span><span>${escaparTextoDeOracao(tr(item.pergunta))}</span></button>`).join('');
}

function iniciarPaginaDaLumina() {
  const enviar = document.getElementById('lumina-enviar');
  const input = document.getElementById('lumina-input');
  const irLogin = document.getElementById('lumina-ir-login');
  if (!enviar) return;

  desenharSugestoesDaLumina();
  document.addEventListener('lumina-idioma', desenharSugestoesDaLumina);
  const sugestoes = document.getElementById('lumina-sugestoes');
  if (sugestoes) {
    sugestoes.addEventListener('click', (evento) => {
      const botao = evento.target.closest('[data-pronta]');
      if (botao) responderComRespostaPronta(SUGESTOES_DA_LUMINA[Number(botao.dataset.pronta)]);
    });
  }
  const nova = document.getElementById('lumina-nova');
  if (nova) {
    nova.addEventListener('click', () => {
      limparConversaDaLumina();
      input.focus();
    });
  }
  const conversas = document.getElementById('lumina-conversas');
  if (conversas) conversas.addEventListener('click', abrirHistoricoDaLumina);
  const fecharHistorico = document.getElementById('lumina-historico-fechar');
  if (fecharHistorico) fecharHistorico.addEventListener('click', fecharHistoricoDaLumina);
  const historico = document.getElementById('lumina-historico');
  if (historico) historico.addEventListener('click', (evento) => { if (evento.target === historico) fecharHistoricoDaLumina(); });
  document.addEventListener('keydown', (evento) => { if (evento.key === 'Escape' && historico && !historico.hidden) fecharHistoricoDaLumina(); });

  enviar.addEventListener('click', enviarPerguntaLumina);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') enviarPerguntaLumina();
  });
  irLogin.addEventListener('click', irParaLogin);
}

function iniciarNavegacaoDeContas() {
  const luminaBtn = document.getElementById('lumina-btn');
  if (luminaBtn) luminaBtn.addEventListener('click', () => mudarDeView('view-ia'));

  const contaBtn = document.getElementById('conta-btn');
  const contaMenu = document.getElementById('conta-menu');
  if (contaBtn) {
    contaBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const abrindo = !contaMenu.classList.contains('aberto');
      contaMenu.classList.toggle('aberto', abrindo);
      contaBtn.setAttribute('aria-expanded', abrindo ? 'true' : 'false');
    });
    document.addEventListener('click', () => contaMenu.classList.remove('aberto'));
  }

  const menuEntrar = document.getElementById('conta-menu-entrar');
  const menuPerfil = document.getElementById('conta-menu-perfil');
  const menuSair = document.getElementById('conta-menu-sair');
  if (menuEntrar) menuEntrar.addEventListener('click', irParaLogin);
  if (menuPerfil) menuPerfil.addEventListener('click', () => { mudarDeView('view-perfil'); carregarPaginaDePerfil(); });
  if (menuSair) menuSair.addEventListener('click', async () => {
    if (supabaseCliente) await supabaseCliente.auth.signOut({ scope: 'local' });
    mudarDeView('view-home');
  });

  ['btn-back-lumina', 'btn-back-auth', 'btn-back-perfil'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => mudarDeView('view-home'));
  });

  iniciarPaginaDeAutenticacao();
  iniciarPaginaDePerfil();
  iniciarPaginaDaLumina();
  iniciarBuscaDoCatalogo();
  iniciarFaixaDeHoje();
  medirAlturaDoTopo();
  window.addEventListener('resize', medirAlturaDoTopo);
}

function iniciarChuvaDeMeteoros() {
  const camada = document.getElementById('meteor-layer');
  if (!camada) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const INCLINACAO = 27;
  const VARIACAO = 2.5;
  const APARELHO_FRACO = window.innerWidth < 900 || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  const MAXIMO_NA_TELA = APARELHO_FRACO ? 3 : 22;
  const COMECO = performance.now();
  let vivos = 0;

  function meteorosPorSegundo() {
    const t = (performance.now() - COMECO) / 1000;
    const onda = 0.5 + 0.5 * Math.sin(t / 7.5) * Math.sin(t / 19 + 1.1);
    return APARELHO_FRACO ? 0.25 + onda * 0.35 : 2 + onda * 3.5;
  }

  function criarMeteoro() {
    if (vivos >= MAXIMO_NA_TELA || document.hidden || document.body.classList.contains('intro-ativa')) return;

    const largura = window.innerWidth;
    const altura = window.innerHeight;
    const profundidade = Math.random();

    const angulo = (INCLINACAO + (Math.random() * 2 - 1) * VARIACAO).toFixed(2);
    const comprimento = Math.round(130 + profundidade * 330);
    const espessura = (1.1 + profundidade * 1.5).toFixed(2);
    const luz = (0.5 + profundidade * 0.5).toFixed(2);
    const distancia = Math.round((largura + altura) * (0.55 + Math.random() * 0.3));
    const duracao = (2.4 - profundidade * 1.1 + Math.random() * 0.4).toFixed(2);

    let x;
    let y;
    if (Math.random() < 0.62) {
      x = Math.round((-0.4 + Math.random() * 1.4) * largura);
      y = Math.round(-(0.05 + Math.random() * 0.22) * altura);
    } else {
      x = Math.round(-(0.05 + Math.random() * 0.28) * largura);
      y = Math.round(Math.random() * altura * 0.65);
    }

    const meteoro = document.createElement('div');
    meteoro.className = 'meteor';
    meteoro.style.setProperty('--x', `${x}px`);
    meteoro.style.setProperty('--y', `${y}px`);
    meteoro.style.setProperty('--ang', `${angulo}deg`);

    const risco = document.createElement('i');
    risco.style.setProperty('--comp', `${comprimento}px`);
    risco.style.setProperty('--esp', `${espessura}px`);
    risco.style.setProperty('--dist', `${distancia}px`);
    risco.style.setProperty('--luz', luz);
    risco.style.animationDuration = `${duracao}s`;
    risco.addEventListener('animationend', () => {
      meteoro.remove();
      vivos -= 1;
    });

    meteoro.appendChild(risco);
    camada.appendChild(meteoro);
    vivos += 1;
  }

  function agendarProximoMeteoro() {
    const intervalo = 1000 / meteorosPorSegundo();
    const espera = intervalo * (0.75 + Math.random() * 0.5);
    setTimeout(() => {
      criarMeteoro();
      if (Math.random() < 0.12) setTimeout(criarMeteoro, 120 + Math.random() * 160);
      agendarProximoMeteoro();
    }, espera);
  }

  agendarProximoMeteoro();
}

function getSantoDeHoje() {
  const hoje = new Date();
  const mm = String(hoje.getMonth() + 1).padStart(2, '0');
  const dd = String(hoje.getDate()).padStart(2, '0');
  const chaveHoje = `${mm}-${dd}`;
  return santosData.find(s => s.festa === chaveHoje) || null;
}

function getSantoEmDestaque(idParaEvitar) {
  if (typeof agendaDoInicio !== 'undefined' && agendaDoInicio && agendaDoInicio.santo) {
    const daAgenda = santosData.find((s) => s.id === agendaDoInicio.santo);
    if (daAgenda && daAgenda.id !== idParaEvitar) return daAgenda;
  }
  const hoje = new Date();
  const inicioDoAno = new Date(hoje.getFullYear(), 0, 0);
  const diaDoAno = Math.floor((hoje - inicioDoAno) / 86400000);
  let indice = diaDoAno % santosData.length;
  let santo = santosData[indice];
  if (idParaEvitar && santo.id === idParaEvitar) {
    indice = (indice + 1) % santosData.length;
    santo = santosData[indice];
  }
  return santo;
}

function montarCartaoSantoDoDia(santo, rotulo, idBase) {
  const textos = textoDoSanto(santo);
  return `
    <div class="sdd-card" id="${idBase}-card" role="button" tabindex="0" aria-label="${tr('Ver a história de {nome}', { nome: textos.nome })}">
      <div class="sdd-topo">
        <span class="sdd-label">${rotulo}</span>
        <button class="btn-compartilhar-sdd" id="${idBase}-compartilhar" aria-label="Baixar cartão para compartilhar">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
        </button>
      </div>
      <div class="sdd-body">
        <div class="sdd-img-wrapper" id="${idBase}-img-wrapper">
          <svg class="card-img-placeholder" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><use href="#icon-aureola"></use></svg>
        </div>
        <div class="sdd-info">
          <h3 class="sdd-nome">${textos.nome}</h3>
          <p class="sdd-resumo">${textos.resumo}</p>
          <span class="sdd-cta">Conhecer a história →</span>
        </div>
      </div>
    </div>
  `;
}

function carregarImagemComCors(url) {
  return new Promise((resolve) => {
    if (!url) { resolve(null); return; }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function quebrarTexto(ctx, texto, larguraMax) {
  const palavras = texto.split(' ');
  const linhas = [];
  let linhaAtual = '';
  palavras.forEach((palavra) => {
    const tentativa = linhaAtual ? `${linhaAtual} ${palavra}` : palavra;
    if (ctx.measureText(tentativa).width > larguraMax && linhaAtual) {
      linhas.push(linhaAtual);
      linhaAtual = palavra;
    } else {
      linhaAtual = tentativa;
    }
  });
  if (linhaAtual) linhas.push(linhaAtual);
  return linhas;
}

async function gerarCartaoDeCompartilhamento(santo) {
  const T = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = T;
  canvas.height = T;
  const ctx = canvas.getContext('2d');

  const gradiente = ctx.createRadialGradient(T / 2, T * 0.38, T * 0.05, T / 2, T * 0.38, T * 0.75);
  gradiente.addColorStop(0, '#1a2338');
  gradiente.addColorStop(1, '#0f172a');
  ctx.fillStyle = gradiente;
  ctx.fillRect(0, 0, T, T);

  const imgUrl = await buscarImagemSanto(santo);
  const img = await carregarImagemComCors(imgUrl);
  const raioFoto = T * 0.20;
  const centroX = T / 2;
  const centroY = T * 0.33;

  ctx.save();
  ctx.beginPath();
  ctx.arc(centroX, centroY, raioFoto, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = '#334155';
  ctx.fill();
  if (img) {
    ctx.clip();
    const lado = Math.min(img.width, img.height);
    ctx.drawImage(
      img,
      (img.width - lado) / 2, (img.height - lado) / 2, lado, lado,
      centroX - raioFoto, centroY - raioFoto, raioFoto * 2, raioFoto * 2
    );
  }
  ctx.restore();

  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(centroX, centroY, raioFoto, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#d4af37';
  ctx.textAlign = 'center';
  ctx.font = 'bold 54px Georgia, serif';
  const linhasNome = quebrarTexto(ctx, textoDoSanto(santo).nome, T * 0.85);
  let y = centroY + raioFoto + 80;
  linhasNome.forEach((linha) => { ctx.fillText(linha, centroX, y); y += 62; });

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '30px Georgia, serif';
  y += 20;
  const linhasResumo = quebrarTexto(ctx, textoDoSanto(santo).resumo, T * 0.78);
  linhasResumo.forEach((linha) => { ctx.fillText(linha, centroX, y); y += 42; });

  ctx.fillStyle = '#d4af37';
  ctx.font = 'bold 32px Georgia, serif';
  ctx.fillText('LUMINA SANCTI', centroX, T - 90);
  ctx.fillStyle = '#64748b';
  ctx.font = '22px Georgia, serif';
  ctx.fillText('luminasancti.com', centroX, T - 55);

  return canvas;
}

async function compartilharSantoDoDia(santo, botao) {
  const rotuloOriginal = botao.innerHTML;
  botao.disabled = true;
  botao.innerHTML = '<span class="mini-carregando" aria-label="Gerando"></span>';
  try {
    const canvas = await gerarCartaoDeCompartilhamento(santo);
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const arquivo = new File([blob], `lumina-sancti-${santo.id}.png`, { type: 'image/png' });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [arquivo] })) {
        try {
          await navigator.share({ files: [arquivo], title: santo.nome, text: tr('Conheça {nome} — Lumina Sancti', { nome: textoDoSanto(santo).nome }) });
        } catch (e) {  }
      } else {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `lumina-sancti-${santo.id}.png`;
        link.click();
        URL.revokeObjectURL(link.href);
      }
    }, 'image/png');
  } catch (e) {
    console.error('Não foi possível gerar o cartão:', e);
  } finally {
    botao.disabled = false;
    botao.innerHTML = rotuloOriginal;
  }
}

function ligarCartaoSantoDoDia(idBase, santo) {
  const card = document.getElementById(`${idBase}-card`);
  if (!card) return;
  card.addEventListener('click', () => showDetail(santo.id));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      showDetail(santo.id);
    }
  });

  const btnCompartilhar = document.getElementById(`${idBase}-compartilhar`);
  if (btnCompartilhar) {
    btnCompartilhar.addEventListener('click', (e) => {
      e.stopPropagation();
      compartilharSantoDoDia(santo, btnCompartilhar);
    });
  }

  buscarImagemSanto(santo).then(imgUrl => {
    const wrapper = document.getElementById(`${idBase}-img-wrapper`);
    if (imgUrl && wrapper) {
      wrapper.innerHTML = `<img src="${imgUrl}" alt="${santo.nome}" class="card-img" loading="lazy">`;
    }
  });
}

function proximoSantoDoCalendario() {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  let melhor = null;
  santosData.forEach((santo) => {
    const partes = /^(\d{2})-(\d{2})$/.exec(santo.data || santo.festa || '');
    if (!partes) return;
    let quando = new Date(hoje.getFullYear(), Number(partes[1]) - 1, Number(partes[2]));
    if (quando <= hoje) quando = new Date(hoje.getFullYear() + 1, Number(partes[1]) - 1, Number(partes[2]));
    const dias = Math.round((quando - hoje) / 86400000);
    if (!melhor || dias < melhor.dias) melhor = { santo, dias, quando };
  });
  return melhor;
}

function renderSantoDoDia() {
  if (typeof avisarFestaDosSantosPessoais === 'function') setTimeout(avisarFestaDosSantosPessoais, 2500);
  const container = document.getElementById('santo-do-dia');
  if (!container) return;

  const dataFormatada = new Date().toLocaleDateString(typeof localDoIdioma === 'function' ? localDoIdioma() : 'pt-BR', { day: 'numeric', month: 'long' });
  const santoDeHoje = getSantoDeHoje();
  const santoDestaque = getSantoEmDestaque(santoDeHoje ? santoDeHoje.id : null);

  const proximo = santoDeHoje ? null : proximoSantoDoCalendario();
  const santoDoTopo = santoDeHoje || (proximo && proximo.santo);
  const destaque = santoDoTopo && santoDestaque && santoDestaque.id === santoDoTopo.id ? getSantoEmDestaque(santoDoTopo.id) : santoDestaque;

  let html = '';
  if (santoDeHoje) {
    html += montarCartaoSantoDoDia(santoDeHoje, tr('Hoje, {data}, a Igreja celebra', { data: dataFormatada }), 'sdd-hoje');
  } else if (proximo) {
    const quando = proximo.quando.toLocaleDateString(typeof localDoIdioma === 'function' ? localDoIdioma() : 'pt-BR', { day: 'numeric', month: 'long' });
    html += montarCartaoSantoDoDia(proximo.santo, tr('Próxima festa: {data}', { data: quando }), 'sdd-hoje');
  }
  html += montarCartaoSantoDoDia(destaque, 'Santo em destaque', 'sdd-destaque');

  container.innerHTML = html;

  if (santoDoTopo) ligarCartaoSantoDoDia('sdd-hoje', santoDoTopo);
  ligarCartaoSantoDoDia('sdd-destaque', destaque);
}

let ultimoDiaExibido = new Date().toDateString();

function verificarViradaDoDia() {
  const diaAgora = new Date().toDateString();
  if (diaAgora !== ultimoDiaExibido) {
    ultimoDiaExibido = diaAgora;
    renderSantoDoDia();
    if (typeof redesenharBibliotecaDeOracoes === 'function') redesenharBibliotecaDeOracoes();
  }
}

function agendarProximaMeiaNoite() {
  const agora = new Date();
  const proximaMeiaNoite = new Date(
    agora.getFullYear(), agora.getMonth(), agora.getDate() + 1,
    0, 0, 1, 0
  );
  const esperaMs = proximaMeiaNoite - agora;

  setTimeout(() => {
    verificarViradaDoDia();
    agendarProximaMeiaNoite();
  }, esperaMs);
}

agendarProximaMeiaNoite();
setInterval(verificarViradaDoDia, 60 * 1000);

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    verificarViradaDoDia();
  }
});

const CHAVE_FAVORITOS = 'lumina-sancti-favoritos';

function getFavoritos() {
  try {
    const salvos = localStorage.getItem(CHAVE_FAVORITOS);
    return salvos ? JSON.parse(salvos) : [];
  } catch (e) {
    return [];
  }
}

function ehFavorito(id) {
  return getFavoritos().includes(id);
}

function toggleFavorito(id) {
  const favoritos = getFavoritos();
  const indice = favoritos.indexOf(id);
  if (indice >= 0) {
    favoritos.splice(indice, 1);
  } else {
    favoritos.push(id);
  }
  try {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));
  } catch (e) {
  }
  return favoritos.includes(id);
}

function iconeCoracao(preenchido) {
  return preenchido
    ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>`
    : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>`;
}

function soltarCoracoes(botao) {
  if (document.documentElement.classList.contains('menos-movimento')) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const caixa = botao.getBoundingClientRect();
  const anel = document.createElement('span');
  anel.className = 'anel-do-coracao';
  anel.style.left = `${caixa.left + caixa.width / 2}px`;
  anel.style.top = `${caixa.top + caixa.height / 2}px`;
  document.body.appendChild(anel);
  setTimeout(() => anel.remove(), 700);
}

let temporizadorDoAvisoDosSantos = null;

function avisoRapidoDosSantos(texto, tipo) {
  let aviso = document.getElementById('aviso-dos-santos');
  if (!aviso) {
    aviso = document.createElement('div');
    aviso.id = 'aviso-dos-santos';
    aviso.className = 'aviso-dos-santos';
    aviso.setAttribute('role', 'status');
    aviso.setAttribute('aria-live', 'polite');
    document.body.appendChild(aviso);
  }
  aviso.innerHTML = `${tipo === 'coracao' ? iconeCoracao(true) : (tipo === 'estrela' ? '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-estrela"></use></svg>' : '')}<span>${typeof tr === 'function' ? tr(texto) : texto}</span>`;
  aviso.classList.toggle('com-coracao', tipo === 'coracao');
  aviso.classList.remove('visivel');
  void aviso.offsetWidth;
  aviso.classList.add('visivel');
  clearTimeout(temporizadorDoAvisoDosSantos);
  temporizadorDoAvisoDosSantos = setTimeout(() => aviso.classList.remove('visivel'), 2200);
}

function conferirMarcaDoTopo() {
  const titulo = document.querySelector('.hero-title');
  if (!titulo) return;
  const caixa = titulo.getBoundingClientRect();
  const visivel = titulo.offsetParent !== null && caixa.bottom > 64 && caixa.top < window.innerHeight;
  document.body.classList.toggle('marca-escondida', visivel);
}

window.addEventListener('scroll', conferirMarcaDoTopo, { passive: true });
window.addEventListener('resize', conferirMarcaDoTopo);
[300, 1500, 7000].forEach((espera) => setTimeout(conferirMarcaDoTopo, espera));

function trilhasDoAlbum() {
  try { return (typeof trilhasEmUso === 'function' ? trilhasEmUso() : []) || []; } catch (e) { return []; }
}

function trilhaDoSanto(id) {
  return trilhasDoAlbum().find((trilha) => trilha.santoId === id) || null;
}

function cartasDoAlbum() {
  const cartas = {};
  let estado = null;
  try { estado = typeof carregarProgressoTrilhas === 'function' ? carregarProgressoTrilhas() : null; } catch (e) { estado = null; }
  if (!estado || !estado.licoes) return cartas;
  trilhasDoAlbum().forEach((trilha) => {
    if (!trilha.santoId || !trilha.licoes || !trilha.licoes.length || !trilhaConcluida(trilha, estado)) return;
    const perfeita = trilha.licoes.every((licao) => {
      const feita = estado.licoes[licao.slug] || {};
      return Number(feita.estrelas) === 3 || (Number(feita.total) > 0 && Number(feita.melhorAcertos) === Number(feita.total));
    });
    cartas[trilha.santoId] = perfeita ? 'dourada' : 'normal';
  });
  return cartas;
}

function raridadeDaCarta(santo) {
  const categorias = [].concat(santo.categoria || []);
  if (categorias.includes('sagrada-familia')) return 'secreta';
  if (categorias.includes('arcanjos')) return 'lendaria';
  if (categorias.includes('doutores')) return 'epica';
  if (categorias.includes('santos-jovens') || categorias.includes('beatos')) return 'rara';
  return 'comum';
}

const ORDEM_DAS_RARIDADES = ['secreta', 'lendaria', 'epica', 'rara', 'comum'];

function ganharCarta(id) {
  const santo = santosData.find((s) => s.id === id);
  if (!santo) return;
  const dourada = cartasDoAlbum()[id] === 'dourada';
  const avisos = { secreta: 'Você achou uma carta secreta: {nome}', lendaria: 'Carta lendária no seu álbum: {nome}', epica: 'Carta épica no seu álbum: {nome}' };
  const aviso = dourada ? 'Carta dourada no seu álbum: {nome}' : (avisos[raridadeDaCarta(santo)] || 'Nova carta no seu álbum: {nome}');
  avisoRapidoDosSantos(tr(aviso, { nome: textoDoSanto(santo).nome }), 'estrela');
}


function chaveDoSantoDeDevocao() {
  const perfil = typeof membroAtivo !== 'undefined' && membroAtivo && membroAtivo.id ? membroAtivo.id : 'aparelho';
  return `lumina-sancti-santo-devocao-${perfil}`;
}

function santosDeDevocaoDaConta() {
  const meta = typeof sessaoAtual !== 'undefined' && sessaoAtual && sessaoAtual.user && sessaoAtual.user.user_metadata;
  return (meta && meta.santos_de_devocao) || {};
}

function santoDeDevocaoDoAparelho() {
  try { return localStorage.getItem(chaveDoSantoDeDevocao()) || localStorage.getItem('lumina-sancti-santo-devocao-aparelho') || ''; } catch (e) { return ''; }
}

function santoDeDevocao() {
  const perfil = typeof membroAtivo !== 'undefined' && membroAtivo && membroAtivo.id;
  const daConta = perfil ? santosDeDevocaoDaConta()[perfil] : undefined;
  return typeof daConta === 'string' ? daConta : santoDeDevocaoDoAparelho();
}

function guardarSantoDeDevocaoNaConta(id) {
  const perfil = typeof membroAtivo !== 'undefined' && membroAtivo && membroAtivo.id;
  if (!perfil || typeof supabaseCliente === 'undefined' || !supabaseCliente || !sessaoAtual || !sessaoAtual.user) return;
  const todos = Object.assign({}, santosDeDevocaoDaConta(), { [perfil]: id || '' });
  sessaoAtual.user.user_metadata = Object.assign({}, sessaoAtual.user.user_metadata || {}, { santos_de_devocao: todos });
  Promise.resolve(supabaseCliente.auth.updateUser({ data: { santos_de_devocao: todos } })).catch(() => {});
}

function subirSantoDeDevocao() {
  const perfil = typeof membroAtivo !== 'undefined' && membroAtivo && membroAtivo.id;
  if (!perfil || typeof santosDeDevocaoDaConta()[perfil] === 'string') return;
  const local = santoDeDevocaoDoAparelho();
  if (!local) return;
  guardarSantoDeDevocaoNaConta(local);
  try { localStorage.removeItem('lumina-sancti-santo-devocao-aparelho'); } catch (e) {
  }
}

function definirSantoDeDevocao(id) {
  try {
    if (id) localStorage.setItem(chaveDoSantoDeDevocao(), id);
    else {
      localStorage.removeItem(chaveDoSantoDeDevocao());
      localStorage.removeItem('lumina-sancti-santo-devocao-aparelho');
    }
  } catch (e) {
  }
  guardarSantoDeDevocaoNaConta(id);
}

function botaoDeDevocao(id) {
  const escolhido = santoDeDevocao() === id;
  return `
      <div class="bio-devocao${escolhido ? ' escolhido' : ''}" data-devocao-caixa>
        <span class="bio-devocao-icone"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-estrela"></use></svg></span>
        <span class="bio-devocao-textos">
          <strong>${escolhido ? 'Seu santo de devoção' : 'Santo de devoção'}</strong>
          <small>${escolhido ? 'Em destaque no seu perfil.' : 'Escolha este santo para caminhar com você.'}</small>
        </span>
        <button type="button" class="bio-devocao-botao" data-devocao="${id}">${escolhido ? 'Remover' : 'Escolher'}</button>
      </div>`;
}

document.addEventListener('click', (e) => {
  const botao = e.target.closest && e.target.closest('[data-devocao]');
  if (!botao) return;
  const id = botao.dataset.devocao;
  const jaEra = santoDeDevocao() === id;
  definirSantoDeDevocao(jaEra ? '' : id);
  const caixa = botao.closest('[data-devocao-caixa]');
  if (caixa) caixa.outerHTML = botaoDeDevocao(id);
  avisoRapidoDosSantos(jaEra ? 'Santo de devoção removido' : 'Agora este é o seu santo de devoção', jaEra ? '' : 'estrela');
});

function ligarBotaoFavorito(botao, id) {
  function atualizarAparencia() {
    const ativo = ehFavorito(id);
    botao.innerHTML = iconeCoracao(ativo);
    botao.classList.toggle('favorito-ativo', ativo);
    botao.setAttribute('aria-label', ativo ? 'Remover dos favoritos' : 'Adicionar aos favoritos');
    botao.setAttribute('aria-pressed', ativo ? 'true' : 'false');
  }
  atualizarAparencia();
  botao.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorito(id);
    atualizarAparencia();
    const ativo = botao.classList.contains('favorito-ativo');
    if (ativo) {
      botao.classList.remove('batendo');
      void botao.offsetWidth;
      botao.classList.add('batendo');
      soltarCoracoes(botao);
    }
    avisoRapidoDosSantos(ativo ? 'Adicionado aos seus favoritos' : 'Removido dos favoritos', ativo ? 'coracao' : '');
    if (filtroAtual === 'favoritos') {
      renderGrid('favoritos');
    }
  });
}

let filtroAtual = 'todos';

let buscaDoCatalogo = '';

function normalizarBuscaDoCatalogo(texto) {
  return String(texto || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function revelarCartoesDoCatalogo() {
  if (typeof IntersectionObserver !== 'function' || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const observador = new IntersectionObserver((itens) => {
    let ordem = 0;
    itens.forEach((item) => {
      if (!item.isIntersecting) return;
      item.target.style.setProperty('--atraso', `${Math.min(ordem, 6) * 0.07}s`);
      ordem += 1;
      item.target.classList.add('revelado');
      observador.unobserve(item.target);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  cardsGrid.querySelectorAll('.card').forEach((card) => {
    card.classList.add('a-revelar');
    observador.observe(card);
  });
}

function renderGrid(filter = 'todos') {
  filtroAtual = filter;
  cardsGrid.innerHTML = '';

  const procurado = normalizarBuscaDoCatalogo(buscaDoCatalogo);
  const nomeBate = (s) => normalizarBuscaDoCatalogo(`${textoDoSanto(s).nome} ${s.nome}`).includes(procurado);
  const resumoBate = (s) => normalizarBuscaDoCatalogo(`${textoDoSanto(s).resumo} ${s.resumo}`).includes(procurado);
  const filtrados = santosData.filter(s => {
    if (procurado && !nomeBate(s) && !(procurado.length >= 4 && resumoBate(s))) return false;
    if (filter === 'todos') return true;
    if (filter === 'favoritos') return ehFavorito(s.id);
    return s.categoria.includes(filter);
  });
  if (procurado) filtrados.sort((a, b) => Number(nomeBate(b)) - Number(nomeBate(a)));
  const contaDoCatalogo = document.getElementById('catalogo-conta');
  if (contaDoCatalogo) contaDoCatalogo.textContent = tr(filtrados.length === 1 ? '{n} santo' : '{n} santos', { n: filtrados.length });

  if (procurado && filtrados.length === 0) {
    const podeFazerQuiz = typeof abrirQuizDaLumina === 'function' && !(typeof modoInfantilAtivo === 'function' && modoInfantilAtivo()) && buscaDoCatalogo.trim().length >= 3;
    cardsGrid.innerHTML = `<p class="not-found-msg" style="grid-column: 1 / -1;">${tr('Não encontrei nenhum santo com esse nome.')}${podeFazerQuiz ? `<br><button type="button" class="catalogo-quiz-sugestao" id="catalogo-quiz-sugestao">${tr('Fazer um quiz sobre "{nome}"', { nome: escaparTextoDeOracao(buscaDoCatalogo.trim().slice(0, 60)) })}</button>` : ''}</p>`;
    const sugestao = document.getElementById('catalogo-quiz-sugestao');
    if (sugestao) sugestao.addEventListener('click', () => abrirQuizDaLumina({ digitado: buscaDoCatalogo.trim().slice(0, 80) }));
    return;
  }

  if (filter === 'favoritos' && filtrados.length === 0) {
    cardsGrid.innerHTML = `<p class="not-found-msg" style="grid-column: 1 / -1;">Você ainda não tem santos favoritos. Toque no marcador de um cartão para guardá-lo aqui.</p>`;
    return;
  }

  filtrados.forEach((santo, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.onclick = () => {
      if (typeof cortinaDeTroca === 'function') cortinaDeTroca('Abrindo a história...');
      showDetail(santo.id);
    };

    card.innerHTML = `
      <span class="card-colunas" aria-hidden="true"></span>
      <span class="card-brilho" aria-hidden="true"></span>
      <div class="card-img-wrapper" id="img-wrapper-${santo.id}">
        <svg class="card-img-placeholder" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <use href="#icon-aureola"></use>
        </svg>
      </div>
      <button class="btn-favorito" aria-label="Adicionar aos favoritos" aria-pressed="false"></button>
      <div class="card-content">
        <h3 class="card-title">
          <svg class="card-icon" viewBox="0 0 24 24"><use href="#icon-aureola"></use></svg>
          ${textoDoSanto(santo).nome}
        </h3>
        <p class="card-desc">${textoDoSanto(santo).resumo}</p>
        ${santo.festa && /^\d{2}-\d{2}$/.test(santo.festa) ? `<span class="card-festa">${tr('Festa: {data}', { data: festaPorExtenso(santo.festa) })}</span>` : ''}
      </div>
    `;

    cardsGrid.appendChild(card);
    ligarBotaoFavorito(card.querySelector('.btn-favorito'), santo.id);

    buscarImagemSanto(santo).then(imgUrl => {
      const wrapper = document.getElementById(`img-wrapper-${santo.id}`);
      if (imgUrl && wrapper) {
        wrapper.innerHTML = htmlDaFoto(imgUrl, santo.nome, 'card-img');
      }
    });
  });
  revelarCartoesDoCatalogo();
}

function iniciarBuscaDoCatalogo() {
  const campo = document.getElementById('catalogo-busca');
  if (!campo) return;
  const limpar = document.getElementById('catalogo-limpar');
  let espera = null;
  const aplicar = () => {
    buscaDoCatalogo = campo.value;
    if (limpar) limpar.hidden = !campo.value;
    renderGrid(filtroAtual);
  };
  campo.addEventListener('input', () => {
    if (limpar) limpar.hidden = !campo.value;
    clearTimeout(espera);
    espera = setTimeout(aplicar, 160);
  });
  campo.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && campo.value) { evento.preventDefault(); campo.value = ''; aplicar(); }
    if (evento.key === 'Enter') campo.blur();
  });
  if (limpar) {
    limpar.addEventListener('click', (evento) => {
      evento.preventDefault();
      campo.value = '';
      aplicar();
      campo.focus();
    });
  }
}

function itensDaFaixaDeHoje() {
  const faixa = document.getElementById('hoje-faixa');
  if (!faixa) return [];
  return Array.from(faixa.querySelectorAll(':scope > section:not(#santo-do-dia), #santo-do-dia > .sdd-card')).filter((item) => item.offsetWidth > 0);
}

function atualizarPontosDeHoje() {
  const faixa = document.getElementById('hoje-faixa');
  const pontos = document.getElementById('hoje-pontos');
  if (!faixa || !pontos) return;
  const itens = itensDaFaixaDeHoje();
  const rolavel = faixa.scrollWidth > faixa.clientWidth + 4;
  if (!rolavel || itens.length < 2) { pontos.innerHTML = ''; return; }
  if (pontos.children.length !== itens.length) pontos.innerHTML = itens.map(() => '<i></i>').join('');
  const fim = faixa.scrollLeft + faixa.clientWidth >= faixa.scrollWidth - 4;
  const meio = faixa.scrollLeft + faixa.clientWidth / 2;
  let ativo = 0;
  itens.forEach((item, i) => { if (item.offsetLeft <= meio) ativo = i; });
  if (fim) ativo = itens.length - 1;
  Array.from(pontos.children).forEach((ponto, i) => ponto.classList.toggle('ativo', i === ativo));
}

function iniciarFaixaDeHoje() {
  const faixa = document.getElementById('hoje-faixa');
  if (!faixa) return;
  let pedido = 0;
  let mexeu = false;
  ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach((tipo) => faixa.addEventListener(tipo, () => { mexeu = true; }, { passive: true }));
  const voltarAoComeco = () => { if (!mexeu && faixa.scrollLeft) faixa.scrollLeft = 0; atualizarPontosDeHoje(); };
  faixa.addEventListener('scroll', () => {
    if (pedido) return;
    pedido = requestAnimationFrame(() => { pedido = 0; atualizarPontosDeHoje(); });
  }, { passive: true });
  window.addEventListener('resize', atualizarPontosDeHoje);
  [300, 900, 1500, 2500, 4000].forEach((ms) => setTimeout(voltarAoComeco, ms));
  document.querySelectorAll('#atalhos-app > .atalho-cartao').forEach((cartao, i) => cartao.style.setProperty('--i', i));
}

function medirAlturaDoTopo() {
  const barra = document.querySelector('.navbar');
  if (barra) document.documentElement.style.setProperty('--altura-do-topo', `${barra.offsetHeight}px`);
}

function pararLeituraDeBiografia() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function textoLimpo(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function ligarBotaoOuvir(santo) {
  const botao = document.getElementById('btn-ouvir-bio');
  const rotulo = document.getElementById('btn-ouvir-texto');
  if (!botao) return;

  if (!('speechSynthesis' in window)) {
    botao.style.display = 'none';
    return;
  }

  botao.addEventListener('click', () => {
    if (window.speechSynthesis.speaking) {
      pararLeituraDeBiografia();
      rotulo.textContent = textoDaInterface('ouvir_biografia');
      botao.classList.remove('ouvindo');
      return;
    }

    const textos = textoDoSanto(santo);
    const texto = `${textos.nome}. ${textoLimpo(typeof textoParaOuvirDoSanto === 'function' ? textoParaOuvirDoSanto(santo, textos) : textos.texto)}`;
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = (!textos.traduzido || idiomaAtual === 'pt') ? 'pt-BR' : (idiomaAtual === 'en' ? 'en-US' : 'es-ES');
    fala.rate = 0.95;

    fala.onend = () => {
      rotulo.textContent = textoDaInterface('ouvir_biografia');
      botao.classList.remove('ouvindo');
    };
    fala.onerror = () => {
      rotulo.textContent = textoDaInterface('ouvir_biografia');
      botao.classList.remove('ouvindo');
    };

    window.speechSynthesis.speak(fala);
    rotulo.textContent = textoDaInterface('parar_leitura');
    botao.classList.add('ouvindo');
  });
}

const PAGINAS_PARA_VOLTAR = {
  'view-trilhas': 'view-trilhas',
  'view-licao': 'view-trilhas',
  'view-ranking': 'view-ranking',
  'view-terco': 'view-terco',
  'view-ia': 'view-ia',
  'view-padroeiro': 'view-padroeiro',
  'view-oracoes': 'view-oracoes',
  'view-leitura': 'view-leitura',
  'view-planos': 'view-planos',
};
let origemDaBiografia = null;

function idDaPaginaVisivel() {
  const ativa = document.querySelector('.view.active');
  if (ativa) return ativa.id;
  const aberta = Array.from(document.querySelectorAll('.view')).find(v => v.style.display === 'block');
  return aberta ? aberta.id : null;
}

function atualizarBotaoVoltarDaBiografia() {
  const rotulo = btnBack ? btnBack.querySelector('span') : null;
  if (!rotulo) return;
  const voltaParaOutraPagina = Boolean(PAGINAS_PARA_VOLTAR[origemDaBiografia]) || origemDaBiografia === 'catalogo-interno';
  const chave = voltaParaOutraPagina ? 'voltar' : 'voltar_inicio';
  rotulo.dataset.i18n = chave;
  rotulo.textContent = textoDaInterface(chave);
}

function showDetail(id) {
  const santo = santosData.find(s => s.id === id);
  if (!santo) return;

  const deOnde = idDaPaginaVisivel();
  if (deOnde && deOnde !== 'view-detail') {
    origemDaBiografia = deOnde === 'view-home' && document.body.classList.contains('catalogo-interno') ? 'catalogo-interno' : deOnde;
  }
  atualizarBotaoVoltarDaBiografia();

  pararLeituraDeBiografia();
  closeSidebar();
  closeSearch();
  bioContainer.classList.remove('animate-in');
  bioArticle.dataset.santoId = santo.id;

  document.querySelectorAll('.view').forEach(v => {
    if (v !== viewDetail) v.classList.remove('active');
  });
  setTimeout(() => {
    document.querySelectorAll('.view').forEach(v => {
      if (v !== viewDetail) v.style.display = 'none';
    });
    viewDetail.style.display = 'block';

    const textos = textoDoSanto(santo);
    const avisoTraducao = (!textos.traduzido)
      ? `<p class="bio-aviso-traducao" data-i18n="aviso_traducao">${(TRADUCOES[idiomaAtual] || {}).aviso_traducao || ''}</p>`
      : '';

    const trilhaDoSanto = (typeof trilhasLocais === 'function') ? trilhasLocais().find(t => t.santoId === santo.id)
      : ((typeof TRILHAS !== 'undefined') ? TRILHAS.find(t => t.santoId === santo.id) : null);

    bioArticle.innerHTML = `
      <div class="bio-header">
        <h2 class="bio-title">
          <svg viewBox="0 0 24 24" width="30" height="30" style="vertical-align: middle; margin-right:8px;"><use href="#icon-aureola"></use></svg>
          ${textos.nome}
        </h2>
      </div>
      <div class="bio-img-wrapper" id="bio-img-wrapper"></div>
      ${avisoTraducao}
      <button class="btn-ouvir" id="btn-ouvir-bio">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
        <span id="btn-ouvir-texto">${textoDaInterface('ouvir_biografia')}</span>
      </button>
      <div class="bio-text">
        ${textos.texto}
      </div>
      <div class="bio-oracao-e-frases" id="bio-oracao-e-frases"></div>
      ${botaoDeDevocao(santo.id)}
      ${trilhaDoSanto ? `
      <button class="btn-ask-ai btn-fazer-trilha" id="btn-fazer-trilha">
        <svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-trilha"></use></svg>
        ${textoDaInterface('fazer_trilha', { santo: trilhaDoSanto.santo })}
      </button>` : ''}
      <button class="btn-ask-ai btn-quiz-santo" id="btn-quiz-santo">
        <svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-lampada"></use></svg>
        ${tr('Fazer o quiz sobre {santo}', { santo: textos.nome })}
      </button>
      <button class="btn-ask-ai" id="btn-ask-ai-santo">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.34 6.34l2.83 2.83M14.83 14.83l2.83 2.83M17.66 6.34l-2.83 2.83M9.17 14.83l-2.83 2.83"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>
        ${textoDaInterface('perguntar_lumina', { santo: textos.nome })}
      </button>
    `;

    ligarBotaoOuvir(santo);
    if (typeof colocarHistoriaCompleta === 'function') colocarHistoriaCompleta(santo);
    if (typeof preencherOracaoEFrasesDoSanto === 'function') preencherOracaoEFrasesDoSanto(santo, document.getElementById('bio-oracao-e-frases'));

    const btnQuizSanto = document.getElementById('btn-quiz-santo');
    if (btnQuizSanto) {
      btnQuizSanto.addEventListener('click', () => {
        pararLeituraDeBiografia();
        if (typeof abrirQuizDaLumina === 'function') abrirQuizDaLumina({ santoId: santo.id });
      });
    }
    const btnFazerTrilha = document.getElementById('btn-fazer-trilha');
    if (btnFazerTrilha && trilhaDoSanto) {
      btnFazerTrilha.addEventListener('click', () => {
        pararLeituraDeBiografia();
        abrirTrilhas(trilhaDoSanto.slug);
      });
    }

    const btnAskAiSanto = document.getElementById('btn-ask-ai-santo');
    if (btnAskAiSanto) {
      btnAskAiSanto.addEventListener('click', () => {
        mudarDeView('view-ia');
        setTimeout(() => {
          const luminaInput = document.getElementById('lumina-input');
          if (luminaInput) {
            luminaInput.value = tr('Me conte sobre {nome}.', { nome: textoDoSanto(santo).nome });
            luminaInput.focus();
            const enviar = document.getElementById('lumina-enviar');
            if (enviar && !enviar.disabled) enviar.click();
          }
        }, 300);
      });
    }

    buscarImagemSanto(santo, true).then(imgUrl => {
      const bioImgWrapper = document.getElementById('bio-img-wrapper');
      if (imgUrl) {
        bioImgWrapper.innerHTML = htmlDaFoto(imgUrl, santo.nome, 'bio-img');
      } else {
        bioImgWrapper.style.display = 'none';
      }
    });

    btnShare.onclick = () => {
      const shareData = {
        title: `Lumina Sancti - ${textoDoSanto(santo).nome}`,
        text: tr('Leia a inspiradora história de {nome} no Lumina Sancti!', { nome: textoDoSanto(santo).nome }),
        url: window.location.href,
      };
      if (navigator.share) {
        navigator.share(shareData).catch(console.error);
      } else {
        navigator.clipboard.writeText(`${shareData.title}: ${shareData.url}`);
        alert('Link copiado para a área de transferência!');
      }
    };

    setTimeout(() => {
      viewDetail.classList.add('active');
      bioContainer.classList.add('animate-in');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);

  }, 400);
}

btnBack.addEventListener('click', () => {
  pararLeituraDeBiografia();
  const destino = PAGINAS_PARA_VOLTAR[origemDaBiografia];
  if (destino) {
    bioContainer.classList.remove('animate-in');
    mudarDeView(destino);
    return;
  }
  const catalogoInterno = origemDaBiografia === 'catalogo-interno';
  viewDetail.classList.remove('active');
  bioContainer.classList.remove('animate-in');
  setTimeout(() => {
    viewDetail.style.display = 'none';
    document.body.classList.toggle('catalogo-interno', catalogoInterno);
    if (typeof aplicarTemaDaPagina === 'function') aplicarTemaDaPagina('view-home');
    viewHome.style.display = 'block';

    setTimeout(() => {
      viewHome.classList.add('active');
      document.getElementById('materias').scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, 400);
});

let origemDoCatalogo = null;

function abrirCatalogo() {
  const atual = idDaPaginaVisivel();
  if (atual === 'view-home' && document.body.classList.contains('catalogo-interno')) return false;
  const interno = true;
  if (interno) {
    if (atual === 'view-detail') {
      if (origemDaBiografia !== 'catalogo-interno') origemDoCatalogo = PAGINAS_PARA_VOLTAR[origemDaBiografia] || null;
    } else {
      origemDoCatalogo = PAGINAS_PARA_VOLTAR[atual] || null;
    }
  }
  closeSidebar();
  mudarDeView('view-home', { catalogoInterno: interno });
  if (!interno) setTimeout(() => document.getElementById('materias').scrollIntoView({ behavior: 'smooth' }), 400);
  return true;
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const filter = btn.dataset.filter;

    filterBtns.forEach(b => b.classList.remove('active'));

    document.querySelectorAll(`[data-filter="${filter}"]`).forEach(b => {
      b.classList.add('active');
    });

    if (window.innerWidth < 768) {
      closeSidebar();
    }

    if (!abrirCatalogo()) document.getElementById('materias').scrollIntoView({ behavior: 'smooth' });

    setTimeout(() => {
      renderGrid(filter);
    }, 100);
  });
});

const btnVoltarDoCatalogo = document.getElementById('btn-voltar-catalogo');
if (btnVoltarDoCatalogo) {
  btnVoltarDoCatalogo.addEventListener('click', () => mudarDeView('view-home'));
}
const botaoInicioDoMenu = document.getElementById('nav-inicio');
if (botaoInicioDoMenu) {
  botaoInicioDoMenu.addEventListener('click', () => {
    closeSidebar();
    mudarDeView('view-home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  });
}

function openSidebar() {
  desenharPerfilNoMenu();
  clearTimeout(fimDoFechamentoDoMenu);
  sidebar.classList.remove('fechando');
  menuBtn.classList.remove('menu-btn-pulso');
  void menuBtn.offsetWidth;
  menuBtn.classList.add('menu-btn-pulso');
  overlay.classList.add('menu-luz');
  let ordem = 0;
  sidebar.querySelectorAll('.sidebar-header, .sidebar-nav > *, .sidebar-decoration').forEach((item) => {
    if (item.hidden || getComputedStyle(item).display === 'none') return;
    item.style.setProperty('--i', String(Math.min(ordem, 24)));
    ordem += 1;
  });
  sidebar.classList.add('open');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

let fimDoFechamentoDoMenu = null;

function closeSidebar() {
  if (sidebar.classList.contains('open')) {
    sidebar.classList.add('fechando');
    clearTimeout(fimDoFechamentoDoMenu);
    fimDoFechamentoDoMenu = setTimeout(() => {
      sidebar.classList.remove('fechando');
      overlay.classList.remove('menu-luz');
      menuBtn.classList.remove('menu-btn-pulso');
    }, 480);
  }
  sidebar.classList.remove('open');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

menuBtn.addEventListener('click', openSidebar);
closeMenuBtn.addEventListener('click', closeSidebar);
overlay.addEventListener('click', () => {
  closeSidebar();
  closeSearch();
});
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && sidebar.classList.contains('open')) closeSidebar();
});

function openSearch() {
  searchModal.classList.add('active');
  searchInput.value = '';
  searchResults.innerHTML = '';
  setTimeout(() => searchInput.focus(), 100);
}

function closeSearch() {
  searchModal.classList.remove('active');
}

searchBtn.addEventListener('click', openSearch);
closeSearchBtn.addEventListener('click', closeSearch);
searchModal.addEventListener('click', (e) => { if (e.target === searchModal) closeSearch(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && searchModal.classList.contains('active')) closeSearch(); });

const PALAVRAS_DE_TITULO_NA_BUSCA = new Set([
  'sao', 'santo', 'santa', 'santos', 'santas', 'san', 'saint', 'saints', 'st', 'ste', 'sainte',
  'beato', 'beata', 'beatos', 'blessed', 'papa', 'pope', 'the', 'de', 'da', 'do', 'das', 'dos',
  'of', 'del', 'la', 'las', 'los', 'el', 'e', 'y', 'and', 'di', 'du',
]);

function termosDaBuscaDeSantos(texto) {
  return BuscaInteligente.normalizar(texto).split(' ').filter((p) => p.length > 1 && !PALAVRAS_DE_TITULO_NA_BUSCA.has(p));
}

function nomesDoSantoParaBusca(santo) {
  const outros = (typeof NOMES_DOS_SANTOS_EM_OUTRAS_LINGUAS !== 'undefined' && NOMES_DOS_SANTOS_EM_OUTRAS_LINGUAS[santo.id]) || [];
  return BuscaInteligente.normalizar([santo.nome, textoDoSanto(santo).nome].concat(outros).join(' '));
}

function termoAparece(termo, texto, palavrasDoTexto) {
  if (texto.includes(termo)) return true;
  if (termo.length < 4) return false;
  const limite = termo.length >= 7 ? 2 : 1;
  return palavrasDoTexto.some((p) => Math.abs(p.length - termo.length) <= limite && BuscaInteligente.distancia(termo, p, limite) <= limite);
}

function pontuarSantoNaBusca(santo, termos) {
  const nomes = nomesDoSantoParaBusca(santo);
  if (termos.every((t) => nomes.includes(t))) return 3;
  const palavrasDosNomes = nomes.split(' ');
  if (termos.every((t) => termoAparece(t, nomes, palavrasDosNomes))) return 2;
  const resumo = BuscaInteligente.normalizar(textoDoSanto(santo).resumo);
  if (termos.every((t) => nomes.includes(t) || resumo.includes(t))) return 1;
  return 0;
}

function buscarSantos(texto) {
  const termos = termosDaBuscaDeSantos(texto);
  if (termos.length === 0) {
    const inteiro = BuscaInteligente.normalizar(texto);
    return inteiro ? santosData.filter((s) => nomesDoSantoParaBusca(s).includes(inteiro)) : [];
  }
  return santosData
    .map((santo, ordem) => ({ santo, ordem, pontos: pontuarSantoNaBusca(santo, termos) }))
    .filter((x) => x.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos || a.ordem - b.ordem)
    .map((x) => x.santo);
}

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim();
  searchResults.innerHTML = '';

  if (query.length < 2) return;

  const match = buscarSantos(query);

  if (match.length === 0) {
    searchResults.innerHTML = '<div class="not-found-msg">Nenhum santo ou beato encontrado.</div>';
    return;
  }

  match.forEach((santo, index) => {
    const item = document.createElement('div');
    item.className = 'search-result-item';
    item.style.animationDelay = `${index * 0.05}s`;
    const fotoDoResultado = typeof enderecoDaFotoDoSanto === 'function' ? enderecoDaFotoDoSanto(santo.id) : '';
    const diaDaFesta = /^(\d{2})-(\d{2})$/.exec(santo.data || santo.festa || '');
    const festaDoResultado = diaDaFesta ? new Date(2024, Number(diaDaFesta[1]) - 1, Number(diaDaFesta[2])).toLocaleDateString(typeof localDoIdioma === 'function' ? localDoIdioma() : 'pt-BR', { day: 'numeric', month: 'long' }) : '';
    item.innerHTML = `
      <span class="search-result-foto">${fotoDoResultado ? `<img src="${fotoDoResultado}" alt="" loading="lazy">` : ''}</span>
      <span class="search-result-textos">
        <span class="search-result-title">${textoDoSanto(santo).nome}</span>
        <span class="search-result-desc">${textoDoSanto(santo).resumo.substring(0, 90)}...</span>
        ${festaDoResultado ? `<span class="search-result-festa">${tr('Festa: {data}', { data: festaDoResultado })}</span>` : ''}
      </span>
    `;
    item.onclick = () => {
      closeSearch();
      if (typeof cortinaDeTroca === 'function') cortinaDeTroca('Abrindo a história...');
      showDetail(santo.id);
    };
    searchResults.appendChild(item);
  });
});

let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > lastScroll && currentScroll > 80) {
    navbar.classList.add('hidden');
    document.body.classList.add('topo-escondido');
  } else {
    navbar.classList.remove('hidden');
    document.body.classList.remove('topo-escondido');
  }
  lastScroll = currentScroll;
});

function rodarComSeguranca(nome, funcao) {
  try {
    funcao();
  } catch (erro) {
    console.error(`Lumina Sancti — falha ao iniciar "${nome}":`, erro);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  rodarComSeguranca('grade de santos', renderGrid);
  rodarComSeguranca('santo do dia', renderSantoDoDia);
  rodarComSeguranca('chuva de meteoros', iniciarChuvaDeMeteoros);
  rodarComSeguranca('seletor de idioma', iniciarSeletorDeIdioma);
  rodarComSeguranca('navegação de contas', iniciarNavegacaoDeContas);
  rodarComSeguranca('autenticação', iniciarAutenticacao);
  rodarComSeguranca('página de orações', iniciarPaginaDeOracoes);
  rodarComSeguranca('página do terço', iniciarPaginaDoTerco);
  rodarComSeguranca('página de padroeiro', iniciarPaginaDePadroeiro);
  rodarComSeguranca('menu lateral (novas páginas)', iniciarNavegacaoDoMenuLateral);
  rodarComSeguranca('compartilhar site', iniciarCompartilharSite);
  rodarComSeguranca('google, planos e instalar o app', iniciarContaGooglePlanosEApp);
});

const ORACOES = [
  { id: 'sinal-da-cruz', titulo: 'Sinal da Cruz', nomes: ['persignar', 'benzer-se', 'persignação'], texto: 'Em nome do Pai, e do Filho, e do Espírito Santo. Amém.' },
  { id: 'pai-nosso', titulo: 'Pai Nosso', nomes: ['Oração do Senhor', 'Our Father', 'Padre Nuestro'], texto: 'Pai Nosso que estais nos Céus,\nsantificado seja o Vosso nome,\nvenha a nós o Vosso reino,\nseja feita a Vossa vontade,\nassim na terra como no Céu.\nO pão nosso de cada dia nos dai hoje,\nperdoai-nos as nossas ofensas,\nassim como nós perdoamos a quem nos tem ofendido,\ne não nos deixeis cair em tentação,\nmas livrai-nos do mal.\nAmém.' },
  { id: 'ave-maria', titulo: 'Ave Maria', nomes: ['Saudação angélica', 'Hail Mary', 'Dios te salve, María'], texto: 'Ave Maria, cheia de graça, o Senhor é convosco,\nbendita sois vós entre as mulheres,\ne bendito é o fruto do vosso ventre, Jesus.\nSanta Maria, Mãe de Deus,\nrogai por nós, pecadores,\nagora e na hora da nossa morte.\nAmém.' },
  { id: 'gloria', titulo: 'Glória ao Pai', nomes: ['Glória', 'Doxologia', 'Glory Be', 'Gloria al Padre'], texto: 'Glória ao Pai, e ao Filho, e ao Espírito Santo,\ncomo era no princípio, agora e sempre.\nAmém.' },
  { id: 'credo', titulo: 'Credo dos Apóstolos', nomes: ['Creio', 'Símbolo dos Apóstolos', 'Profissão de fé', 'Creed', 'Credo'], texto: 'Creio em Deus Pai todo-poderoso, Criador do Céu e da Terra;\ne em Jesus Cristo, Seu único Filho, nosso Senhor,\nque foi concebido pelo poder do Espírito Santo,\nnasceu da Virgem Maria,\npadeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado,\ndesceu à mansão dos mortos,\nressuscitou ao terceiro dia,\nsubiu aos Céus,\nestá sentado à direita de Deus Pai todo-poderoso,\ndonde há de vir a julgar os vivos e os mortos.\nCreio no Espírito Santo,\nna Santa Igreja Católica,\nna comunhão dos Santos,\nna remissão dos pecados,\nna ressurreição da carne,\nna vida eterna.\nAmém.' },
  { id: 'salve-rainha', titulo: 'Salve Rainha', nomes: ['Salve Regina', 'Hail Holy Queen', 'Dios te salve, Reina y Madre'], texto: 'Salve, Rainha, Mãe de misericórdia,\nvida, doçura e esperança nossa, salve!\nA vós bradamos, os degredados filhos de Eva.\nA vós suspiramos, gemendo e chorando\nneste vale de lágrimas.\nEia, pois, advogada nossa,\nesses vossos olhos misericordiosos a nós volvei.\nE depois deste desterro, mostrai-nos Jesus,\nbendito fruto do vosso ventre, ó clemente, ó piedosa,\nó doce sempre Virgem Maria.\nRogai por nós, Santa Mãe de Deus,\npara que sejamos dignos das promessas de Cristo.\nAmém.' },
  { id: 'anjo-da-guarda', titulo: 'Anjo da Guarda', nomes: ['Angele Dei', 'Anjo guardião', 'Guardian Angel', 'Ángel de la Guarda'], texto: 'Anjo do Senhor, meu zeloso guarda,\npois a bondade divina me confiou a vós,\neu vos agradeço e vos peço que me assistais e defendais\nem todos os perigos, e me alcanceis o perdão de Deus.\nAmém.' },
  { id: 'ato-de-contricao', titulo: 'Ato de Contrição', nomes: ['Contrição', 'Act of Contrition', 'Acto de contrición'], texto: 'Meu Deus, eu me arrependo de todo o coração de todos os meus pecados,\ne os detesto porque, pecando, mereci Vossos castigos,\ne, sobretudo, porque Vos ofendi a Vós, que sois infinitamente bom e digno de ser amado sobre todas as coisas.\nProponho firmemente, com o auxílio da Vossa graça,\nnão mais pecar e evitar as ocasiões de pecado.\nAmém.' },
  { id: 'angelus', titulo: 'Angelus (O Anjo do Senhor)', nomes: ['Angelus', 'O Anjo do Senhor', 'Ângelus'], texto: 'O Anjo do Senhor anunciou a Maria, e ela concebeu do Espírito Santo. Ave Maria...\nEis aqui a serva do Senhor. Faça-se em mim segundo a Vossa palavra. Ave Maria...\nE o Verbo se fez carne. E habitou entre nós. Ave Maria...\nRogai por nós, Santa Mãe de Deus, para que sejamos dignos das promessas de Cristo.\nOremos: Infundi, Senhor, a Vossa graça em nossas almas, para que nós, que pela anunciação do Anjo conhecemos a encarnação de Vosso Filho, pela Sua paixão e cruz sejamos conduzidos à glória da ressurreição. Por Cristo, Senhor Nosso. Amém.' },
  { id: 'sao-miguel', titulo: 'Oração a São Miguel Arcanjo', nomes: ['São Miguel', 'Miguel Arcanjo', 'Saint Michael', 'San Miguel'], texto: 'São Miguel Arcanjo, defendei-nos no combate,\nsede o nosso refúgio contra as maldades e ciladas do demônio.\nOrdene-lhe Deus, instantemente o pedimos,\ne vós, príncipe da milícia celeste,\ncom o poder que Deus vos conferiu,\nprecipitai no inferno a Satanás\ne a todos os espíritos malignos,\nque andam pelo mundo para perder as almas.\nAmém.' },
  { id: 'santo-anjo', titulo: 'Santo Anjo do Senhor', nomes: ['Santo Anjo', 'Anjo da guarda (versão curta)'], texto: 'Santo Anjo do Senhor,\nmeu zeloso guardador,\nse a ti me confiou a piedade divina,\nsempre me rege, me guarda,\nme governa e me ilumina.\nAmém.' },
  { id: 'vinde-espirito-santo', titulo: 'Vinde, Espírito Santo', nomes: ['Veni Sancte Spiritus', 'Oração ao Espírito Santo', 'Ven, Espíritu Santo'], texto: 'Vinde, Espírito Santo, enchei os corações dos vossos fiéis\ne acendei neles o fogo do vosso amor.\nEnviai o vosso Espírito e tudo será criado,\ne renovareis a face da terra.\n\nOremos: Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos sempre da sua consolação. Por Cristo, Senhor nosso.\nAmém.' },
  { id: 'lembrai-vos', titulo: 'Lembrai-vos (Memorare)', nomes: ['Memorare', 'Lembrai-vos', 'Acordaos'], texto: 'Lembrai-vos, ó piíssima Virgem Maria,\nque nunca se ouviu dizer que algum daqueles que têm recorrido à vossa proteção,\nimplorado a vossa assistência e reclamado o vosso socorro,\nfosse por vós desamparado.\nAnimado eu, pois, com igual confiança,\na vós, ó Virgem entre todas singular, como a Mãe recorro,\nde vós me valho e, gemendo sob o peso dos meus pecados,\nme prostro a vossos pés.\nNão desprezeis as minhas súplicas, ó Mãe do Verbo de Deus humanado,\nmas dignai-vos de as ouvir propícia e de me alcançar o que vos rogo.\nAmém.' },
  { id: 'oracao-pela-paz', titulo: 'Oração pela paz (de São Francisco)', nomes: ['Oração de São Francisco', 'Instrumento de vossa paz'], nota: 'É tradicionalmente atribuída a São Francisco de Assis e combina com o espírito dele, mas o texto que conhecemos foi publicado só no começo do século XX.', texto: 'Senhor, fazei de mim um instrumento de vossa paz.\nOnde houver ódio, que eu leve o amor;\nonde houver ofensa, que eu leve o perdão;\nonde houver discórdia, que eu leve a união;\nonde houver dúvida, que eu leve a fé;\nonde houver erro, que eu leve a verdade;\nonde houver desespero, que eu leve a esperança;\nonde houver tristeza, que eu leve a alegria;\nonde houver trevas, que eu leve a luz.\nÓ Mestre, fazei que eu procure mais\nconsolar que ser consolado;\ncompreender que ser compreendido;\namar que ser amado.\nPois é dando que se recebe,\né perdoando que se é perdoado,\ne é morrendo que se vive para a vida eterna.' },
  { id: 'alma-de-cristo', titulo: 'Alma de Cristo', nomes: ['Anima Christi', 'Oração depois da Comunhão'], texto: 'Alma de Cristo, santificai-me.\nCorpo de Cristo, salvai-me.\nSangue de Cristo, inebriai-me.\nÁgua do lado de Cristo, lavai-me.\nPaixão de Cristo, confortai-me.\nÓ bom Jesus, ouvi-me.\nDentro de vossas chagas, escondei-me.\nNão permitais que eu me separe de vós.\nDo espírito maligno, defendei-me.\nNa hora da minha morte, chamai-me,\ne mandai-me ir para vós,\npara que com os vossos santos vos louve\npor todos os séculos dos séculos.\nAmém.' },
  { id: 'antes-das-refeicoes', titulo: 'Bênção antes das refeições', nomes: ['Bênção da mesa', 'Oração antes de comer', 'Benedic Domine'], texto: 'Abençoai-nos, Senhor,\na nós e a estes dons\nque da vossa bondade vamos receber.\nPor Cristo, Senhor nosso.\nAmém.' },
  { id: 'descanso-eterno', titulo: 'Pelos falecidos (Descanso eterno)', nomes: ['Requiem aeternam', 'Oração pelos mortos', 'Descanso eterno'], nota: 'Para uma só pessoa: "Dai-lhe, Senhor, o eterno descanso, e a luz perpétua o (a) ilumine. Descanse em paz. Amém."', texto: 'Dai-lhes, Senhor, o eterno descanso,\ne a luz perpétua os ilumine.\nDescansem em paz.\nAmém.' },
  { id: 'consagracao-nossa-senhora', titulo: 'Consagração a Nossa Senhora', nomes: ['Consagração a Maria'], texto: 'Ó minha Senhora e também minha Mãe,\neu me ofereço inteiramente todo a vós,\ne em prova da minha devoção\neu vos dou neste dia meus olhos, meus ouvidos, minha boca, meu coração\ne inteiramente todo o meu ser.\nE porque assim sou vosso, ó incomparável Mãe,\nguardai-me e defendei-me como coisa e propriedade vossa.\nAmém.' },
  { id: 'terco-da-misericordia', titulo: 'Terço da Misericórdia', nomes: ['Terço da Divina Misericórdia', 'Coroinha da Misericórdia', 'Chaplet of Divine Mercy', 'Coronilla de la Misericordia', 'Eterno Pai'], acao: 'misericordia', texto: 'Jesus o ensinou a Santa Faustina Kowalska. Reza-se com as contas do terço comum, de preferência às três da tarde, a Hora da Misericórdia.\n\nNas contas grandes: Eterno Pai, eu Vos ofereço o Corpo e o Sangue, a Alma e a Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.\n\nNas contas pequenas: Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.\n\nNo fim, três vezes: Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.' },
  { id: 'terco-mariano', titulo: 'Terço (Rosário)', nomes: ['Terço', 'Rosário', 'Santo Terço', 'Rezar o terço', 'Rosary', 'Rosario'], acao: 'terco', texto: 'Cinco dezenas, uma para cada mistério da vida de Jesus e de Maria: em cada uma, um Pai Nosso, dez Ave-Marias e um Glória. O site sugere os mistérios do dia e reza com você, passo a passo.' },
];

const SITUACOES_DE_ORACAO = [
  { rotulo: 'Medo e proteção', termos: ['medo', 'assustado', 'assustada', 'susto', 'pavor', 'pânico', 'perigo', 'proteção', 'proteger', 'protege', 'defesa', 'defender', 'livrar', 'livramento', 'maldade', 'mal', 'inimigo', 'demônio', 'diabo', 'satanás', 'tentação', 'batalha espiritual', 'combate', 'inveja', 'olho gordo', 'mau-olhado', 'assalto', 'violência', 'ameaça'], itens: ['sao-miguel', 'santo-anjo', 'anjo-da-guarda'] },
  { rotulo: 'Antes de dormir', termos: ['dormir', 'noite', 'sono', 'insônia', 'deitar', 'cama', 'pesadelo', 'boa noite', 'antes de dormir'], itens: ['santo-anjo', 'anjo-da-guarda', 'ato-de-contricao'] },
  { rotulo: 'Começar o dia', termos: ['manhã', 'acordar', 'acordei', 'levantar', 'bom dia', 'começar o dia', 'início do dia', 'oferecer o dia'], itens: ['sinal-da-cruz', 'consagracao-nossa-senhora', 'pai-nosso'] },
  { rotulo: 'Pedir perdão', termos: ['perdão', 'pecado', 'pecados', 'pequei', 'arrependimento', 'arrependido', 'arrependida', 'culpa', 'culpado', 'culpada', 'errei', 'confissão', 'confessar', 'remorso', 'contrição'], itens: ['ato-de-contricao', 'pai-nosso', 'terco-da-misericordia'] },
  { rotulo: 'Paz e perdoar alguém', termos: ['paz', 'briga', 'brigas', 'brigamos', 'discussão', 'raiva', 'ódio', 'rancor', 'mágoa', 'magoado', 'magoada', 'ofensa', 'perdoar', 'reconciliação', 'conflito', 'guerra', 'discórdia', 'vingança', 'inimizade'], itens: ['oracao-pela-paz', 'pai-nosso'] },
  { rotulo: 'Agradecer', termos: ['obrigado', 'obrigada', 'agradecer', 'agradecimento', 'gratidão', 'grato', 'grata', 'louvor', 'louvar', 'graça alcançada', 'graça recebida'], itens: ['gloria', 'consagracao-nossa-senhora', 'pai-nosso'] },
  { rotulo: 'Fé e dúvidas', termos: ['fé', 'dúvida', 'dúvidas', 'crer', 'acreditar', 'creio', 'descrença', 'incrédulo'], itens: ['credo', 'vinde-espirito-santo'] },
  { rotulo: 'Nossa Senhora', termos: ['nossa senhora', 'maria', 'virgem', 'mãe de deus', 'mãe do céu', 'mariana', 'mãezinha do céu'], itens: ['ave-maria', 'salve-rainha', 'lembrai-vos', 'consagracao-nossa-senhora', 'terco-mariano', 'angelus'] },
  { rotulo: 'Causas difíceis e urgentes', termos: ['difícil', 'impossível', 'causa impossível', 'causa difícil', 'urgente', 'urgência', 'desespero', 'desesperado', 'desesperada', 'socorro', 'ajuda', 'milagre', 'graça', 'súplica', 'pedido'], itens: ['lembrai-vos', 'terco-da-misericordia', 'pai-nosso'] },
  { rotulo: 'Tristeza e consolo', termos: ['triste', 'tristeza', 'chorar', 'choro', 'chorando', 'lágrimas', 'sofrimento', 'sofrendo', 'dor', 'consolo', 'consolação', 'depressão', 'deprimido', 'deprimida', 'solidão', 'sozinho', 'sozinha', 'abandono', 'desânimo', 'desanimado', 'desanimada'], itens: ['salve-rainha', 'lembrai-vos', 'terco-da-misericordia'] },
  { rotulo: 'Ansiedade e confiança', termos: ['ansiedade', 'ansioso', 'ansiosa', 'preocupação', 'preocupado', 'preocupada', 'nervoso', 'nervosa', 'estresse', 'angústia', 'angustiado', 'aflição', 'aflito', 'aflita', 'insegurança', 'confiança', 'confiar', 'entregar'], itens: ['terco-da-misericordia', 'lembrai-vos', 'pai-nosso'] },
  { rotulo: 'Pelos doentes', termos: ['doente', 'doença', 'enfermo', 'enferma', 'enfermidade', 'hospital', 'internado', 'internada', 'cirurgia', 'operação', 'cura', 'curar', 'saúde', 'câncer', 'tratamento', 'exame médico'], itens: ['terco-da-misericordia', 'lembrai-vos', 'ave-maria'] },
  { rotulo: 'Falecidos e luto', termos: ['morte', 'morrer', 'morreu', 'morreram', 'faleceu', 'falecimento', 'falecido', 'falecida', 'defunto', 'finado', 'finados', 'luto', 'velório', 'enterro', 'sepultamento', 'alma', 'almas', 'purgatório', 'missa de sétimo dia', 'agonia', 'hora da morte', 'moribundo'], itens: ['descanso-eterno', 'terco-da-misericordia', 'ave-maria'] },
  { rotulo: 'Antes das refeições', termos: ['comida', 'comer', 'refeição', 'refeições', 'almoço', 'almoçar', 'jantar', 'janta', 'café da manhã', 'alimento', 'alimentos', 'mesa', 'antes de comer'], itens: ['antes-das-refeicoes', 'pai-nosso'] },
  { rotulo: 'Estudos e decisões', termos: ['estudo', 'estudar', 'estudos', 'prova', 'provas', 'exame', 'vestibular', 'enem', 'concurso', 'faculdade', 'escola', 'entrevista', 'decisão', 'decidir', 'escolha', 'discernimento', 'sabedoria', 'inteligência', 'iluminar', 'luz'], itens: ['vinde-espirito-santo'] },
  { rotulo: 'Missa e Comunhão', termos: ['comunhão', 'comungar', 'eucaristia', 'missa', 'hóstia', 'depois da comunhão', 'adoração', 'santíssimo'], itens: ['alma-de-cristo', 'angelus'] },
  { rotulo: 'Espírito Santo', termos: ['espírito santo', 'pentecostes', 'dons', 'vinde espírito'], itens: ['vinde-espirito-santo'] },
  { rotulo: 'Hora da Misericórdia (15h)', termos: ['misericórdia', 'divina misericórdia', 'três da tarde', '3 da tarde', '15h', '15 horas', '15 00', 'hora da misericórdia', 'jesus eu confio', 'confio em vós', 'faustina'], itens: ['terco-da-misericordia'] },
  { rotulo: 'Ângelus (6h, 12h e 18h)', termos: ['meio dia', 'meio-dia', '12h', '18h', '6h', 'seis da tarde', 'seis da manhã', 'anunciação', 'encarnação'], itens: ['angelus'] },
  { rotulo: 'Viagem', termos: ['viagem', 'viajar', 'viajando', 'estrada', 'carro', 'ônibus', 'avião', 'dirigir', 'motorista', 'trânsito'], itens: ['santo-anjo', 'anjo-da-guarda', 'sao-miguel'] },
  { rotulo: 'Crianças e família', termos: ['criança', 'crianças', 'filho', 'filhos', 'filha', 'filhas', 'bebê', 'neto', 'neta', 'netos', 'família'], itens: ['anjo-da-guarda', 'santo-anjo', 'consagracao-nossa-senhora'] },
  { rotulo: 'Trabalho e sustento', termos: ['trabalho', 'emprego', 'desempregado', 'desempregada', 'desemprego', 'dinheiro', 'dívida', 'dívidas', 'contas', 'sustento', 'necessidade', 'fome', 'pão'], itens: ['pai-nosso', 'lembrai-vos'] },
  { rotulo: 'Santíssima Trindade', termos: ['trindade', 'santíssima trindade', 'deus pai', 'pai filho e espírito santo'], itens: ['gloria', 'sinal-da-cruz', 'credo'] },
];

const SUGESTOES_DE_BUSCA_DE_ORACAO = ['Estou com medo', 'Para dormir', 'Pedir perdão', 'Agradecer', 'Alguém doente', 'Ansiedade', 'Pelos falecidos', 'Antes de comer', 'Prova ou decisão', 'Nossa Senhora'];

const indicesDaBuscaDeOracao = {};

function idiomaDaBusca() {
  return typeof idiomaAtual !== 'undefined' && ['en', 'es'].includes(idiomaAtual) ? idiomaAtual : 'pt';
}

function chaveDoIndiceDaBusca() {
  const idioma = idiomaDaBusca();
  const comDicionario = idioma !== 'pt' && typeof dicionarioDasTelas === 'function' && dicionarioDasTelas() ? 1 : 0;
  return `${idioma}:${comDicionario}`;
}

function termosDaBuscaEmOutrosIdiomas(grupo, rotulo) {
  if (idiomaDaBusca() === 'pt' || typeof TERMOS_DE_BUSCA_POR_IDIOMA === 'undefined') return [];
  const termos = (TERMOS_DE_BUSCA_POR_IDIOMA[grupo] || {})[rotulo];
  return (termos && termos[idiomaDaBusca()]) || [];
}

function textoTraduzidoParaBusca(texto) {
  if (!texto || idiomaDaBusca() === 'pt' || typeof tr !== 'function') return '';
  const traduzido = tr(texto);
  return traduzido && traduzido !== texto ? traduzido : '';
}

function indiceDaBuscaDeOracao() {
  const chave = chaveDoIndiceDaBusca();
  if (!indicesDaBuscaDeOracao[chave]) {
    indicesDaBuscaDeOracao[chave] = {
      itens: BuscaInteligente.prepararItens(ORACOES.map((o) => {
        const titulo = textoTraduzidoParaBusca(o.titulo);
        return { id: o.id, nomes: [o.titulo].concat(titulo ? [titulo] : [], o.nomes || []), texto: o.texto, oracao: o };
      })).map((item) => {
        if (idiomaDaBusca() === 'pt') return item;
        const traduzido = textoTraduzidoParaBusca(item.oracao.texto);
        item.textoPreparado = null;
        if (traduzido) item.textoNormalizado = `${item.textoNormalizado} ${BuscaInteligente.normalizar(traduzido)}`;
        return item;
      }),
      situacoes: BuscaInteligente.prepararSituacoes(SITUACOES_DE_ORACAO.map((s) => Object.assign({}, s, {
        termos: s.termos.concat(termosDaBuscaEmOutrosIdiomas('oracoes', s.rotulo), [textoTraduzidoParaBusca(s.rotulo)].filter(Boolean)),
      }))),
    };
  }
  return indicesDaBuscaDeOracao[chave];
}

function buscarOracoes(consulta, limite) {
  if (typeof BuscaInteligente === 'undefined') return [];
  const indice = indiceDaBuscaDeOracao();
  return BuscaInteligente.buscar(consulta, indice.itens, indice.situacoes)
    .slice(0, limite || 4)
    .map((r) => ({ oracao: r.item.oracao, motivo: r.motivo, pontos: r.pontos }));
}

function escaparTextoDeOracao(texto) {
  return String(texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function botaoDaAcaoDaOracao(oracao) {
  if (oracao.acao === 'misericordia') return '<button type="button" class="filter-btn active oracao-acao" data-acao="misericordia">Rezar passo a passo</button>';
  if (oracao.acao === 'terco') return '<button type="button" class="filter-btn active oracao-acao" data-acao="terco">Rezar o terço passo a passo</button>';
  return '';
}

function htmlDaOracao(oracao, indice, extra) {
  const motivo = extra && extra.motivo ? `<span class="oracao-motivo">${tr('Para: {motivo}', { motivo: escaparTextoDeOracao(tr(extra.motivo)) })}</span>` : '';
  const selo = extra && extra.melhor ? '<span class="oracao-selo">Mais indicada</span>' : '';
  return `
    <div class="oracao-item${extra && extra.aberta ? ' aberta' : ''}${extra && extra.melhor ? ' oracao-destaque' : ''}" data-oracao="${oracao.id}" ${indice !== null ? `id="oracao-${indice}"` : ''}>
      <button class="oracao-pergunta" aria-expanded="${extra && extra.aberta ? 'true' : 'false'}">
        <span class="oracao-titulo-linha">${selo}<span>${escaparTextoDeOracao(oracao.titulo)}</span>${motivo}</span>
        <svg class="oracao-seta" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <div class="oracao-corpo">
        <p class="oracao-texto">${escaparTextoDeOracao(oracao.texto)}</p>
        ${oracao.nota ? `<p class="oracao-nota">${escaparTextoDeOracao(oracao.nota)}</p>` : ''}
        ${botaoDaAcaoDaOracao(oracao)}
      </div>
    </div>`;
}

function ligarItensDeOracao(container) {
  container.querySelectorAll('.oracao-item').forEach(item => {
    const botao = item.querySelector('.oracao-pergunta');
    botao.addEventListener('click', () => {
      const aberta = item.classList.toggle('aberta');
      botao.setAttribute('aria-expanded', aberta ? 'true' : 'false');
    });
  });
  container.querySelectorAll('.oracao-acao').forEach(botao => {
    botao.addEventListener('click', () => {
      if (botao.dataset.acao === 'misericordia') abrirTerco('misericordia');
      else abrirTerco(null);
    });
  });
}

let atalhoDaBuscaDeOracao = null;

function mostrarResultadoDaBuscaDeOracao(consulta) {
  const area = document.getElementById('oracao-resultado');
  if (!area) return;
  const texto = consulta.trim();
  if (!texto) { area.innerHTML = ''; return; }
  const achadas = buscarOracoes(texto, 4);
  if (!achadas.length) {
    area.innerHTML = `
      <div class="oracao-sem-resultado">
        <p>${tr('Não encontrei uma oração para "{texto}". Tente contar com outras palavras (por exemplo: "medo", "doença", "agradecer") ou pergunte à Lumina.', { texto: escaparTextoDeOracao(texto) })}</p>
        <button type="button" class="btn-ask-ai" id="oracao-perguntar-lumina">Perguntar à Lumina</button>
      </div>`;
    const botao = document.getElementById('oracao-perguntar-lumina');
    if (botao) botao.addEventListener('click', () => {
      mudarDeView('view-ia');
      setTimeout(() => {
        const campo = document.getElementById('lumina-input');
        if (campo) { campo.value = tr('Que oração posso rezar para: {texto}?', { texto }); campo.focus(); }
      }, 300);
    });
    return;
  }
  const [melhor, ...outras] = achadas;
  area.innerHTML = `
    ${htmlDaOracao(melhor.oracao, null, { melhor: true, aberta: true, motivo: melhor.motivo })}
    ${outras.length ? `<p class="oracao-outras-titulo">Também podem ajudar</p>${outras.map(r => htmlDaOracao(r.oracao, null, { motivo: r.motivo })).join('')}` : ''}`;
  ligarItensDeOracao(area);
}

function iniciarPaginaDeOracoes() {
  const container = document.getElementById('lista-oracoes');
  if (!container) return;
  if (typeof iniciarBibliotecaDeOracoes === 'function') {
    iniciarBibliotecaDeOracoes();
    return;
  }

  container.innerHTML = ORACOES.map((o, i) => htmlDaOracao(o, i, null)).join('');
  ligarItensDeOracao(container);

  const campo = document.getElementById('oracao-busca');
  const sugestoes = document.getElementById('oracao-sugestoes');
  if (campo) {
    let espera = null;
    campo.addEventListener('input', () => {
      atalhoDaBuscaDeOracao = null;
      clearTimeout(espera);
      espera = setTimeout(() => mostrarResultadoDaBuscaDeOracao(campo.value), 150);
    });
    document.addEventListener('lumina-idioma', () => {
      if (!campo.value.trim()) return;
      if (atalhoDaBuscaDeOracao) {
        campo.value = tr(atalhoDaBuscaDeOracao);
        mostrarResultadoDaBuscaDeOracao(atalhoDaBuscaDeOracao);
      } else {
        mostrarResultadoDaBuscaDeOracao(campo.value);
      }
    });
    campo.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { clearTimeout(espera); mostrarResultadoDaBuscaDeOracao(campo.value); }
    });
  }
  if (sugestoes && campo) {
    sugestoes.innerHTML = SUGESTOES_DE_BUSCA_DE_ORACAO.map(s => `<button type="button" class="busca-atalho" data-busca="${s}">${s}</button>`).join('');
    sugestoes.querySelectorAll('.busca-atalho').forEach(botao => {
      botao.addEventListener('click', () => {
        campo.value = botao.textContent;
        atalhoDaBuscaDeOracao = botao.dataset.busca || null;
        mostrarResultadoDaBuscaDeOracao(botao.dataset.busca || campo.value);
      });
    });
  }

  const btnVoltar = document.getElementById('btn-back-oracoes');
  if (btnVoltar) btnVoltar.addEventListener('click', () => mudarDeView('view-home'));
}

const MISTERIOS_DO_TERCO = {
  gozosos: {
    nome: 'Mistérios Gozosos',
    dias: 'Segunda-feira e Sábado',
    lista: [
      { titulo: '1º Mistério Gozoso — A Anunciação', texto: 'O anjo Gabriel anuncia a Maria que ela será a mãe do Salvador, e ela responde com um "sim" total: "Eis aqui a serva do Senhor". Peçamos a graça da humildade.' },
      { titulo: '2º Mistério Gozoso — A Visitação', texto: 'Maria visita sua prima Isabel, grávida de João Batista, e a criança salta de alegria no ventre. Peçamos a graça da caridade com o próximo.' },
      { titulo: '3º Mistério Gozoso — A Natividade', texto: 'Jesus nasce em Belém, numa manjedoura, na mais simples pobreza. Peçamos a graça do desapego e da simplicidade de coração.' },
      { titulo: '4º Mistério Gozoso — A Apresentação no Templo', texto: 'Maria e José apresentam o Menino Jesus no Templo, cumprindo a Lei, e o ancião Simeão o reconhece como o Salvador. Peçamos a graça da obediência.' },
      { titulo: '5º Mistério Gozoso — O Encontro de Jesus no Templo', texto: 'Depois de perdê-lo por três dias, Maria e José encontram o Menino Jesus ensinando os doutores no Templo. Peçamos a graça de buscar sempre a Deus.' },
    ],
  },
  dolorosos: {
    nome: 'Mistérios Dolorosos',
    dias: 'Terça-feira e Sexta-feira',
    lista: [
      { titulo: '1º Mistério Doloroso — A Agonia no Horto', texto: 'Jesus, no Horto das Oliveiras, sua sangue diante da angústia da paixão que se aproxima, mas se entrega à vontade do Pai. Peçamos a graça da confiança em Deus.' },
      { titulo: '2º Mistério Doloroso — A Flagelação', texto: 'Jesus é açoitado cruelmente por ordem de Pilatos. Peçamos a graça da pureza e do domínio dos sentidos.' },
      { titulo: '3º Mistério Doloroso — A Coroação de Espinhos', texto: 'Os soldados zombam de Jesus, coroando-o de espinhos como "rei dos judeus". Peçamos a graça de suportar as humilhações com paciência.' },
      { titulo: '4º Mistério Doloroso — Jesus Carrega a Cruz', texto: 'Jesus carrega a cruz pesada até o Calvário, caindo e se levantando. Peçamos a graça da paciência nas provações da vida.' },
      { titulo: '5º Mistério Doloroso — A Crucificação e Morte de Jesus', texto: 'Jesus morre na cruz por amor a cada um de nós, perdoando até seus algozes. Peçamos a graça de saber perdoar como Ele perdoou.' },
    ],
  },
  gloriosos: {
    nome: 'Mistérios Gloriosos',
    dias: 'Quarta-feira e Domingo',
    lista: [
      { titulo: '1º Mistério Glorioso — A Ressurreição', texto: 'Jesus ressuscita ao terceiro dia, vencendo definitivamente a morte. Peçamos a graça da fé viva.' },
      { titulo: '2º Mistério Glorioso — A Ascensão', texto: 'Jesus sobe aos Céus diante dos apóstolos, prometendo enviar o Espírito Santo. Peçamos a graça da esperança na vida eterna.' },
      { titulo: '3º Mistério Glorioso — A Descida do Espírito Santo', texto: 'O Espírito Santo desce sobre Maria e os apóstolos em Pentecostes, dando início à missão da Igreja. Peçamos os dons do Espírito Santo.' },
      { titulo: '4º Mistério Glorioso — A Assunção de Nossa Senhora', texto: 'Maria é levada, de corpo e alma, à glória do Céu. Peçamos a graça de uma vida voltada para as coisas do alto.' },
      { titulo: '5º Mistério Glorioso — A Coroação de Nossa Senhora', texto: 'Maria é coroada Rainha do Céu e da Terra. Peçamos a graça de sermos fiéis a Cristo até o fim, como ela foi.' },
    ],
  },
  luminosos: {
    nome: 'Mistérios Luminosos',
    dias: 'Quinta-feira',
    lista: [
      { titulo: '1º Mistério Luminoso — O Batismo de Jesus no Jordão', texto: 'Jesus é batizado por João Batista, e o Pai o proclama "Filho amado" enquanto o Espírito desce como pomba. Peçamos a graça de viver o nosso próprio batismo.' },
      { titulo: '2º Mistério Luminoso — As Bodas de Caná', texto: 'Jesus realiza seu primeiro milagre a pedido de Maria, transformando água em vinho. Peçamos a graça de confiar na intercessão de Maria.' },
      { titulo: '3º Mistério Luminoso — O Anúncio do Reino de Deus', texto: 'Jesus anuncia o Reino de Deus e chama todos à conversão e à misericórdia. Peçamos a graça de uma conversão sincera.' },
      { titulo: '4º Mistério Luminoso — A Transfiguração', texto: 'Jesus se transfigura diante de Pedro, Tiago e João, revelando sua glória divina. Peçamos a graça de reconhecer a presença de Deus em nossa vida.' },
      { titulo: '5º Mistério Luminoso — A Instituição da Eucaristia', texto: 'Na Última Ceia, Jesus institui a Eucaristia, entregando-se como pão e vinho. Peçamos a graça de amar cada vez mais a Eucaristia.' },
    ],
  },
};

const TERCO_DA_MISERICORDIA = {
  nome: 'Terço da Misericórdia',
  dias: 'Hora da Misericórdia · 15h',
  descricao: 'Ensinado por Jesus a Santa Faustina. Reza-se com as contas do terço comum.',
  oracoes: {
    expirastes: 'Expirastes, Jesus, mas a fonte de vida jorrou para as almas, e o oceano de misericórdia se abriu para o mundo inteiro. Ó fonte de vida, insondável misericórdia divina, envolvei o mundo inteiro e derramai-Vos sobre nós.',
    sangueEAgua: 'Ó Sangue e Água, que jorrastes do Coração de Jesus como fonte de misericórdia para nós, eu confio em Vós!',
    eternoPai: 'Eterno Pai, eu Vos ofereço o Corpo e o Sangue, a Alma e a Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.',
    dolorosaPaixao: 'Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.',
    deusSanto: 'Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.',
    oracaoFinal: 'Ó Deus Eterno, em quem a misericórdia é infinita e o tesouro da compaixão inesgotável, olhai-nos com bondade e aumentai em nós a Vossa misericórdia, para que nos momentos difíceis não desesperemos nem desanimemos, mas, com grande confiança, nos submetamos à Vossa santa vontade, que é o próprio Amor e Misericórdia.',
  },
};

function misterioSugeridoHoje() {
  const diaSemana = new Date().getDay();
  if (diaSemana === 1 || diaSemana === 6) return 'gozosos';
  if (diaSemana === 2 || diaSemana === 5) return 'dolorosos';
  if (diaSemana === 4) return 'luminosos';
  return 'gloriosos';
}

function montarPassosDoTerco(chaveMisterio) {
  if (chaveMisterio === 'misericordia') return montarPassosDoTercoDaMisericordia();
  const conjunto = MISTERIOS_DO_TERCO[chaveMisterio];
  const passos = [
    { titulo: 'Sinal da Cruz', texto: ORACOES[0].texto, lugar: { tipo: 'cruz' } },
    { titulo: 'Credo dos Apóstolos', texto: ORACOES[4].texto, lugar: { tipo: 'cruz' } },
    { titulo: 'Pai Nosso', texto: ORACOES[1].texto, lugar: { tipo: 'pingente-grande' } },
    { titulo: '3 Ave-Marias (fé, esperança e caridade)', texto: ORACOES[2].texto, contas: 3, lugar: { tipo: 'pingente-pequenas' } },
    { titulo: 'Glória ao Pai', texto: ORACOES[3].texto, lugar: { tipo: 'medalha' } },
  ];

  conjunto.lista.forEach((misterio, dezena) => {
    passos.push({ titulo: misterio.titulo, texto: misterio.texto, misterio: true, lugar: { tipo: 'grande', dezena } });
    passos.push({ titulo: 'Pai Nosso', texto: ORACOES[1].texto, lugar: { tipo: 'grande', dezena } });
    passos.push({ titulo: '10 Ave-Marias', texto: ORACOES[2].texto, contas: 10, lugar: { tipo: 'pequenas', dezena } });
    passos.push({ titulo: 'Glória ao Pai + Jaculatória', texto: `${ORACOES[3].texto}\n\nÓ meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o Céu, principalmente as que mais precisarem.`, lugar: { tipo: 'fim-da-dezena', dezena } });
  });

  passos.push({ titulo: 'Salve Rainha', texto: ORACOES[5].texto, lugar: { tipo: 'medalha' } });
  passos.push({ titulo: 'Para encerrar', texto: 'Em nome do Pai, e do Filho, e do Espírito Santo. Amém.\n\nQue Nossa Senhora abençoe o seu dia.', lugar: { tipo: 'cruz' }, fim: true });

  return passos;
}

function montarPassosDoTercoDaMisericordia() {
  const o = TERCO_DA_MISERICORDIA.oracoes;
  const passos = [
    { titulo: 'Sinal da Cruz', texto: ORACOES[0].texto, lugar: { tipo: 'cruz' } },
    { titulo: 'Oração inicial (opcional)', texto: o.expirastes, lugar: { tipo: 'cruz' } },
    { titulo: 'Ó Sangue e Água (três vezes, opcional)', texto: o.sangueEAgua, contas: 3, lugar: { tipo: 'cruz' } },
    { titulo: 'Pai Nosso', texto: ORACOES[1].texto, lugar: { tipo: 'pingente-grande' } },
    { titulo: 'Ave Maria', texto: ORACOES[2].texto, lugar: { tipo: 'pingente-pequenas' } },
    { titulo: 'Credo dos Apóstolos', texto: ORACOES[4].texto, lugar: { tipo: 'medalha' } },
  ];
  for (let dezena = 1; dezena <= 5; dezena++) {
    passos.push({ titulo: tr('{n}ª dezena — conta grande', { n: dezena }), texto: o.eternoPai, lugar: { tipo: 'grande', dezena: dezena - 1 } });
    passos.push({ titulo: tr('{n}ª dezena — dez contas pequenas', { n: dezena }), texto: o.dolorosaPaixao, contas: 10, lugar: { tipo: 'pequenas', dezena: dezena - 1 } });
  }
  passos.push({ titulo: 'Para concluir (três vezes)', texto: o.deusSanto, contas: 3, lugar: { tipo: 'medalha' } });
  passos.push({ titulo: 'Oração final (opcional)', texto: o.oracaoFinal, lugar: { tipo: 'medalha' } });
  passos.push({ titulo: 'Jesus, eu confio em Vós!', texto: 'Jesus, eu confio em Vós!\n\nEm nome do Pai, e do Filho, e do Espírito Santo. Amém.', lugar: { tipo: 'cruz' }, fim: true });
  return passos;
}

let passosTercoAtual = [];
let indicePassoTerco = 0;
let contasMarcadas = 0;

const CHAVE_JEITO_DO_TERCO = 'lumina-sancti-terco-jeito';
const RESPOSTAS_DO_TERCO = ['O pão nosso', 'Give us this day', 'Danos hoy', 'Santa Maria, Mãe', 'Holy Mary', 'Santa María, Madre', 'como era no princípio', 'as it was in the beginning', 'como era en el principio', 'para que sejamos dignos', 'that we may be made worthy', 'para que seamos dignos', 'tende misericórdia', 'have mercy', 'ten misericordia', 'tende piedade', 'ten piedad'];

function jeitoDoTerco() {
  try { return localStorage.getItem(CHAVE_JEITO_DO_TERCO) === 'grupo' ? 'grupo' : 'sozinho'; } catch (e) { return 'sozinho'; }
}

function mudarJeitoDoTerco(jeito) {
  try { localStorage.setItem(CHAVE_JEITO_DO_TERCO, jeito); } catch (e) { return; }
  mostrarJeitoDoTerco();
  if (passosTercoAtual.length && document.getElementById('terco-rezando').style.display !== 'none') renderizarPassoDoTerco();
}

function mostrarJeitoDoTerco() {
  const jeito = jeitoDoTerco();
  document.querySelectorAll('.terco-jeito-botao').forEach((botao) => {
    const ativo = botao.dataset.jeito === jeito;
    botao.classList.toggle('ativo', ativo);
    botao.setAttribute('aria-pressed', ativo ? 'true' : 'false');
  });
  const dica = document.getElementById('terco-jeito-dica');
  if (dica) dica.textContent = jeito === 'grupo'
    ? tr('Uma pessoa puxa a primeira parte de cada oração e todos respondem a segunda. Bom para rezar em família ou com amigos.')
    : tr('Você reza cada oração inteira, no seu ritmo.');
  const chip = document.getElementById('terco-jeito-chip');
  if (chip) chip.textContent = jeito === 'grupo' ? tr('Rezando com alguém · trocar') : tr('Rezando sozinho · trocar');
}

function dividirOracaoEmGrupo(texto) {
  const minusculo = texto.toLowerCase();
  let corte = -1;
  RESPOSTAS_DO_TERCO.forEach((marca) => {
    const i = minusculo.indexOf(marca.toLowerCase());
    if (i > 0 && (corte < 0 || i < corte)) corte = i;
  });
  return corte < 0 ? null : [texto.slice(0, corte).trim(), texto.slice(corte).trim()];
}

function mostrarTextoDoPasso(passo) {
  const lugar = document.getElementById('terco-texto-passo');
  const grupo = jeitoDoTerco() === 'grupo';
  lugar.classList.toggle('em-grupo', grupo);
  if (!grupo) {
    lugar.textContent = passo.texto;
    return;
  }
  const texto = tr(passo.texto);
  const partes = dividirOracaoEmGrupo(texto);
  const parte = (rotulo, conteudo, classe) => `<span class="terco-parte ${classe}" translate="no"><b>${rotulo}</b>${escaparTexto(conteudo)}</span>`;
  lugar.innerHTML = partes
    ? parte(tr('Quem puxa'), partes[0], 'puxa') + parte(tr('Todos respondem'), partes[1], 'todos')
    : parte(passo.misterio ? tr('Quem puxa anuncia') : tr('Todos juntos'), texto, passo.misterio ? 'puxa' : 'todos');
}

function renderizarContasDoPasso(passo) {
  const area = document.getElementById('terco-contas');
  if (!area) return;
  contasMarcadas = 0;
  if (!passo.contas) {
    area.hidden = true;
    area.innerHTML = '';
    return;
  }
  area.hidden = false;
  area.innerHTML = `
    <div class="terco-contas-fila">${Array.from({ length: passo.contas }, (_, i) => `<button type="button" class="terco-conta" data-conta="${i}" aria-label="${tr('Conta {n} de {total}', { n: i + 1, total: passo.contas })}"></button>`).join('')}</div>
    <p class="terco-contas-dica" aria-live="polite">${tr('Toque numa conta a cada oração ({n} de {total})', { n: 0, total: passo.contas })}</p>`;
  const atualizar = () => {
    area.querySelectorAll('.terco-conta').forEach((conta, i) => conta.classList.toggle('marcada', i < contasMarcadas));
    desenharRosarioDoTerco();
    area.querySelector('.terco-contas-dica').textContent = contasMarcadas >= passo.contas
      ? tr('Pronto: {n} de {total}', { n: passo.contas, total: passo.contas })
      : tr('Toque numa conta a cada oração ({n} de {total})', { n: contasMarcadas, total: passo.contas });
  };
  area.querySelectorAll('.terco-conta').forEach((conta) => {
    conta.addEventListener('click', () => {
      const numero = Number(conta.dataset.conta) + 1;
      contasMarcadas = contasMarcadas === numero ? numero - 1 : numero;
      atualizar();
    });
  });
}

const POSICOES_DO_ROSARIO = (() => {
  const cx = 150;
  const cy = 128;
  const rx = 118;
  const ry = 108;
  const loop = [];
  const total = 55;
  for (let i = 0; i < total; i++) {
    const angulo = Math.PI / 2 + ((i + 1) / (total + 1)) * Math.PI * 2;
    loop.push({ x: cx + rx * Math.cos(angulo), y: cy + ry * Math.sin(angulo) });
  }
  const dezenas = [];
  for (let d = 0; d < 5; d++) {
    dezenas.push({ grande: loop[d * 11], pequenas: loop.slice(d * 11 + 1, d * 11 + 11) });
  }
  return {
    dezenas,
    medalha: { x: cx, y: cy + ry },
    pingentePequenas: [0, 1, 2].map((i) => ({ x: cx, y: cy + ry + 24 + i * 15 })),
    pingenteGrande: { x: cx, y: cy + ry + 24 + 3 * 15 + 6 },
    cruz: { x: cx, y: cy + ry + 24 + 3 * 15 + 32 },
  };
})();

function estadoDoRosarioNoPasso(indice) {
  const feitos = new Set();
  const atuais = new Set();
  const marcar = (alvo, lugar, parcial) => {
    if (!lugar) return;
    const { tipo, dezena } = lugar;
    if (tipo === 'cruz') alvo.add('cruz');
    else if (tipo === 'medalha') alvo.add('medalha');
    else if (tipo === 'pingente-grande') alvo.add('pg');
    else if (tipo === 'pingente-pequenas') {
      const quantas = parcial == null ? 3 : parcial;
      for (let i = 0; i < quantas; i++) alvo.add(`pp${i}`);
    } else if (tipo === 'grande') alvo.add(`g${dezena}`);
    else if (tipo === 'pequenas') {
      const quantas = parcial == null ? 10 : parcial;
      for (let i = 0; i < quantas; i++) alvo.add(`p${dezena}-${i}`);
    } else if (tipo === 'fim-da-dezena') {
      alvo.add(`g${dezena}`);
      for (let i = 0; i < 10; i++) alvo.add(`p${dezena}-${i}`);
    }
  };
  for (let i = 0; i < indice; i++) marcar(feitos, passosTercoAtual[i].lugar, null);
  const passo = passosTercoAtual[indice];
  if (passo && passo.lugar) {
    const comContas = passo.contas && (passo.lugar.tipo === 'pequenas' || passo.lugar.tipo === 'pingente-pequenas');
    if (comContas) {
      marcar(feitos, passo.lugar, contasMarcadas);
      const proxima = Math.min(contasMarcadas, passo.contas - 1);
      if (passo.lugar.tipo === 'pequenas') atuais.add(`p${passo.lugar.dezena}-${proxima}`);
      else atuais.add(`pp${Math.min(contasMarcadas, 2)}`);
    } else {
      marcar(atuais, passo.lugar, null);
    }
  }
  return { feitos, atuais };
}

function desenharRosarioDoTerco() {
  const lugar = document.getElementById('terco-rosario');
  if (!lugar || !passosTercoAtual.length) return;
  const { feitos, atuais } = estadoDoRosarioNoPasso(indicePassoTerco);
  const P = POSICOES_DO_ROSARIO;
  const classe = (id) => (atuais.has(id) ? 'atual' : (feitos.has(id) ? 'feita' : ''));
  const conta = (id, p, r) => `<circle class="terco-rosario-conta ${classe(id)}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}"/>`;
  const contas = [];
  P.dezenas.forEach((d, i) => {
    contas.push(conta(`g${i}`, d.grande, 6.6));
    d.pequenas.forEach((p, j) => contas.push(conta(`p${i}-${j}`, p, 4.3)));
  });
  P.pingentePequenas.forEach((p, i) => contas.push(conta(`pp${i}`, p, 4.3)));
  contas.push(conta('pg', P.pingenteGrande, 6.6));
  const m = P.medalha;
  const c = P.cruz;
  lugar.innerHTML = `<svg viewBox="0 0 300 330" role="presentation">
    <ellipse class="terco-rosario-fio" cx="150" cy="128" rx="118" ry="108"/>
    <line class="terco-rosario-fio" x1="150" y1="${m.y}" x2="150" y2="${c.y - 10}"/>
    ${contas.join('')}
    <g class="terco-rosario-medalha ${classe('medalha')}"><path d="M${m.x} ${m.y - 9} l7 9 -7 9 -7 -9z"/></g>
    <g class="terco-rosario-cruz ${classe('cruz')}"><path d="M${c.x - 3} ${c.y - 12}h6v8h8v6h-8v14h-6v-14h-8v-6h8z"/></g>
  </svg>`;
}

function renderizarPassoDoTerco() {
  const passo = passosTercoAtual[indicePassoTerco];
  document.getElementById('terco-passo-atual').textContent = indicePassoTerco + 1;
  document.getElementById('terco-passo-total').textContent = passosTercoAtual.length;
  document.getElementById('terco-titulo-passo').textContent = passo.titulo;
  mostrarTextoDoPasso(passo);
  const cartao = document.getElementById('terco-oracao-cartao');
  if (cartao) {
    cartao.classList.toggle('misterio', Boolean(passo.misterio));
    cartao.classList.toggle('final', Boolean(passo.fim));
    cartao.classList.remove('entrando');
    void cartao.offsetWidth;
    cartao.classList.add('entrando');
  }
  const etapa = document.getElementById('terco-etapa');
  if (etapa) {
    const lugar = passo.lugar || {};
    let texto = '';
    if (passo.misterio) texto = tr('Mistério {n} de 5', { n: lugar.dezena + 1 });
    else if (lugar.dezena != null) texto = tr('Dezena {n} de 5', { n: lugar.dezena + 1 });
    else if (passo.fim) texto = tr('Conclusão');
    else texto = tr('Orações iniciais');
    etapa.textContent = texto;
  }
  const barra = document.getElementById('terco-barra-cheia');
  if (barra) barra.style.width = `${Math.round(((indicePassoTerco + 1) / passosTercoAtual.length) * 100)}%`;
  renderizarContasDoPasso(passo);
  desenharRosarioDoTerco();

  const btnAnterior = document.getElementById('terco-anterior');
  const btnProximo = document.getElementById('terco-proximo');
  btnAnterior.disabled = indicePassoTerco === 0;
  btnProximo.textContent = (indicePassoTerco === passosTercoAtual.length - 1) ? 'Concluir' : 'Próxima →';
  if (indicePassoTerco === passosTercoAtual.length - 1 && passosTercoAtual.length > 5 && typeof registrarDesafio === 'function' && !tercoJaContouNoDesafio) {
    tercoJaContouNoDesafio = true;
    registrarDesafio('terco');
  }
}

let tercoJaContouNoDesafio = false;

function iniciarTerco(chaveMisterio) {
  tercoJaContouNoDesafio = false;
  passosTercoAtual = montarPassosDoTerco(chaveMisterio);
  indicePassoTerco = 0;
  const nome = chaveMisterio === 'misericordia' ? TERCO_DA_MISERICORDIA.nome : MISTERIOS_DO_TERCO[chaveMisterio].nome;
  const titulo = document.getElementById('terco-nome-rezando');
  if (titulo) titulo.textContent = nome;
  document.getElementById('terco-escolha').style.display = 'none';
  document.getElementById('terco-rezando').style.display = 'block';
  renderizarPassoDoTerco();
  if (chaveMisterio === 'misericordia' && typeof oferecerLembreteDaMisericordia === 'function') oferecerLembreteDaMisericordia();
}

function voltarParaEscolhaDoTerco() {
  document.getElementById('terco-rezando').style.display = 'none';
  document.getElementById('terco-escolha').style.display = 'block';
}

function abrirTerco(chave) {
  voltarParaEscolhaDoTerco();
  mudarDeView('view-terco');
  if (chave) setTimeout(() => iniciarTerco(chave), 300);
}

function iniciarPaginaDoTerco() {
  const containerBotoes = document.getElementById('terco-botoes-misterio');
  if (!containerBotoes) return;

  const sugerido = misterioSugeridoHoje();
  const ICONES_DOS_MISTERIOS = {
    gozosos: '<path d="M12 3l1.8 3.9 4.2.5-3.1 2.9.8 4.2L12 12.4 8.3 14.5l.8-4.2L6 7.4l4.2-.5z"/><path d="M5 21h14M7 21l2-5h6l2 5"/>',
    dolorosos: '<path d="M12 2v20M7 7h10"/><path d="M4 14c3-2 5 2 8 0s5 2 8 0"/>',
    gloriosos: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    luminosos: '<path d="M12 3a6 6 0 0 1 4 10.5V17H8v-3.5A6 6 0 0 1 12 3z"/><path d="M9 21h6M10 17v4M14 17v4"/>',
  };
  containerBotoes.innerHTML = Object.entries(MISTERIOS_DO_TERCO).map(([chave, conjunto]) => `
    <button class="terco-btn-misterio terco-misterio-${chave} ${chave === sugerido ? 'sugerido' : ''}" data-misterio="${chave}">
      <span class="terco-misterio-icone"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES_DOS_MISTERIOS[chave]}</svg></span>
      <span class="terco-misterio-textos">
        <span class="nome">${conjunto.nome}</span>
        <span class="tag">${chave === sugerido ? `<b class="terco-sugerido">${tr('Sugerido para hoje')}</b> · ` : ''}${conjunto.dias}</span>
        <span class="terco-misterio-lista">${conjunto.lista.map((m) => `<span>${m.titulo.replace(/^.*?—\s*/, '')}</span>`).join('')}</span>
      </span>
    </button>
  `).join('');

  const outros = document.getElementById('terco-outros');
  if (outros) {
    const agoraEhHoraDaMisericordia = new Date().getHours() === 15;
    outros.innerHTML = `
      <button class="terco-btn-misterio terco-btn-misericordia ${agoraEhHoraDaMisericordia ? 'sugerido' : ''}" data-misterio="misericordia">
        <div class="nome">${TERCO_DA_MISERICORDIA.nome}</div>
        <div class="descricao">${TERCO_DA_MISERICORDIA.descricao}</div>
        <div class="tag">${agoraEhHoraDaMisericordia ? 'Agora é a Hora da Misericórdia' : TERCO_DA_MISERICORDIA.dias}</div>
      </button>`;
  }

  document.querySelectorAll('.terco-jeito-botao').forEach((botao) => botao.addEventListener('click', () => mudarJeitoDoTerco(botao.dataset.jeito)));
  const chipDoJeito = document.getElementById('terco-jeito-chip');
  if (chipDoJeito) chipDoJeito.addEventListener('click', () => mudarJeitoDoTerco(jeitoDoTerco() === 'grupo' ? 'sozinho' : 'grupo'));
  mostrarJeitoDoTerco();

  document.querySelectorAll('#terco-escolha .terco-btn-misterio').forEach(btn => {
    btn.addEventListener('click', () => iniciarTerco(btn.dataset.misterio));
  });

  document.getElementById('terco-anterior').addEventListener('click', () => {
    if (indicePassoTerco > 0) { indicePassoTerco--; renderizarPassoDoTerco(); }
  });
  const areaDoTerco = document.getElementById('terco-rezando');
  if (areaDoTerco) {
    let toqueX = null;
    areaDoTerco.addEventListener('touchstart', (e) => { toqueX = e.touches[0].clientX; }, { passive: true });
    areaDoTerco.addEventListener('touchend', (e) => {
      if (toqueX == null || e.target.closest('.terco-contas')) { toqueX = null; return; }
      const dx = e.changedTouches[0].clientX - toqueX;
      toqueX = null;
      if (Math.abs(dx) < 70) return;
      document.getElementById(dx < 0 ? 'terco-proximo' : 'terco-anterior').click();
    });
    document.addEventListener('keydown', (e) => {
      if (areaDoTerco.style.display === 'none' || !document.getElementById('view-terco').classList.contains('active')) return;
      if (e.target && /input|textarea/i.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') document.getElementById('terco-proximo').click();
      else if (e.key === 'ArrowLeft') document.getElementById('terco-anterior').click();
    });
  }
  document.getElementById('terco-proximo').addEventListener('click', () => {
    if (indicePassoTerco < passosTercoAtual.length - 1) {
      indicePassoTerco++;
      renderizarPassoDoTerco();
    } else {
      voltarParaEscolhaDoTerco();
    }
  });
  document.getElementById('terco-sair').addEventListener('click', voltarParaEscolhaDoTerco);

  const btnVoltar = document.getElementById('btn-back-terco');
  if (btnVoltar) btnVoltar.addEventListener('click', () => {
    voltarParaEscolhaDoTerco();
    mudarDeView('view-home');
  });
}

const PADROEIROS = [
  { rotulo: 'Viagens e estradas', termos: ['viagem', 'viajar', 'viajante', 'estrada', 'motorista', 'trânsito', 'carro', 'caminhoneiro', 'ônibus', 'avião', 'turista', 'dirigir'], santos: ['cristovao', 'rafael'] },
  { rotulo: 'Saúde e doentes', termos: ['saúde', 'doença', 'doente', 'cura', 'curar', 'hospital', 'enfermeira', 'enfermeiro', 'enfermagem', 'médico', 'médica', 'cirurgia', 'internado', 'tratamento', 'câncer'], santos: ['rafael', 'camilo-lelis', 'joao-de-deus', 'cosme-damiao', 'charbel-makhlouf', 'bernadete'] },
  { rotulo: 'Gravidez e parto', termos: ['gravidez', 'grávida', 'gestante', 'gestação', 'parto', 'engravidar', 'bebê', 'nascimento', 'filho a caminho'], santos: ['gerardo-majela', 'gianna-molla', 'joaquim-ana'] },
  { rotulo: 'Trabalho e emprego', termos: ['trabalho', 'emprego', 'desemprego', 'desempregado', 'operário', 'trabalhador', 'serviço', 'entrevista de emprego', 'profissão'], santos: ['jose', 'jose-operario', 'josemaria-escriva'] },
  { rotulo: 'Dívidas e dificuldades financeiras', termos: ['dívida', 'dívidas', 'endividado', 'endividada', 'dinheiro', 'contas', 'pobreza', 'aluguel', 'falência'], santos: ['edwiges'] },
  { rotulo: 'Estudos e provas', termos: ['estudante', 'estudo', 'estudar', 'prova', 'provas', 'escola', 'universidade', 'faculdade', 'vestibular', 'enem', 'concurso'], santos: ['tomas-aquino', 'catarina-alexandria', 'alberto-magno'] },
  { rotulo: 'Causas impossíveis e urgentes', termos: ['causa impossível', 'impossível', 'causa difícil', 'desespero', 'urgente', 'urgência', 'desesperado', 'desesperada'], santos: ['judas-tadeu', 'rita-cassia', 'expedito'] },
  { rotulo: 'Família, mães e filhos', termos: ['família', 'mãe', 'mães', 'pai', 'filhos', 'filho', 'filha', 'casamento', 'lar', 'marido', 'esposa'], santos: ['sagrada-familia', 'jose', 'monica', 'gianna-molla'] },
  { rotulo: 'Internet e tecnologia', termos: ['internet', 'tecnologia', 'programador', 'computador', 'celular', 'informática'], santos: ['carlo-acutis', 'isidoro-sevilha'] },
  { rotulo: 'Música e canto', termos: ['músico', 'música', 'cantor', 'cantora', 'coral', 'canto', 'instrumento'], santos: ['cecilia'] },
  { rotulo: 'Jornalismo e comunicação', termos: ['jornalista', 'escritor', 'escritora', 'comunicação', 'imprensa', 'rádio'], santos: ['francisco-sales', 'gabriel', 'maximiliano-kolbe'] },
  { rotulo: 'Medo e proteção', termos: ['medo', 'proteção', 'perigo', 'proteger', 'defesa', 'violência', 'assalto', 'inimigo'], santos: ['miguel', 'jorge'] },
  { rotulo: 'Coisas perdidas', termos: ['perda de objeto', 'objeto perdido', 'perdi', 'perdido', 'achar', 'encontrar', 'sumiu'], santos: ['antonio-padua'] },
  { rotulo: 'Jovens', termos: ['juventude', 'jovem', 'jovens', 'adolescente', 'adolescentes'], santos: ['luis-gonzaga', 'domingos-savio', 'maria-goretti', 'teresa-dos-andes'] },
  { rotulo: 'Artistas', termos: ['artista', 'pintor', 'pintora', 'escultor', 'arte', 'desenho'], santos: ['lucas-evangelista'] },
  { rotulo: 'Justiça e advogados', termos: ['advogado', 'advogada', 'justiça', 'juiz', 'juíza', 'processo', 'tribunal', 'injustiça'], santos: ['tomas-more', 'raimundo-penafort'] },
  { rotulo: 'Professores e educação', termos: ['professor', 'professora', 'educador', 'educadora', 'ensino', 'educação', 'catequista', 'catequese'], santos: ['joao-batista-lasalle', 'joao-bosco', 'maria-mazzarello', 'roberto-belarmino'] },
  { rotulo: 'Pobres e caridade', termos: ['pobres', 'caridade', 'esmola', 'mendigo', 'morador de rua', 'fome', 'voluntário'], santos: ['vicente-paulo', 'dulce-pobres', 'martin-porres', 'teresa-calcuta', 'nha-chica', 'luis-orione'] },
  { rotulo: 'Animais', termos: ['animais', 'animal', 'bichos', 'pets', 'cachorro', 'gato'], santos: ['antao-grande', 'francisco-assis'] },
  { rotulo: 'Empregadas domésticas', termos: ['empregada doméstica', 'doméstica', 'diarista', 'faxineira', 'serviço doméstico'], santos: ['zita'] },
  { rotulo: 'Eucaristia e coroinhas', termos: ['eucaristia', 'comunhão', 'primeira comunhão', 'coroinha', 'coroinhas', 'adoração', 'missa', 'ministro da eucaristia'], santos: ['tarcisio', 'pedro-eymard', 'carlo-acutis'] },
  { rotulo: 'Paz e reconciliação', termos: ['paz', 'briga', 'conflito', 'guerra', 'reconciliação', 'discórdia', 'inimizade'], santos: ['isabel-portugal', 'francisco-assis'] },
  { rotulo: 'Hanseníase', termos: ['hanseníase', 'lepra', 'leproso'], santos: ['damiao-molokai'] },
  { rotulo: 'Pureza', termos: ['pureza', 'castidade'], santos: ['maria-goretti', 'albertina-berkenbrock'] },
  { rotulo: 'Olhos e visão', termos: ['olhos', 'olho', 'visão', 'vista', 'cegueira', 'cego', 'oculista'], santos: ['santa-luzia'] },
  { rotulo: 'Garganta', termos: ['garganta', 'dor de garganta', 'engasgo'], santos: ['sao-bras'] },
  { rotulo: 'Tempestades e raios', termos: ['tempestade', 'raio', 'raios', 'trovão', 'chuva forte'], santos: ['barbara'] },
  { rotulo: 'Soldados e atletas', termos: ['soldado', 'militar', 'policial', 'atleta', 'esporte', 'esportista'], santos: ['sebastiao', 'jorge'] },
  { rotulo: 'Padres e confissão', termos: ['padre', 'padres', 'sacerdote', 'pároco', 'confessor', 'confissão'], santos: ['joao-maria-vianney', 'leopoldo-mandic'] },
];

const TEMAS_EM_DESTAQUE_DO_PADROEIRO = ['Saúde e doentes', 'Viagens e estradas', 'Trabalho e emprego', 'Família, mães e filhos', 'Estudos e provas', 'Causas impossíveis e urgentes', 'Gravidez e parto', 'Dívidas e dificuldades financeiras', 'Coisas perdidas', 'Medo e proteção', 'Olhos e visão', 'Animais'];

const NOMES_DOS_MESES = {
  pt: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
};

function festaPorExtenso(festa) {
  if (!festa || !/^\d{2}-\d{2}$/.test(festa)) return '';
  const [mes, dia] = festa.split('-').map(Number);
  const meses = NOMES_DOS_MESES[idiomaAtual] || NOMES_DOS_MESES.pt;
  if (idiomaAtual === 'en') return `${meses[mes - 1]} ${dia}`;
  return `${dia} de ${meses[mes - 1]}`;
}

const temasDoPadroeiroParaBusca = {};

function temasDoPadroeiroNoIdioma() {
  const chave = chaveDoIndiceDaBusca();
  if (!temasDoPadroeiroParaBusca[chave]) {
    temasDoPadroeiroParaBusca[chave] = BuscaInteligente.prepararSituacoes(PADROEIROS.map((t) => ({
      rotulo: t.rotulo,
      termos: t.termos.concat([t.rotulo], termosDaBuscaEmOutrosIdiomas('padroeiros', t.rotulo), [textoTraduzidoParaBusca(t.rotulo)].filter(Boolean)),
      itens: [t.rotulo],
      tema: t,
    })));
  }
  return temasDoPadroeiroParaBusca[chave];
}

const TITULOS_DOS_SANTOS = ['sao', 'santo', 'santa', 'santos', 'beato', 'beata', 'saint', 'saints', 'st', 'blessed', 'san'];

function buscarPadroeiro(termo) {
  const texto = String(termo || '').trim();
  if (!texto || typeof BuscaInteligente === 'undefined') return [];
  const TITULOS = TITULOS_DOS_SANTOS;
  const semTitulos = BuscaInteligente.normalizar(texto).split(' ').filter((p) => !TITULOS.includes(p)).join(' ') || texto;
  const temas = temasDoPadroeiroNoIdioma()
    .map((t) => ({ tema: t.tema, nota: BuscaInteligente.combinarSituacao(semTitulos, t.preparados) }))
    .filter((t) => t.nota >= 0.5)
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 3)
    .map((t) => ({ rotulo: t.tema.rotulo, santos: t.tema.santos.map((id) => santosData.find((s) => s.id === id)).filter(Boolean) }));

  const doPedido = BuscaInteligente.palavras(texto);
  const temNomeDeVerdade = doPedido.some((p) => !TITULOS.includes(p));
  const porNome = !temNomeDeVerdade || doPedido.length > 4 ? [] : santosData.map((s) => {
    const doNome = BuscaInteligente.palavras(`${s.nome} ${textoDoSanto(s).nome}`).filter((w) => !TITULOS.includes(w));
    let nota = 0;
    let posicao = 0;
    for (const p of doPedido) {
      if (TITULOS.includes(p)) continue;
      const notas = doNome.map((w) => BuscaInteligente.semelhanca(p, w));
      const melhor = Math.max(0, ...notas);
      if (melhor < 0.85) return null;
      nota += melhor;
      posicao += notas.indexOf(melhor);
    }
    return { santo: s, nota, posicao };
  }).filter(Boolean).sort((a, b) => (b.nota - a.nota) || (a.posicao - b.posicao)).map((r) => r.santo);
  if (porNome.length) temas.unshift({ rotulo: 'Pelo nome', santos: porNome.slice(0, 6) });
  return temas;
}

function cartaoDePadroeiro(santo, prefixo, tema) {
  const textos = textoDoSanto(santo);
  const festa = festaPorExtenso(santo.festa);
  const rezar = typeof botaoDeRezarAoSanto === 'function' ? botaoDeRezarAoSanto(santo, tema) : '';
  return `
    <div class="padroeiro-cartao${rezar ? ' com-oracao' : ''}" data-santo="${santo.id}" role="button" tabindex="0">
      <span class="padroeiro-cartao-topo">
        <span class="padroeiro-foto" id="${prefixo}-${santo.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><use href="#icon-aureola"></use></svg>
        </span>
        <span class="padroeiro-textos">
          <span class="padroeiro-nome">${textos.nome}</span>
          <span class="padroeiro-resumo">${textos.resumo}</span>
          ${festa ? `<span class="padroeiro-festa">${tr('Festa: {data}', { data: festa })}</span>` : ''}
        </span>
      </span>
      ${rezar}
    </div>`;
}

let temaEscolhidoDoPadroeiro = null;

function refazerBuscaDoPadroeiro(input) {
  if (!input || !input.value.trim()) return;
  if (temaEscolhidoDoPadroeiro) {
    input.value = tr(temaEscolhidoDoPadroeiro);
    mostrarResultadosDoPadroeiro(temaEscolhidoDoPadroeiro);
  } else {
    mostrarResultadosDoPadroeiro(input.value);
  }
}

const ICONES_DOS_TEMAS = {
  'Viagens e estradas': 'trilha', 'Saúde e doentes': 'coracao', 'Gravidez e parto': 'coracao', 'Trabalho e emprego': 'chave', 'Dívidas e dificuldades financeiras': 'chave',
  'Estudos e provas': 'capelo', 'Causas impossíveis e urgentes': 'vela', 'Família, mães e filhos': 'usuarios', 'Internet e tecnologia': 'video', 'Música e canto': 'som',
  'Jornalismo e comunicação': 'lapis', 'Medo e proteção': 'escudo', 'Coisas perdidas': 'lupa', Jovens: 'estrela', Artistas: 'paleta', 'Justiça e advogados': 'tabuas',
  'Professores e educação': 'livro', 'Pobres e caridade': 'coracao', Animais: 'pomba', 'Empregadas domésticas': 'pessoa', 'Eucaristia e coroinhas': 'calice',
  'Paz e reconciliação': 'pomba', 'Hanseníase': 'cruz', Pureza: 'vela', 'Olhos e visão': 'lampada', Garganta: 'microfone', 'Tempestades e raios': 'alerta',
  'Soldados e atletas': 'escudo', 'Padres e confissão': 'cruz',
};
let padroeiroComTodosOsTemas = false;

function iconeDoTemaDoPadroeiro(rotulo) {
  return `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-${ICONES_DOS_TEMAS[rotulo] || 'estrela'}"></use></svg>`;
}

function mostrarTemasDoPadroeiro(input) {
  const area = document.getElementById('padroeiro-temas');
  if (!area) return;
  const rotulos = padroeiroComTodosOsTemas ? PADROEIROS.map((t) => t.rotulo) : TEMAS_EM_DESTAQUE_DO_PADROEIRO;
  area.innerHTML = rotulos.map((rotulo) => {
    const tema = PADROEIROS.find((t) => t.rotulo === rotulo);
    if (!tema) return '';
    const santos = tema.santos.map((id) => santosData.find((s) => s.id === id)).filter(Boolean);
    const nomes = santos.slice(0, 2).map((s) => textoDoSanto(s).nome);
    return `<button type="button" class="padroeiro-tema" data-tema="${rotulo}">
      <span class="padroeiro-tema-icone">${iconeDoTemaDoPadroeiro(rotulo)}</span>
      <span class="padroeiro-tema-nome">${rotulo}</span>
      <span class="padroeiro-tema-santos">${nomes.join(', ')}</span>
    </button>`;
  }).join('') + (padroeiroComTodosOsTemas ? '' : `<button type="button" class="padroeiro-todos" id="padroeiro-todos">${tr('Ver todos os temas')}</button>`);
  const todos = document.getElementById('padroeiro-todos');
  if (todos) {
    todos.addEventListener('click', () => {
      padroeiroComTodosOsTemas = true;
      mostrarTemasDoPadroeiro(input);
    });
  }
  area.querySelectorAll('.padroeiro-tema').forEach((botao) => {
    botao.addEventListener('click', () => {
      temaEscolhidoDoPadroeiro = botao.dataset.tema;
      input.value = tr(botao.dataset.tema);
      mostrarResultadosDoPadroeiro(botao.dataset.tema);
      const resultados = document.getElementById('padroeiro-resultados');
      if (resultados) resultados.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function mostrarResultadosDoPadroeiro(valor) {
  const resultados = document.getElementById('padroeiro-resultados');
  const temas = document.getElementById('padroeiro-temas');
  if (!resultados) return;
  const texto = String(valor || '').trim();
  if (temas) temas.hidden = Boolean(texto);
  if (!texto) { resultados.innerHTML = ''; return; }

  const grupos = buscarPadroeiro(texto);
  if (!grupos.length) {
    resultados.innerHTML = `
      <div class="padroeiro-vazio">
        <p>${tr('Não encontrei um santo do nosso catálogo ligado a "{texto}". Tente outra palavra (por exemplo: saúde, viagem, trabalho, família) ou pergunte à Lumina.', { texto: escaparTextoDeOracao(texto) })}</p>
        <button type="button" class="btn-ask-ai" id="padroeiro-perguntar-lumina">Perguntar à Lumina</button>
        <button type="button" class="padroeiro-limpar" id="padroeiro-ver-temas">Ver todos os temas</button>
      </div>`;
    document.getElementById('padroeiro-perguntar-lumina').addEventListener('click', () => {
      mudarDeView('view-ia');
      setTimeout(() => {
        const campo = document.getElementById('lumina-input');
        if (campo) { campo.value = tr('Qual santo é padroeiro de: {texto}?', { texto }); campo.focus(); }
      }, 300);
    });
    document.getElementById('padroeiro-ver-temas').addEventListener('click', () => {
      const input = document.getElementById('padroeiro-input');
      if (input) input.value = '';
      mostrarResultadosDoPadroeiro('');
    });
    return;
  }

  resultados.innerHTML = `<button type="button" class="padroeiro-voltar" id="padroeiro-voltar"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-voltar-seta"></use></svg><span>${tr('Ver todos os temas')}</span></button>` + grupos.map((grupo, g) => `
    <section class="padroeiro-grupo">
      <h3 class="padroeiro-grupo-titulo"><span class="padroeiro-tema-icone">${iconeDoTemaDoPadroeiro(grupo.rotulo)}</span>${grupo.rotulo}</h3>
      <div class="padroeiro-lista">${grupo.santos.map((santo) => cartaoDePadroeiro(santo, `padroeiro-foto-${g}`, grupo.rotulo)).join('')}</div>
    </section>`).join('');

  document.getElementById('padroeiro-voltar').addEventListener('click', () => {
    const input = document.getElementById('padroeiro-input');
    if (input) input.value = '';
    temaEscolhidoDoPadroeiro = null;
    mostrarResultadosDoPadroeiro('');
  });
  resultados.querySelectorAll('.padroeiro-cartao').forEach((cartao) => {
    cartao.addEventListener('click', () => showDetail(cartao.dataset.santo));
    cartao.addEventListener('keydown', (e) => {
      if (e.target === cartao && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showDetail(cartao.dataset.santo); }
    });
  });
  if (typeof ligarBotoesDeRezarAoSanto === 'function') ligarBotoesDeRezarAoSanto(resultados);
  grupos.forEach((grupo, g) => grupo.santos.forEach((santo) => {
    buscarImagemSanto(santo).then((imgUrl) => {
      const foto = document.getElementById(`padroeiro-foto-${g}-${santo.id}`);
      if (imgUrl && foto) foto.innerHTML = htmlDaFoto(imgUrl, santo.nome, 'padroeiro-img');
    });
  }));
}

function mostrarMeuSantoDoPadroeiro(santo, vazio) {
  const lugar = document.getElementById('padroeiro-meu-resultado');
  if (!lugar) return;
  if (!santo) { lugar.innerHTML = `<p class="padroeiro-meu-vazio">${vazio}</p>`; return; }
  lugar.innerHTML = cartaoDePadroeiro(santo, 'padroeiro-meu-foto', '');
  const cartao = lugar.querySelector('.padroeiro-cartao');
  if (cartao) {
    cartao.addEventListener('click', () => showDetail(santo.id));
    cartao.addEventListener('keydown', (e) => { if (e.target === cartao && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showDetail(santo.id); } });
  }
  if (typeof ligarBotoesDeRezarAoSanto === 'function') ligarBotoesDeRezarAoSanto(lugar);
  buscarImagemSanto(santo).then((imgUrl) => {
    const foto = document.getElementById(`padroeiro-meu-foto-${santo.id}`);
    if (imgUrl && foto) foto.innerHTML = htmlDaFoto(imgUrl, santo.nome, 'padroeiro-img');
  });
}

function ligarMeuSantoDoPadroeiro() {
  const porNome = document.getElementById('padroeiro-por-nome');
  if (porNome) porNome.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const nome = document.getElementById('padroeiro-nome').value.trim();
    if (!nome) return;
    const santo = typeof santoDoNome === 'function' ? santoDoNome(nome) : null;
    mostrarMeuSantoDoPadroeiro(santo, tr('Não achei um santo com o nome {nome} no catálogo.', { nome: escaparTextoDeOracao(nome.split(/\s+/)[0]) }));
  });
  const porData = document.getElementById('padroeiro-por-data');
  if (porData) porData.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const valor = document.getElementById('padroeiro-data').value;
    const partes = /^\d{4}-(\d{2})-(\d{2})$/.exec(valor);
    if (!partes) return;
    const santo = typeof santoDaData === 'function' ? santoDaData(`${partes[1]}-${partes[2]}`) : null;
    mostrarMeuSantoDoPadroeiro(santo, tr('Não achei um santo para essa data.'));
  });
}

function iniciarPaginaDePadroeiro() {
  ligarMeuSantoDoPadroeiro();
  const input = document.getElementById('padroeiro-input');
  if (!input) return;

  mostrarTemasDoPadroeiro(input);
  let espera = null;
  input.addEventListener('input', () => {
    temaEscolhidoDoPadroeiro = null;
    clearTimeout(espera);
    espera = setTimeout(() => mostrarResultadosDoPadroeiro(input.value), 150);
  });
  document.addEventListener('lumina-idioma', () => refazerBuscaDoPadroeiro(input));

  const btnVoltar = document.getElementById('btn-back-padroeiro');
  if (btnVoltar) btnVoltar.addEventListener('click', () => mudarDeView('view-home'));
}

async function compartilharSite() {
  if (typeof compartilharLuminaSancti === 'function') {
    await compartilharLuminaSancti(null);
    return;
  }
  const dados = {
    title: 'Lumina Sancti — Luz dos Santos',
    text: 'Descubra a vida, a fé e o legado dos santos, beatos, doutores da Igreja e anjos no Lumina Sancti.',
    url: window.location.origin + window.location.pathname,
  };
  if (navigator.share) {
    try { await navigator.share(dados); } catch (e) {  }
    return;
  }
  try {
    await navigator.clipboard.writeText(dados.url);
    alert('Link copiado! Agora é só colar e compartilhar com quem você ama.');
  } catch (e) {
    alert(dados.url);
  }
}

function iniciarCompartilharSite() {
  const btnRodape = document.getElementById('footer-compartilhar-btn');
  const btnMenu = document.getElementById('nav-compartilhar-site');
  if (btnRodape) btnRodape.addEventListener('click', compartilharSite);
  if (btnMenu) btnMenu.addEventListener('click', () => { closeSidebar(); compartilharSite(); });
}

function iniciarNavegacaoDoMenuLateral() {
  const navOracoes = document.getElementById('nav-oracoes');
  const navTerco = document.getElementById('nav-terco');
  const navPadroeiro = document.getElementById('nav-padroeiro');
  const navLeitura = document.getElementById('nav-leitura');
  const voltarDaLeitura = document.getElementById('btn-back-leitura');

  if (navOracoes) navOracoes.addEventListener('click', () => { closeSidebar(); mudarDeView('view-oracoes'); });
  if (navTerco) navTerco.addEventListener('click', () => { closeSidebar(); mudarDeView('view-terco'); });
  if (navPadroeiro) navPadroeiro.addEventListener('click', () => { closeSidebar(); mudarDeView('view-padroeiro'); });
  if (navLeitura) navLeitura.addEventListener('click', () => { closeSidebar(); mudarDeView('view-leitura'); });
  if (voltarDaLeitura) voltarDaLeitura.addEventListener('click', () => mudarDeView('view-home'));

  const navCursos = document.getElementById('nav-cursos');
  const voltarDosCursos = document.getElementById('btn-back-cursos');
  const cursosParaTrilhas = document.getElementById('cursos-ir-trilhas');
  if (navCursos) navCursos.addEventListener('click', () => { closeSidebar(); if (typeof abrirCursos === 'function') abrirCursos(); else mudarDeView('view-cursos'); });
  if (voltarDosCursos) voltarDosCursos.addEventListener('click', () => mudarDeView('view-home'));
  ['btn-back-cenaculos', 'btn-back-comunidade'].forEach((id) => {
    const botao = document.getElementById(id);
    if (botao) botao.addEventListener('click', () => mudarDeView('view-home'));
  });
  if (cursosParaTrilhas) cursosParaTrilhas.addEventListener('click', () => { if (typeof abrirTrilhas === 'function') abrirTrilhas(); });
}

let pedidoDeInstalacao = null;

function appJaInstalado() {
  const standalone = window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: window-controls-overlay)').matches);
  return !!standalone || (typeof navigator !== 'undefined' && navigator.standalone === true);
}

function aparelhoApple() {
  const agente = (navigator && navigator.userAgent) || '';
  return /iphone|ipad|ipod/i.test(agente) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

const CHAVE_DO_CONVITE_DO_APP = 'lumina-sancti-convite-app';
const CHAVE_DA_JANELA_DO_APP = 'lumina-sancti-janela-do-app';

function conviteDoAppAdiado() {
  try { return Number(localStorage.getItem(CHAVE_DO_CONVITE_DO_APP) || 0) > Date.now(); } catch (e) { return false; }
}

function mostrarConviteDoApp() {
  const convite = document.getElementById('convite-app');
  if (convite) convite.hidden = appJaInstalado() || conviteDoAppAdiado();
  const mudou = document.body.classList.contains('no-app') !== appJaInstalado();
  document.body.classList.toggle('no-app', appJaInstalado());
  if (mudou && typeof desenharColunaDireita === 'function') desenharColunaDireita();
}

function abrirJanelaDoApp() {
  if (/SmartTV|SMART-TV|Tizen|Web0S|WebOS|NetCast|HbbTV|Android TV|GoogleTV|AFT[A-Z]|BRAVIA|CrKey/i.test(navigator.userAgent || '')) return;
  if (appJaInstalado() || document.getElementById('janela-do-app') || (typeof navigator !== 'undefined' && navigator.webdriver)) return;
  try { if (localStorage.getItem(CHAVE_DA_JANELA_DO_APP)) return; localStorage.setItem(CHAVE_DA_JANELA_DO_APP, String(Date.now())); } catch (e) {
    return;
  }
  const fundo = document.createElement('div');
  fundo.id = 'janela-do-app';
  fundo.className = 'janela-do-app-fundo';
  fundo.innerHTML = `<div class="janela-do-app" role="dialog" aria-modal="true" aria-labelledby="janela-do-app-titulo">
    <img src="icon-192.png" alt="" width="84" height="84" class="janela-do-app-icone">
    <h3 id="janela-do-app-titulo">${tr('Baixe o app do Lumina Sancti')}</h3>
    <ul>
      <li>${tr('Abre direto da tela do celular ou do computador')}</li>
      <li>${tr('Tela cheia, sem a barra do navegador')}</li>
      <li>${tr('Lembretes da ofensiva e da Hora da Misericórdia')}</li>
    </ul>
    <button type="button" class="convite-app-baixar janela-do-app-baixar">${tr('Baixar o app')}</button>
    <button type="button" class="janela-do-app-depois">${tr('Agora não')}</button>
  </div>`;
  document.body.appendChild(fundo);
  requestAnimationFrame(() => fundo.classList.add('aberta'));
  const fechar = () => fundo.remove();
  fundo.querySelector('.janela-do-app-depois').addEventListener('click', fechar);
  fundo.addEventListener('click', (e) => { if (e.target === fundo) fechar(); });
  fundo.querySelector('.janela-do-app-baixar').addEventListener('click', () => { fechar(); instalarApp(); });
}

function atualizarBotoesDeInstalar() {
  mostrarConviteDoApp();
  const mostrar = !appJaInstalado();
  ['nav-instalar', 'footer-instalar'].forEach((id) => {
    const botao = document.getElementById(id);
    if (botao) botao.hidden = !mostrar;
  });
}

async function instalarApp() {
  if (typeof closeSidebar === 'function') closeSidebar();
  if (pedidoDeInstalacao) {
    pedidoDeInstalacao.prompt();
    try { await pedidoDeInstalacao.userChoice; } catch (e) {  }
    pedidoDeInstalacao = null;
    atualizarBotoesDeInstalar();
    return;
  }
  const janela = document.getElementById('instalar-modal');
  const instrucoes = document.getElementById('instalar-instrucoes');
  if (!janela || !instrucoes) return;
  instrucoes.innerHTML = aparelhoApple()
    ? `<ol class="instalar-passos">
         <li>Abra o site no <b>Safari</b>.</li>
         <li>Toque no botão <b>Compartilhar</b> (o quadrado com a seta para cima).</li>
         <li>Escolha <b>Adicionar à Tela de Início</b> e confirme.</li>
       </ol>`
    : `<ol class="instalar-passos">
         <li>Abra o menu do navegador (os três pontinhos).</li>
         <li>Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</li>
         <li>Pronto: a estrela do Lumina Sancti aparece junto dos seus apps.</li>
       </ol>`;
  janela.classList.add('active');
}

function iniciarInstalacaoDoApp() {
  window.addEventListener('beforeinstallprompt', (evento) => {
    evento.preventDefault();
    pedidoDeInstalacao = evento;
    atualizarBotoesDeInstalar();
  });
  window.addEventListener('appinstalled', () => {
    pedidoDeInstalacao = null;
    atualizarBotoesDeInstalar();
  });
  ['nav-instalar', 'footer-instalar', 'convite-app-baixar'].forEach((id) => {
    const botao = document.getElementById(id);
    if (botao) botao.addEventListener('click', instalarApp);
  });
  const fecharConvite = document.getElementById('convite-app-fechar');
  if (fecharConvite) fecharConvite.addEventListener('click', () => {
    try { localStorage.setItem(CHAVE_DO_CONVITE_DO_APP, String(Date.now() + 3 * 24 * 60 * 60 * 1000)); } catch (e) {
    }
    mostrarConviteDoApp();
  });
  if (window.matchMedia) {
    ['(display-mode: standalone)', '(display-mode: window-controls-overlay)'].forEach((modo) => {
      const consulta = window.matchMedia(modo);
      if (consulta && consulta.addEventListener) consulta.addEventListener('change', atualizarBotoesDeInstalar);
    });
  }
  setInterval(() => {
    if (typeof sessaoAtual !== 'undefined' && sessaoAtual && !appJaInstalado() && !document.body.classList.contains('modo-kids') && !document.body.classList.contains('intro-ativa') && !document.querySelector('.search-modal.active, #certificado-janela, #recado-enfeite, #bau-janela')) abrirJanelaDoApp();
  }, 8000);
  const janela = document.getElementById('instalar-modal');
  const fechar = document.getElementById('instalar-fechar');
  if (fechar) fechar.addEventListener('click', () => janela.classList.remove('active'));
  if (janela) janela.addEventListener('click', (e) => { if (e.target === janela) janela.classList.remove('active'); });
  atualizarBotoesDeInstalar();
}

const PLANOS = [
  { id: 'free', nome: 'Gratuito', mensal: null, anual: null, perfis: '1 perfil', destaque: false, emblema: 'estrela',
    itens: [
      ['trilha', 'Trilhas dos santos, álbum de figurinhas e Ligas da Fé'],
      ['terco', 'Terço guiado, novenas, orações e exame de consciência'],
      ['trofeu', 'Joguinhos da fé para todas as idades'],
      ['vela', 'Histórias para dormir e Calendário do Advento'],
      ['conversa', 'Cenáculos e Comunidade com os amigos da fé'],
      ['estrela', 'Lumina: 5 perguntas por semana'],
      ['lampada', 'Quiz dos Santos com a Lumina: 3 por semana'],
      ['pessoa', 'Um perfil, de adulto ou de criança'],
    ] },
  { id: 'individual', nome: 'Individual', mensal: 'R$ 19,90', anual: 'R$ 219', porMesNoAnual: 'R$ 18,25', perfis: '1 perfil', destaque: false, emblema: 'pessoa',
    itens: [
      ['check', 'Tudo do plano Gratuito', true],
      ['estrela', 'Lumina: 20 perguntas por dia'],
      ['capelo', 'Cursos de aprofundamento para assinantes'],
      ['coroa', 'Todos os enfeites do perfil: molduras, efeitos e faixas'],
      ['lampada', 'Quiz dos Santos com a Lumina: 10 por dia'],
      ['som', 'Narração com voz natural (em breve)'],
    ] },
  { id: 'duo', nome: 'Duo', mensal: 'R$ 31,90', anual: 'R$ 349', porMesNoAnual: 'R$ 29,08', perfis: '2 perfis', destaque: false, emblema: 'aliancas',
    itens: [
      ['check', 'Tudo do plano Individual', true],
      ['usuarios', 'Dois perfis, cada um com as suas trilhas e a sua liga'],
      ['estrela', 'Lumina: 20 perguntas por dia em cada perfil'],
      ['trofeu', 'Ranking só entre vocês dois'],
    ] },
  { id: 'familia', nome: 'Família', mensal: 'R$ 43,80', anual: 'R$ 481', porMesNoAnual: 'R$ 40,08', perfis: 'Até 6 perfis', destaque: true, emblema: 'igreja',
    itens: [
      ['check', 'Tudo do plano Individual', true],
      ['usuarios', 'Até 6 perfis, de adultos e crianças'],
      ['coracao', 'Modo Kids com a Lumi e o PIN dos pais'],
      ['estrela', 'Lumina: 20 perguntas por dia em cada perfil de adulto'],
      ['trofeu', 'Ranking da família'],
    ] },
];
const COMPARACAO_DOS_PLANOS = [
  ['Trilhas, álbum de figurinhas e Ligas da Fé', true, true, true, true],
  ['Terço, novenas, orações e exame de consciência', true, true, true, true],
  ['Joguinhos da fé', true, true, true, true],
  ['Histórias para dormir e Advento', true, true, true, true],
  ['Cenáculos e Comunidade', true, true, true, true],
  ['Perguntas à Lumina', '5 por semana', '20 por dia', '20 por dia', '20 por dia'],
  ['Quiz dos Santos com a Lumina', '3 por semana', '10 por dia', '10 por dia', '10 por dia'],
  ['Perfis', '1', '1', '2', 'Até 6'],
  ['Cursos de aprofundamento', false, true, true, true],
  ['Enfeites do perfil', 'Básicos', 'Todos', 'Todos', 'Todos'],
  ['Ranking da família', false, false, true, true],
];
let periodoDosPlanos = 'mensal';

function estadoDaAssinaturaAtual() {
  return typeof estadoDaAssinatura !== 'undefined' ? estadoDaAssinatura : null;
}

function botaoDoPlano(plano) {
  const estado = estadoDaAssinaturaAtual();
  const logado = typeof contaLogada === 'function' && contaLogada();
  const planoAtual = estado && estado.plano ? estado.plano.id : (logado ? 'free' : null);
  const assinante = !!(estado && estado.assinatura && estado.assinatura.vale);
  const equipe = typeof contaEhDaEquipe !== 'undefined' && contaEhDaEquipe;
  const podeAssinar = !!estado && (estado.cobranca_ligada || equipe);
  if (plano.id === 'free') {
    return `<button class="plano-botao" disabled>${planoAtual === 'free' ? 'Plano atual' : 'Grátis'}</button>`;
  }
  if (assinante && plano.id === planoAtual) return '<button class="plano-botao plano-botao-atual" disabled>Plano atual</button>';
  if (assinante) return `<button class="plano-botao plano-botao-assinar" data-gerenciar="1">${tr('Trocar para {plano}', { plano: tr(plano.nome) })}</button>`;
  if (podeAssinar) return `<button class="plano-botao plano-botao-assinar" data-plano="${plano.id}">${tr('Assinar o {plano}', { plano: tr(plano.nome) })}</button>`;
  return '<button class="plano-botao" disabled>Em breve</button>';
}

function precoDoPlano(plano) {
  if (!plano.mensal) return '<p class="plano-preco">Grátis</p><p class="plano-preco-detalhe">Para sempre, sem cartão.</p>';
  if (periodoDosPlanos === 'anual') {
    return `<p class="plano-preco">${plano.anual}<small>/ano</small></p><p class="plano-preco-detalhe">${tr('Dá {valor} por mês. Pague 11 meses, use 12.', { valor: plano.porMesNoAnual })}</p>`;
  }
  return `<p class="plano-preco">${plano.mensal}<small>/mês</small></p><p class="plano-preco-detalhe">Cancele quando quiser.</p>`;
}

function lumiDoPlano(x, y, escala, rosto, giro) {
  if (typeof CORPO_DA_LUMI === 'undefined') return '';
  return `<g transform="translate(${x} ${y}) rotate(${giro || 0} ${60 * escala} ${60 * escala}) scale(${escala})"><path d="${CORPO_DA_LUMI}" fill="#ffd96b" stroke="#b9860f" stroke-width="3" stroke-linejoin="round"/><path d="M58 16 C61 33 69 45 84 54" fill="none" stroke="#fffbe8" stroke-width="3.4" stroke-linecap="round" opacity=".75"/><ellipse cx="41.5" cy="70" rx="5.5" ry="3.2" fill="#f4978e" opacity=".7"/><ellipse cx="78.5" cy="70" rx="5.5" ry="3.2" fill="#f4978e" opacity=".7"/>${ROSTOS_DA_LUMI[rosto] || ROSTOS_DA_LUMI.sorriso}</g>`;
}

function arteDoPlano(id, desvio = 0) {
  const brilho = (x, y, r) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="#fff" opacity=".9"/>`;
  const pinheiro = (x, y, t) => `<g transform="translate(${x} ${y}) scale(${t})"><rect x="-3" y="22" width="6" height="9" fill="#8a5a2b"/><path d="M0 -18L13 2H6L16 14H8L18 26H-18L-8 14H-16L-6 2H-13Z" fill="#2f8f5b"/><path d="M0 -18L13 2H6L0 -2L-6 2H-13Z" fill="#fff" opacity=".85"/><circle cx="-5" cy="10" r="2.2" fill="#ff5a6e"/><circle cx="6" cy="17" r="2.2" fill="#ffd96b"/><circle cx="-7" cy="21" r="2" fill="#8cc4ff"/></g>`;
  const floco = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".75"/>`;
  const fundo = '<path d="M0 104C34 72 66 66 104 92C140 58 190 54 232 88C262 66 296 66 320 82V140H0Z" fill="#fff" opacity=".2"/>' + floco(24, 70, 2.2) + floco(52, 92, 1.6) + floco(118, 26, 1.8) + floco(204, 18, 2.4) + floco(244, 62, 1.5) + floco(306, 66, 2) + floco(96, 72, 1.3) + pinheiro(30, 96, 0.9) + pinheiro(58, 104, 0.6) + pinheiro(298, 98, 0.75);
  const chao = fundo + '<path d="M0 112C50 88 100 96 150 108C210 122 260 86 320 100V140H0Z" fill="#dcecff"/><path d="M0 126C70 108 130 118 190 124C250 130 290 112 320 118V140H0Z" fill="#fff"/>';
  const cenas = {
    free: brilho(70, 46, 8) + brilho(262, 34, 11) + brilho(236, 84, 6) + chao + lumiDoPlano(166, 40, 0.74, 'sorriso', 0),
    individual: brilho(84, 40, 9) + brilho(284, 56, 8) + chao + lumiDoPlano(176, 44, 0.72, 'feliz', 0)
      + '<g transform="translate(219 46)"><path d="M-30 0L0 -13L30 0L0 13Z" fill="#1d2547" stroke="#fff" stroke-width="1.5"/><path d="M-15 6V15Q0 23 15 15V6L0 13Z" fill="#2c3766"/><path d="M26 2V18" stroke="#ffd96b" stroke-width="2.5"/><circle cx="26" cy="20" r="3.5" fill="#ffd96b"/></g>'
      + '<g transform="translate(128 108)"><path d="M0 0Q18 -9 36 0Q54 -9 72 0V14Q54 6 36 14Q18 6 0 14Z" fill="#fff" stroke="#3b2f9e" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 0V14" stroke="#3b2f9e" stroke-width="2.5"/></g>',
    duo: brilho(92, 30, 8) + brilho(290, 42, 9) + chao + lumiDoPlano(132, 46, 0.66, 'feliz', -10) + lumiDoPlano(214, 46, 0.66, 'sorriso', 10)
      + '<path d="M213 40c-4-10-19-6-15 4 3 7 15 14 15 14s12-7 15-14c4-10-11-14-15-4z" fill="#ff4f6d" stroke="#fff" stroke-width="2"/>',
    familia: brilho(108, 26, 8) + brilho(296, 30, 9)
      + `<g transform="translate(${262 + desvio} 52)">` + '<path d="M0 62V28L22 10L44 28V62Z" fill="#fff6dc"/><path d="M-4 30L22 8L48 30" fill="none" stroke="#b4532a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M22 -10V8M15 -4H29" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M15 62V46Q22 36 29 46V62Z" fill="#7a4a1e"/></g>'
      + chao + `<g transform="translate(${desvio} 0)">` + lumiDoPlano(116, 44, 0.66, 'sorriso', -6) + lumiDoPlano(184, 40, 0.7, 'feliz', 5) + lumiDoPlano(156, 80, 0.42, 'feliz', 0) + lumiDoPlano(232, 82, 0.4, 'sorriso', 8) + '</g>',
  };
  return `<svg class="plano-arte" viewBox="0 0 320 140" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${cenas[id] || cenas.free}</svg>`;
}

function renderizarPlanos() {
  const grade = document.getElementById('planos-grade');
  if (!grade) return;
  if (typeof desenharTesteGratis === 'function') desenharTesteGratis();
  document.querySelectorAll('.planos-periodo-botao').forEach((botao) => {
    botao.classList.toggle('ativo', botao.dataset.periodo === periodoDosPlanos);
    botao.setAttribute('aria-pressed', botao.dataset.periodo === periodoDosPlanos ? 'true' : 'false');
  });
  grade.innerHTML = PLANOS.map((plano, ordem) => `
    <div class="plano-cartao plano-${plano.id}${plano.destaque ? ' destaque' : ''}" data-plano-cartao="${plano.id}" style="--ordem:${ordem}">
      ${plano.destaque ? '<span class="plano-selo">Mais completo</span>' : ''}
      <div class="plano-cabeca">
        ${arteDoPlano(plano.id)}
        <span class="plano-emblema" aria-hidden="true">${icone(plano.emblema)}</span>
        <h3 class="plano-nome">${plano.nome}</h3>
        <p class="plano-perfis">${plano.perfis}</p>
        ${plano.destaque ? `<span class="plano-marca" aria-hidden="true">${icone('check')}</span>` : ''}
      </div>
      <div class="plano-corpo">
        ${precoDoPlano(plano)}
        <ul class="plano-itens">
          ${plano.itens.map(([nomeDoIcone, texto, base]) => `<li${base ? ' class="plano-item-base"' : ''}><span class="plano-item-icone">${icone(nomeDoIcone)}</span><span>${texto}</span></li>`).join('')}
        </ul>
      </div>
      ${botaoDoPlano(plano)}
    </div>`).join('');
  grade.querySelectorAll('[data-plano]').forEach((botao) => {
    botao.addEventListener('click', () => { if (typeof assinarPlano === 'function') assinarPlano(botao.dataset.plano, periodoDosPlanos, botao); });
  });
  grade.querySelectorAll('[data-gerenciar]').forEach((botao) => {
    botao.addEventListener('click', () => { if (typeof gerenciarAssinatura === 'function') gerenciarAssinatura(botao); });
  });
  desenharComparacaoDosPlanos();
  if (typeof atualizarRodapeDosPlanos === 'function') atualizarRodapeDosPlanos();
}

function celulaDaComparacao(valor) {
  if (valor === true) return `<span class="planos-comparar-sim" aria-label="Sim">${icone('check')}</span>`;
  if (valor === false) return '<span class="planos-comparar-nao" aria-label="Não">—</span>';
  return `<span class="planos-comparar-texto">${valor}</span>`;
}

function desenharComparacaoDosPlanos() {
  const lugar = document.getElementById('planos-comparar');
  if (!lugar) return;
  lugar.innerHTML = `
    <h3 class="planos-comparar-titulo">Compare os planos</h3>
    <div class="planos-comparar-rolagem">
      <table class="planos-comparar-tabela">
        <thead><tr><th></th>${PLANOS.map((p) => `<th class="${p.destaque ? 'destaque' : ''}">${p.nome}</th>`).join('')}</tr></thead>
        <tbody>
          ${COMPARACAO_DOS_PLANOS.map(([nome, ...valores]) => `<tr><th scope="row">${nome}</th>${valores.map((v, i) => `<td class="${PLANOS[i].destaque ? 'destaque' : ''}">${celulaDaComparacao(v)}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function abrirPlanos() {
  if (typeof closeSidebar === 'function') closeSidebar();
  mudarDeView('view-planos');
  renderizarPlanos();
  if (typeof carregarAssinaturaSemFalhar === 'function') carregarAssinaturaSemFalhar().then(() => renderizarPlanos());
}

function iniciarContaGooglePlanosEApp() {
  const google = document.getElementById('auth-google');
  const divisor = document.getElementById('auth-divisor');
  if (google) {
    google.hidden = !LOGIN_COM_GOOGLE_ATIVO;
    if (divisor) divisor.hidden = !LOGIN_COM_GOOGLE_ATIVO;
    const aviso = document.getElementById('auth-google-aviso');
    if (aviso) aviso.hidden = !LOGIN_COM_GOOGLE_ATIVO;
    google.addEventListener('click', entrarComGoogle);
  }
  avisarErroDoGoogle();
  const completar = document.getElementById('completar-form');
  if (completar) completar.addEventListener('submit', concluirCadastro);
  const outraConta = document.getElementById('completar-outra-conta');
  if (outraConta) outraConta.addEventListener('click', usarOutraConta);

  const planos = document.getElementById('nav-planos');
  if (planos) planos.addEventListener('click', abrirPlanos);
  const voltarPlanos = document.getElementById('btn-back-planos');
  if (voltarPlanos) voltarPlanos.addEventListener('click', () => mudarDeView('view-home'));
  document.querySelectorAll('.planos-periodo-botao').forEach((botao) => {
    botao.addEventListener('click', () => {
      periodoDosPlanos = botao.dataset.periodo === 'anual' ? 'anual' : 'mensal';
      renderizarPlanos();
    });
  });

  iniciarInstalacaoDoApp();
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const tinhaControle = !!navigator.serviceWorker.controller;
    const abriuEm = Date.now();
    let recarregou = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!tinhaControle || recarregou || navigator.webdriver) return;
      recarregou = true;
      if (Date.now() - abriuEm < 12000) window.location.reload();
      else if (typeof avisarNoSite === 'function') avisarNoSite(typeof tr === 'function' ? tr('Versão nova pronta. Feche e abra o Lumina Sancti para usar.') : 'Versão nova pronta. Feche e abra o Lumina Sancti para usar.');
    });
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const sobre = document.getElementById('nav-sobre');
  if (sobre) sobre.addEventListener('click', () => { if (typeof closeSidebar === 'function') closeSidebar(); mudarDeView('view-sobre'); });
  const voltar = document.getElementById('btn-back-sobre');
  if (voltar) voltar.addEventListener('click', () => mudarDeView('view-home'));
});

function desenharPerfilNoMenu() {
  const nav = document.querySelector('#sidebar .sidebar-nav');
  if (!nav) return;
  let lugar = document.getElementById('sidebar-perfil');
  if (!lugar) {
    lugar = document.createElement('div');
    lugar.id = 'sidebar-perfil';
    lugar.className = 'sidebar-perfil';
    nav.insertBefore(lugar, nav.firstChild);
  }
  const membro = typeof membroAtivo !== 'undefined' ? membroAtivo : null;
  const logado = typeof contaLogada === 'function' && contaLogada();
  const infantil = document.body.classList.contains('modo-kids');
  if (!logado || !membro || infantil) { lugar.hidden = true; lugar.innerHTML = ''; return; }
  lugar.hidden = false;
  const avatar = typeof avatarDoCenaculo === 'function' ? avatarDoCenaculo(membro.avatar, membro.fotoUrl, 'pequeno') : '';
  const nome = String(membro.nome || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  lugar.innerHTML = `<button type="button" class="sidebar-perfil-eu" id="sidebar-perfil-eu">${avatar}<span class="sidebar-perfil-textos"><b translate="no">${nome}</b><small>${tr('Meu perfil')}</small></span></button><button type="button" class="sidebar-perfil-trocar" id="sidebar-perfil-trocar">${tr('Trocar perfil')}</button>`;
  lugar.querySelector('#sidebar-perfil-eu').addEventListener('click', () => { if (typeof closeSidebar === 'function') closeSidebar(); const botao = document.getElementById('conta-menu-perfil'); if (botao) botao.click(); });
  lugar.querySelector('#sidebar-perfil-trocar').addEventListener('click', () => { if (typeof closeSidebar === 'function') closeSidebar(); if (typeof abrirSelecaoDePerfis === 'function') abrirSelecaoDePerfis('inicio'); });
}

let usuarioDoMenuDaConta = { perfil: null, usuario: '' };

function preencherCabecaDoMenuDaConta(mostrarCabeca) {
  const cabeca = document.getElementById('conta-menu-cabeca');
  if (!cabeca) return;
  const membro = typeof membroAtivo !== 'undefined' && membroAtivo ? membroAtivo : null;
  if (!mostrarCabeca || !membro) { cabeca.hidden = true; cabeca.innerHTML = ''; return; }
  const usuario = usuarioDoMenuDaConta.perfil === membro.id ? usuarioDoMenuDaConta.usuario : '';
  cabeca.hidden = false;
  cabeca.innerHTML = `${typeof desenharAvatar === 'function' ? desenharAvatar(membro.avatar, membro.fotoUrl || '', 'pequeno') : ''}<span class="conta-menu-quem"><strong translate="no">${escaparTexto(membro.nome || '')}</strong>${usuario ? `<small translate="no">@${escaparTexto(usuario)}</small>` : ''}</span>`;
  if (usuarioDoMenuDaConta.perfil !== membro.id && membro.tipo === 'adulto' && typeof supabaseCliente !== 'undefined' && supabaseCliente) {
    usuarioDoMenuDaConta = { perfil: membro.id, usuario: '' };
    supabaseCliente.rpc('meu_usuario', { _pid: membro.id }).then(({ data }) => {
      if (data && data.usuario && usuarioDoMenuDaConta.perfil === membro.id) { usuarioDoMenuDaConta.usuario = data.usuario; preencherCabecaDoMenuDaConta(true); }
    }, () => {});
  }
}

const SELETOR_DO_TOQUE = '.filter-btn, .card, .sdd-card, .atalho-cartao, .jogo-cartao, .perfil-cartao, .barra-app-botao, .conta-opcao, .lumina-pronta, .amigos-opcao';
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('pointerdown', (evento) => {
    const alvo = evento.target && evento.target.closest ? evento.target.closest(SELETOR_DO_TOQUE) : null;
    if (!alvo) return;
    alvo.classList.remove('tocado');
    void alvo.offsetWidth;
    alvo.classList.add('tocado');
    setTimeout(() => alvo.classList.remove('tocado'), 500);
  }, { passive: true });
  document.addEventListener('click', (evento) => {
    if (evento.target && evento.target.closest && evento.target.closest('#conta-btn')) preencherCabecaDoMenuDaConta(!!sessaoAtual && !document.body.classList.contains('modo-kids'));
  }, true);
}

function rotuloDoBotaoDaPergunta(texto) {
  const t = String(texto || '').trim().toLowerCase();
  const pt = (typeof idiomaAtual === 'undefined' || idiomaAtual === 'pt');
  if (/^(apagar|delete|borrar)/.test(t)) return pt ? 'Apagar' : (idiomaAtual === 'es' ? 'Borrar' : 'Delete');
  if (/^(excluir|só para confirmar|tem certeza)/.test(t)) return 'Excluir';
  if (/^(sair da conta|sign out|¿cerrar)/.test(t)) return pt ? 'Sair' : (idiomaAtual === 'es' ? 'Salir' : 'Sign out');
  if (/^(gerar|generate|generar)/.test(t)) return pt ? 'Gerar código novo' : (idiomaAtual === 'es' ? 'Generar' : 'Generate');
  if (/^(começar|comecar|start|empezar)/.test(t)) return pt ? 'Começar de novo' : (idiomaAtual === 'es' ? 'Empezar de nuevo' : 'Start over');
  return pt ? 'Confirmar' : (idiomaAtual === 'es' ? 'Confirmar' : 'Confirm');
}

function perguntarNoSite(texto) {
  if (typeof navigator !== 'undefined' && navigator.webdriver) return Promise.resolve(window.confirm(texto));
  return new Promise((resolver) => {
    const perigo = /excluir|apagar|apaga tudo|delete|borrar/i.test(String(texto));
    const pt = (typeof idiomaAtual === 'undefined' || idiomaAtual === 'pt');
    const fundo = document.createElement('div');
    fundo.className = 'pergunta-do-site-fundo';
    fundo.innerHTML = `<div class="pergunta-do-site${perigo ? ' perigo' : ''}" role="alertdialog" aria-modal="true">
      <span class="pergunta-do-site-icone" aria-hidden="true">${perigo ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg>' : '<svg viewBox="0 0 100 100"><path fill="currentColor" d="M50 0 C52 35 65 48 100 50 C65 52 52 65 50 100 C48 65 35 52 0 50 C35 48 48 35 50 0 Z"/></svg>'}</span>
      <p class="pergunta-do-site-texto"></p>
      <div class="pergunta-do-site-botoes"><button type="button" class="pergunta-do-site-nao">${pt ? 'Cancelar' : (idiomaAtual === 'es' ? 'Cancelar' : 'Cancel')}</button><button type="button" class="pergunta-do-site-sim"></button></div>
    </div>`;
    fundo.querySelector('.pergunta-do-site-texto').textContent = String(texto || '');
    fundo.querySelector('.pergunta-do-site-sim').textContent = rotuloDoBotaoDaPergunta(texto);
    const fechar = (resposta) => {
      fundo.classList.remove('aberta');
      document.removeEventListener('keydown', tecla, true);
      setTimeout(() => fundo.remove(), 220);
      resolver(resposta);
    };
    const tecla = (e) => { if (e.key === 'Escape') { e.preventDefault(); fechar(false); } };
    fundo.addEventListener('click', (e) => { if (e.target === fundo) fechar(false); });
    fundo.querySelector('.pergunta-do-site-nao').addEventListener('click', () => fechar(false));
    fundo.querySelector('.pergunta-do-site-sim').addEventListener('click', () => fechar(true));
    document.addEventListener('keydown', tecla, true);
    document.body.appendChild(fundo);
    requestAnimationFrame(() => fundo.classList.add('aberta'));
    setTimeout(() => { const b = fundo.querySelector(perigo ? '.pergunta-do-site-nao' : '.pergunta-do-site-sim'); if (b) b.focus(); }, 60);
  });
}

function avisarNoSite(texto) {
  const antigo = document.querySelector('.aviso-do-site');
  if (antigo) antigo.remove();
  const aviso = document.createElement('div');
  aviso.className = 'aviso-do-site';
  aviso.setAttribute('role', 'status');
  aviso.textContent = String(texto || '');
  document.body.appendChild(aviso);
  requestAnimationFrame(() => aviso.classList.add('aberto'));
  setTimeout(() => { aviso.classList.remove('aberto'); setTimeout(() => aviso.remove(), 300); }, 3800);
}

if (typeof navigator !== 'undefined' && !navigator.webdriver && typeof window !== 'undefined') {
  window.alert = (texto) => avisarNoSite(texto);
}
