const TRILHAS_ORIGINAIS = [
  {"slug":"santo-francisco","santo":"São Francisco de Assis","titulo":"São Francisco de Assis","descricao":"O pobre de Assis que abraçou a criação inteira.","medalha":"Pobreza","virtude":"Pobreza",
   "licoes":[
    {"slug":"francisco-1","titulo":"O jovem de Assis","conteudo":[
      {"tipo":"multipla","enunciado":"Em que cidade da Itália nasceu São Francisco?","opcoes":["Assis","Roma","Pádua","Milão"],"correta":0,"explicacao":"Francisco nasceu em Assis, na Úmbria, por volta de 1181."},
      {"tipo":"vf","enunciado":"Antes da conversão, Francisco sonhava em ser cavaleiro.","correta":true,"explicacao":"Ele partiu para a guerra sonhando com glória militar antes de ouvir o chamado de Deus."}]},
    {"slug":"francisco-2","titulo":"Repara a minha Igreja","conteudo":[
      {"tipo":"multipla","enunciado":"O que o Crucifixo de São Damião pediu a Francisco?","opcoes":["Vai e repara a minha Igreja","Constrói um castelo","Volta para teu pai","Parte para Jerusalém"],"correta":0,"explicacao":"Francisco entendeu primeiro a pedra; depois compreendeu que era a Igreja viva."},
      {"tipo":"ordenar","enunciado":"Ordene a oração de São Francisco:","blocos":["Senhor, fazei-me","instrumento","da vossa paz"],"explicacao":"É a oração simples atribuída ao santo de Assis."}]},
    {"slug":"francisco-3","titulo":"Irmão sol, irmã lua","conteudo":[
      {"tipo":"multipla","enunciado":"Qual cântico de Francisco louva a Deus pelas criaturas?","opcoes":["Cântico das Criaturas","Te Deum","Magnificat","Salve Rainha"],"correta":0,"explicacao":"O Cântico do Irmão Sol louva Deus por sol, lua, água e terra."},
      {"tipo":"vf","enunciado":"São Francisco recebeu os estigmas no monte Alverne.","correta":true,"explicacao":"Em 1224 recebeu as chagas de Cristo no monte Alverne."}]}]},

  {"slug":"santo-jose","santo":"São José","titulo":"São José","descricao":"O guardião silencioso do Redentor.","medalha":"Fidelidade","virtude":"Fidelidade",
   "licoes":[
    {"slug":"jose-1","titulo":"O justo","conteudo":[
      {"tipo":"multipla","enunciado":"Qual era o ofício de São José?","opcoes":["Carpinteiro","Pescador","Escriba","Pastor"],"correta":0,"explicacao":"O Evangelho o chama de o carpinteiro."},
      {"tipo":"vf","enunciado":"Nenhuma palavra de São José é registrada nos Evangelhos.","correta":true,"explicacao":"José é o santo do silêncio obediente."}]},
    {"slug":"jose-2","titulo":"A fuga para o Egito","conteudo":[
      {"tipo":"multipla","enunciado":"Como José recebeu o aviso para fugir ao Egito?","opcoes":["Em sonho, por um anjo","Por uma carta","Por Maria","Por um profeta"],"correta":0,"explicacao":"O anjo do Senhor lhe apareceu em sonho."},
      {"tipo":"vf","enunciado":"A Sagrada Família fugiu por causa de Herodes.","correta":true,"explicacao":"Herodes mandou matar os meninos de Belém."}]},
    {"slug":"jose-3","titulo":"Padroeiro da Igreja","conteudo":[
      {"tipo":"multipla","enunciado":"São José é padroeiro de quê?","opcoes":["Da Igreja universal e da boa morte","Dos viajantes","Dos estudantes","Dos músicos"],"correta":0,"explicacao":"Pio IX o declarou padroeiro da Igreja universal em 1870."},
      {"tipo":"ordenar","enunciado":"Ordene a invocação:","blocos":["São José","protetor","da Sagrada Família"],"explicacao":"José guardou Jesus e Maria."}]}]},

  {"slug":"santa-teresinha","santo":"Santa Teresinha do Menino Jesus","titulo":"Santa Teresinha","descricao":"O pequeno caminho da confiança.","medalha":"Pequenez","virtude":"Confiança",
   "licoes":[
    {"slug":"teresinha-1","titulo":"A florzinha de Lisieux","conteudo":[
      {"tipo":"multipla","enunciado":"Em que cidade francesa Teresinha foi carmelita?","opcoes":["Lisieux","Lourdes","Paris","Nevers"],"correta":0,"explicacao":"Entrou no Carmelo de Lisieux aos 15 anos."},
      {"tipo":"vf","enunciado":"Teresinha morreu jovem, aos 24 anos.","correta":true,"explicacao":"Morreu de tuberculose em 1897."}]},
    {"slug":"teresinha-2","titulo":"O pequeno caminho","conteudo":[
      {"tipo":"multipla","enunciado":"Em que consiste o pequeno caminho?","opcoes":["Fazer coisas pequenas com grande amor","Fazer grandes penitências","Peregrinar muito","Estudar teologia"],"correta":0,"explicacao":"Santidade escondida no cotidiano, com confiança de criança."},
      {"tipo":"ordenar","enunciado":"Ordene a frase de Teresinha:","blocos":["Minha vocação","é o amor","no coração da Igreja"],"explicacao":"Frase da História de uma Alma."}]},
    {"slug":"teresinha-3","titulo":"Doutora e missionária","conteudo":[
      {"tipo":"vf","enunciado":"Teresinha é padroeira das missões mesmo sem nunca ter saído do convento.","correta":true,"explicacao":"Rezava e oferecia sacrifícios pelos missionários."},
      {"tipo":"multipla","enunciado":"Qual livro conta sua vida, escrito por ela?","opcoes":["História de uma Alma","Confissões","Castelo Interior","Imitação de Cristo"],"correta":0,"explicacao":"História de uma Alma foi publicada após sua morte."}]}]},

  {"slug":"santo-antonio","santo":"Santo Antônio de Pádua","titulo":"Santo Antônio de Pádua","descricao":"O martelo dos hereges e amigo dos pobres.","medalha":"Sabedoria","virtude":"Sabedoria",
   "licoes":[
    {"slug":"antonio-1","titulo":"De Lisboa a Pádua","conteudo":[
      {"tipo":"multipla","enunciado":"Onde nasceu Santo Antônio?","opcoes":["Lisboa","Pádua","Assis","Sevilha"],"correta":0,"explicacao":"Nasceu em Lisboa, Portugal, em 1195."},
      {"tipo":"vf","enunciado":"Santo Antônio entrou na ordem franciscana.","correta":true,"explicacao":"Deixou os cônegos agostinianos pelos franciscanos."}]},
    {"slug":"antonio-2","titulo":"Doutor evangélico","conteudo":[
      {"tipo":"multipla","enunciado":"Santo Antônio é lembrado sobretudo como?","opcoes":["Grande pregador","Rei","Eremita","Mártir"],"correta":0,"explicacao":"Sua pregação bíblica lhe valeu o título de Doutor Evangélico."},
      {"tipo":"ordenar","enunciado":"Ordene o pedido popular:","blocos":["Santo Antônio","ajudai-me a encontrar","o que perdi"],"explicacao":"É invocado como santo das coisas perdidas."}]},
    {"slug":"antonio-3","titulo":"Amigo dos pobres","conteudo":[
      {"tipo":"vf","enunciado":"O Pão dos Pobres é uma obra de caridade ligada a Santo Antônio.","correta":true,"explicacao":"A devoção sustenta obras para os necessitados."},
      {"tipo":"multipla","enunciado":"Como é comumente representado?","opcoes":["Com o Menino Jesus e um lírio","Com uma espada","Com uma coroa","Com um leão"],"correta":0,"explicacao":"O lírio simboliza pureza; o Menino, sua visão."}]}]},

  {"slug":"padre-pio","santo":"São Padre Pio","titulo":"São Padre Pio","descricao":"Reza, espera e não te preocupes.","medalha":"Penitência","virtude":"Penitência",
   "licoes":[
    {"slug":"pio-1","titulo":"O frade de Pietrelcina","conteudo":[
      {"tipo":"multipla","enunciado":"A que ordem pertencia Padre Pio?","opcoes":["Capuchinhos","Dominicanos","Jesuítas","Beneditinos"],"correta":0,"explicacao":"Foi frade capuchinho em San Giovanni Rotondo."},
      {"tipo":"vf","enunciado":"Padre Pio carregou os estigmas por cerca de 50 anos.","correta":true,"explicacao":"Recebeu as chagas em 1918."}]},
    {"slug":"pio-2","titulo":"O confessionário","conteudo":[
      {"tipo":"multipla","enunciado":"Que ministério marcou a vida de Padre Pio?","opcoes":["A confissão","O ensino universitário","A diplomacia","A música"],"correta":0,"explicacao":"Passava horas confessando peregrinos."},
      {"tipo":"ordenar","enunciado":"Ordene o conselho do santo:","blocos":["Reza,","espera","e não te preocupes"],"explicacao":"Frase famosa de Padre Pio."}]},
    {"slug":"pio-3","titulo":"Casa alívio do sofrimento","conteudo":[
      {"tipo":"vf","enunciado":"Padre Pio fundou um hospital para os doentes.","correta":true,"explicacao":"A Casa Sollievo della Sofferenza."},
      {"tipo":"multipla","enunciado":"Em que ano foi canonizado?","opcoes":["2002","1987","1968","2015"],"correta":0,"explicacao":"João Paulo II o canonizou em 2002."}]}]},

  {"slug":"nossa-senhora","santo":"Nossa Senhora","titulo":"Nossa Senhora","descricao":"O sim que abriu o Céu.","medalha":"Humildade","virtude":"Humildade",
   "licoes":[
    {"slug":"maria-1","titulo":"A Anunciação","conteudo":[
      {"tipo":"multipla","enunciado":"Qual anjo anunciou a Maria?","opcoes":["Gabriel","Miguel","Rafael","Uriel"],"correta":0,"explicacao":"O arcanjo Gabriel, em Nazaré."},
      {"tipo":"ordenar","enunciado":"Ordene a resposta de Maria:","blocos":["Eis a serva do Senhor,","faça-se em mim","segundo a vossa palavra"],"explicacao":"O fiat de Maria."}]},
    {"slug":"maria-2","titulo":"O Magnificat","conteudo":[
      {"tipo":"multipla","enunciado":"Onde Maria proclamou o Magnificat?","opcoes":["Na visita a Isabel","No Templo","Em Belém","No Calvário"],"correta":0,"explicacao":"Na Visitação a sua prima Isabel."},
      {"tipo":"vf","enunciado":"O Magnificat exalta os humildes e derruba os poderosos.","correta":true,"explicacao":"Deus derruba os poderosos de seus tronos e eleva os humildes."}]},
    {"slug":"maria-3","titulo":"Mãe da Igreja","conteudo":[
      {"tipo":"multipla","enunciado":"Quem Jesus entregou a Maria na cruz?","opcoes":["O discípulo amado","Pedro","Tiago","Nicodemos"],"correta":0,"explicacao":"Eis aí a tua mãe, disse a João."},
      {"tipo":"vf","enunciado":"O Rosário medita mistérios da vida de Jesus e Maria.","correta":true,"explicacao":"São quatro conjuntos de mistérios."}]}]},

  {"slug":"sao-bento","santo":"São Bento","titulo":"São Bento","descricao":"Ora et labora: ordem para a vida.","medalha":"Ordem","virtude":"Disciplina",
   "licoes":[
    {"slug":"bento-1","titulo":"Pai do monaquismo","conteudo":[
      {"tipo":"multipla","enunciado":"Qual lema resume a regra beneditina?","opcoes":["Ora et labora","Carpe diem","Sola fide","Veni vidi vici"],"correta":0,"explicacao":"Reza e trabalha."},
      {"tipo":"vf","enunciado":"São Bento é padroeiro da Europa.","correta":true,"explicacao":"Proclamado por Paulo VI em 1964."}]},
    {"slug":"bento-2","titulo":"A Regra","conteudo":[
      {"tipo":"multipla","enunciado":"O que a Regra de São Bento organiza?","opcoes":["A vida dos monges","O calendário civil","A liturgia oriental","As cruzadas"],"correta":0,"explicacao":"Oração, trabalho, leitura e hospitalidade."},
      {"tipo":"ordenar","enunciado":"Ordene a máxima beneditina:","blocos":["Que em tudo","Deus seja","glorificado"],"explicacao":"Ut in omnibus glorificetur Deus."}]},
    {"slug":"bento-3","titulo":"A medalha de São Bento","conteudo":[
      {"tipo":"vf","enunciado":"A medalha de São Bento traz uma oração de exorcismo abreviada.","correta":true,"explicacao":"As letras representam frases latinas de proteção."},
      {"tipo":"multipla","enunciado":"Onde São Bento fundou seu mosteiro principal?","opcoes":["Monte Cassino","Cluny","Assis","Subiaco Novo"],"correta":0,"explicacao":"Monte Cassino, na Itália."}]}]},

  {"slug":"santa-clara","santo":"Santa Clara de Assis","titulo":"Santa Clara de Assis","descricao":"A luz que escolheu o essencial.","medalha":"Pureza","virtude":"Pureza",
   "licoes":[
    {"slug":"clara-1","titulo":"A fuga de Assis","conteudo":[
      {"tipo":"multipla","enunciado":"Quem ajudou Clara a abraçar a vida religiosa?","opcoes":["São Francisco","São Bento","Santo Antônio","São Domingos"],"correta":0,"explicacao":"Francisco a acolheu na Porciúncula."},
      {"tipo":"vf","enunciado":"Clara fundou a ordem das Clarissas.","correta":true,"explicacao":"As Damas Pobres de São Damião."}]},
    {"slug":"clara-2","titulo":"A Eucaristia que defende","conteudo":[
      {"tipo":"multipla","enunciado":"Com o que Clara teria afastado invasores do convento?","opcoes":["O Santíssimo Sacramento","Uma espada","Um exército","Um muro novo"],"correta":0,"explicacao":"Ergueu a custódia diante dos soldados."},
      {"tipo":"ordenar","enunciado":"Ordene o conselho de Clara:","blocos":["Olha para Ele,","considera-O,","contempla-O"],"explicacao":"Carta a Santa Inês de Praga."}]},
    {"slug":"clara-3","titulo":"Padroeira","conteudo":[
      {"tipo":"vf","enunciado":"Santa Clara é padroeira da televisão.","correta":true,"explicacao":"Por ter visto à distância a missa estando doente."},
      {"tipo":"multipla","enunciado":"Qual era o tesouro de Clara?","opcoes":["A pobreza evangélica","O ouro","As terras","Os livros"],"correta":0,"explicacao":"Lutou pelo privilégio da pobreza."}]}]},

  {"slug":"joao-paulo-ii","santo":"São João Paulo II","titulo":"São João Paulo II","descricao":"Não tenhais medo!","medalha":"Coragem","virtude":"Coragem",
   "licoes":[
    {"slug":"jpii-1","titulo":"O papa polonês","conteudo":[
      {"tipo":"multipla","enunciado":"De que país veio João Paulo II?","opcoes":["Polônia","Itália","Alemanha","Argentina"],"correta":0,"explicacao":"Karol Wojtyła nasceu em Wadowice."},
      {"tipo":"ordenar","enunciado":"Ordene o convite do início do pontificado:","blocos":["Não tenhais medo!","Abri as portas","a Cristo"],"explicacao":"Homilia de 1978."}]},
    {"slug":"jpii-2","titulo":"Os jovens","conteudo":[
      {"tipo":"vf","enunciado":"João Paulo II criou a Jornada Mundial da Juventude.","correta":true,"explicacao":"A primeira JMJ internacional foi em 1987."},
      {"tipo":"multipla","enunciado":"Qual devoção ele difundiu com Santa Faustina?","opcoes":["Divina Misericórdia","Escapulário","Via Sacra","Novena do Natal"],"correta":0,"explicacao":"Instituiu o Domingo da Divina Misericórdia."}]},
    {"slug":"jpii-3","titulo":"Perdão e testemunho","conteudo":[
      {"tipo":"vf","enunciado":"Ele perdoou publicamente quem atentou contra sua vida.","correta":true,"explicacao":"Visitou Ali Ağca na prisão."},
      {"tipo":"multipla","enunciado":"Que mistérios do Rosário ele acrescentou?","opcoes":["Luminosos","Gloriosos","Dolorosos","Gozosos"],"correta":0,"explicacao":"Propostos em 2002."}]}]},

  {"slug":"santa-rita","santo":"Santa Rita de Cássia","titulo":"Santa Rita de Cássia","descricao":"A santa das causas impossíveis.","medalha":"Perseverança","virtude":"Perseverança",
   "licoes":[
    {"slug":"rita-1","titulo":"Esposa e mãe","conteudo":[
      {"tipo":"multipla","enunciado":"Santa Rita é invocada para quê?","opcoes":["Causas impossíveis","Viagens","Estudos","Colheitas"],"correta":0,"explicacao":"É a padroeira das causas difíceis."},
      {"tipo":"vf","enunciado":"Antes de ser religiosa, Rita foi casada e mãe.","correta":true,"explicacao":"Só entrou no convento após enviuvar."}]},
    {"slug":"rita-2","titulo":"O perdão","conteudo":[
      {"tipo":"multipla","enunciado":"O que Rita pediu quando o marido foi morto?","opcoes":["O perdão entre as famílias","Vingança","Dinheiro","Exílio"],"correta":0,"explicacao":"Pediu a paz e o fim da rixa."},
      {"tipo":"ordenar","enunciado":"Ordene a oração:","blocos":["Santa Rita,","advogada","das causas impossíveis"],"explicacao":"Invocação tradicional."}]},
    {"slug":"rita-3","titulo":"O espinho","conteudo":[
      {"tipo":"vf","enunciado":"Rita recebeu na testa a ferida de um espinho da coroa de Cristo.","correta":true,"explicacao":"Carregou a chaga por quinze anos."},
      {"tipo":"multipla","enunciado":"Em que ordem Rita entrou?","opcoes":["Agostinianas","Carmelitas","Clarissas","Dominicanas"],"correta":0,"explicacao":"No mosteiro agostiniano de Cássia."}]}]},

  {"slug":"sao-judas","santo":"São Judas Tadeu","titulo":"São Judas Tadeu","descricao":"Apóstolo da esperança.","medalha":"Esperança","virtude":"Esperança",
   "licoes":[
    {"slug":"judas-1","titulo":"O apóstolo","conteudo":[
      {"tipo":"multipla","enunciado":"São Judas Tadeu foi um dos quantos apóstolos?","opcoes":["Doze","Setenta","Três","Sete"],"correta":0,"explicacao":"Faz parte do colégio dos Doze."},
      {"tipo":"vf","enunciado":"Judas Tadeu é o mesmo que Judas Iscariotes.","correta":false,"explicacao":"São pessoas diferentes; Tadeu permaneceu fiel."}]},
    {"slug":"judas-2","titulo":"A carta","conteudo":[
      {"tipo":"multipla","enunciado":"Há no Novo Testamento uma carta atribuída a ele?","opcoes":["Sim, a Carta de Judas","Não","Duas cartas","Um evangelho"],"correta":0,"explicacao":"É uma das cartas católicas."},
      {"tipo":"ordenar","enunciado":"Ordene a invocação:","blocos":["São Judas Tadeu,","apóstolo","das causas difíceis"],"explicacao":"Devoção muito viva no Brasil."}]},
    {"slug":"judas-3","titulo":"Devoção","conteudo":[
      {"tipo":"vf","enunciado":"Sua festa é celebrada em 28 de outubro.","correta":true,"explicacao":"Junto com São Simão."},
      {"tipo":"multipla","enunciado":"Como é representado com frequência?","opcoes":["Com uma chama sobre a cabeça","Com uma âncora","Com um leão","Com um livro fechado"],"correta":0,"explicacao":"A chama recorda Pentecostes."}]}]},

  {"slug":"teresa-avila","santo":"Santa Teresa de Ávila","titulo":"Santa Teresa de Ávila","descricao":"Mestra da oração e do castelo interior.","medalha":"Oração","virtude":"Oração",
   "licoes":[
    {"slug":"avila-1","titulo":"A reformadora","conteudo":[
      {"tipo":"multipla","enunciado":"Qual ordem Santa Teresa reformou?","opcoes":["Carmelitas","Beneditinos","Franciscanos","Jesuítas"],"correta":0,"explicacao":"Fundou os Carmelitas Descalços."},
      {"tipo":"vf","enunciado":"Teresa de Ávila é Doutora da Igreja.","correta":true,"explicacao":"Primeira mulher declarada Doutora, em 1970."}]},
    {"slug":"avila-2","titulo":"Castelo interior","conteudo":[
      {"tipo":"multipla","enunciado":"O que é o Castelo Interior?","opcoes":["A alma com suas moradas","Um convento","Uma fortaleza real","Uma cidade"],"correta":0,"explicacao":"Sete moradas até a união com Deus."},
      {"tipo":"ordenar","enunciado":"Ordene o poema de Teresa:","blocos":["Nada te perturbe,","nada te espante,","só Deus basta"],"explicacao":"O marcador de páginas de Santa Teresa."}]},
    {"slug":"avila-3","titulo":"Amizade com Deus","conteudo":[
      {"tipo":"multipla","enunciado":"Como Teresa define a oração?","opcoes":["Tratar de amizade com quem sabemos que nos ama","Recitar fórmulas","Pedir bens","Guardar silêncio apenas"],"correta":0,"explicacao":"Definição clássica do Livro da Vida."},
      {"tipo":"vf","enunciado":"Teresa teve como discípulo São João da Cruz.","correta":true,"explicacao":"Juntos reformaram o Carmelo."}]}]},
  {"slug":"santa-dulce","santo":"Santa Dulce dos Pobres","titulo":"Santa Dulce dos Pobres","descricao":"O Anjo Bom da Bahia, que fez de um galinheiro um hospital.","medalha":"Caridade","virtude":"Caridade",
   "licoes":[
    {"slug":"dulce-1","titulo":"A menina de Salvador","conteudo":[
      {"tipo":"multipla","enunciado":"Em que cidade nasceu Santa Dulce dos Pobres?","opcoes":["Salvador","Recife","Rio de Janeiro","São Paulo"],"correta":0,"explicacao":"Ela nasceu em Salvador, na Bahia, em 26 de maio de 1914."},
      {"tipo":"vf","enunciado":"O nome de batismo de Irmã Dulce era Maria Rita.","correta":true,"explicacao":"Ela se chamava Maria Rita de Souza Brito Lopes Pontes."},
      {"tipo":"multipla","enunciado":"Por que ela passou a se chamar Dulce na vida religiosa?","opcoes":["Em homenagem à mãe","Por causa de uma rainha","Por ser o nome de uma cidade","Por sorteio"],"correta":0,"explicacao":"A mãe dela se chamava Dulce e morreu quando a filha tinha 6 anos."},
      {"tipo":"vf","enunciado":"A família de Maria Rita era muito pobre.","correta":false,"explicacao":"O pai, Augusto, era dentista e professor, e a família vivia bem. Ela escolheu servir os pobres."},
      {"tipo":"multipla","enunciado":"Com quantos anos Maria Rita começou a cuidar de pobres e doentes na porta de casa?","opcoes":["13 anos","5 anos","30 anos","50 anos"],"correta":0,"explicacao":"Aos 13 anos, a porta da casa da família ficou conhecida como a Portaria de São Francisco."},
      {"tipo":"vf","enunciado":"Quando jovem, ela torcia por um time de futebol de Salvador.","correta":true,"explicacao":"Era torcedora do Ypiranga, um time da Bahia."},
      {"tipo":"multipla","enunciado":"Em que congregação ela entrou?","opcoes":["Irmãs Missionárias da Imaculada Conceição da Mãe de Deus","Missionárias da Caridade","Carmelitas Descalças","Clarissas"],"correta":0,"explicacao":"Entrou em 1933, em São Cristóvão, no estado de Sergipe."},
      {"tipo":"ordenar","enunciado":"Ordene a vida de Maria Rita:","blocos":["Nasceu em Salvador","Cuidou dos pobres na porta de casa","Entrou para a vida religiosa","Recebeu o nome de Irmã Dulce"],"explicacao":"Ao entrar no convento, recebeu o nome da mãe e se tornou Irmã Dulce."},
      {"tipo":"vf","enunciado":"Irmã Dulce tinha a saúde frágil e problemas nos pulmões.","correta":true,"explicacao":"Mesmo com os pulmões fracos, trabalhou pelos pobres a vida inteira."},
      {"tipo":"multipla","enunciado":"Em que estado do Brasil fica Salvador, a cidade de Irmã Dulce?","opcoes":["Bahia","Pernambuco","Minas Gerais","Ceará"],"correta":0,"explicacao":"Salvador é a capital da Bahia."}]},
    {"slug":"dulce-2","titulo":"O galinheiro que virou hospital","conteudo":[
      {"tipo":"multipla","enunciado":"Onde Irmã Dulce abrigou os doentes antes de ter um hospital?","opcoes":["Em casas vazias e num galinheiro","Num palácio","Num estádio","Num navio"],"correta":0,"explicacao":"Ela ocupava casas abandonadas e, quando precisava sair, procurava outro lugar."},
      {"tipo":"vf","enunciado":"A superiora deixou Irmã Dulce usar o galinheiro do convento para abrigar doentes.","correta":true,"explicacao":"Em 1949, o galinheiro do Convento Santo Antônio virou abrigo para os doentes."},
      {"tipo":"multipla","enunciado":"O galinheiro deu origem a qual hospital?","opcoes":["Hospital Santo Antônio","Hospital das Clínicas","Santa Casa de Lisboa","Hospital São Paulo"],"correta":0,"explicacao":"Hoje o Hospital Santo Antônio atende milhares de pessoas de graça."},
      {"tipo":"vf","enunciado":"Irmã Dulce ajudou a fundar um movimento de operários cristãos na Bahia.","correta":true,"explicacao":"Em 1937, com Frei Hildebrando Kruthaup, fundou o Círculo Operário da Bahia."},
      {"tipo":"multipla","enunciado":"Qual obra Irmã Dulce fundou em 1959 para cuidar dos pobres?","opcoes":["Obras Sociais Irmã Dulce","Pastoral da Criança","Cáritas Brasileira","Casa de Misericórdia"],"correta":0,"explicacao":"As Obras Sociais Irmã Dulce continuam até hoje."},
      {"tipo":"vf","enunciado":"Irmã Dulce só atendia pessoas católicas.","correta":false,"explicacao":"Ela acolhia qualquer pessoa que sofria, sem perguntar de onde vinha."},
      {"tipo":"multipla","enunciado":"Como Irmã Dulce conseguia recursos para os doentes?","opcoes":["Pedindo ajuda a quem podia dar","Vendendo terras da família","Cobrando caro dos pacientes","Com loteria"],"correta":0,"explicacao":"Conta-se que um comerciante cuspiu na mão dela. Ela respondeu: isso foi para mim; agora dê algo para os meus pobres."},
      {"tipo":"ordenar","enunciado":"Ordene os lugares onde Irmã Dulce abrigou os doentes:","blocos":["Casas abandonadas","O galinheiro do convento","O Hospital Santo Antônio"],"explicacao":"Do improviso nasceu uma das maiores obras de caridade do Brasil."},
      {"tipo":"vf","enunciado":"Por muitos anos, Irmã Dulce dormiu sentada numa cadeira.","correta":true,"explicacao":"Por cerca de 30 anos dormiu sentada, oferecendo esse sacrifício a Deus."},
      {"tipo":"multipla","enunciado":"O que melhor descreve o trabalho de Irmã Dulce?","opcoes":["Cuidar de doentes, pobres e crianças abandonadas","Escrever livros de teologia","Governar uma cidade","Viver isolada numa montanha"],"correta":0,"explicacao":"Ela via Jesus em cada pessoa que sofria."}]},
    {"slug":"dulce-3","titulo":"O Anjo Bom do Brasil","conteudo":[
      {"tipo":"multipla","enunciado":"Qual apelido carinhoso Irmã Dulce recebeu?","opcoes":["Anjo Bom da Bahia","Rainha do Sertão","Dama de Ferro","Estrela do Mar"],"correta":0,"explicacao":"O povo a chamava assim pelo bem que ela fazia."},
      {"tipo":"vf","enunciado":"Irmã Dulce foi indicada ao Prêmio Nobel da Paz.","correta":true,"explicacao":"Foi indicada em 1988, pelo seu trabalho com os pobres."},
      {"tipo":"multipla","enunciado":"Qual papa visitou Irmã Dulce quando ela já estava doente, em 1991?","opcoes":["São João Paulo II","Bento XVI","Francisco","Paulo VI"],"correta":0,"explicacao":"Ele a encontrou em Salvador poucos meses antes da morte dela."},
      {"tipo":"vf","enunciado":"Irmã Dulce morreu em Salvador, em 1992.","correta":true,"explicacao":"Morreu no dia 13 de março de 1992, aos 77 anos."},
      {"tipo":"multipla","enunciado":"Quem canonizou Irmã Dulce, em 2019?","opcoes":["Papa Francisco","Papa Bento XVI","São João Paulo II","Papa Pio XII"],"correta":0,"explicacao":"Foi declarada santa em 13 de outubro de 2019, em Roma."},
      {"tipo":"vf","enunciado":"Santa Dulce foi a primeira santa nascida no Brasil.","correta":true,"explicacao":"É a primeira mulher nascida no Brasil a ser declarada santa."},
      {"tipo":"multipla","enunciado":"Qual milagre foi reconhecido para a canonização de Santa Dulce?","opcoes":["Um músico cego voltou a enxergar","Uma criança aprendeu latim num dia","Um prédio mudou de lugar","Uma tempestade parou no mar"],"correta":0,"explicacao":"José Maurício Moreira, cego havia 14 anos, voltou a enxergar depois de rezar a ela."},
      {"tipo":"ordenar","enunciado":"Ordene a frase de Irmã Dulce:","blocos":["O amor supera","todos os obstáculos,","todos os sacrifícios."],"explicacao":"Para ela, o amor era a força que movia tudo."},
      {"tipo":"vf","enunciado":"A festa de Santa Dulce é celebrada no dia de Natal.","correta":false,"explicacao":"A memória dela é celebrada no dia 13 de agosto."},
      {"tipo":"multipla","enunciado":"Onde fica o santuário de Santa Dulce?","opcoes":["Em Salvador, ao lado das obras que ela fundou","Em Roma","Em Lisboa","Em Aparecida"],"correta":0,"explicacao":"O santuário fica junto ao hospital que nasceu do galinheiro."}]}]},
  {"slug":"dom-bosco","santo":"São João Bosco","titulo":"Dom Bosco","descricao":"O pai e mestre dos jovens, que educava com alegria.","medalha":"Alegria","virtude":"Alegria",
   "licoes":[
    {"slug":"bosco-1","titulo":"O menino dos Becchi","conteudo":[
      {"tipo":"multipla","enunciado":"Em que país nasceu Dom Bosco?","opcoes":["Itália","Espanha","França","Portugal"],"correta":0,"explicacao":"Nasceu em 16 de agosto de 1815, nos Becchi, perto de Castelnuovo, no norte da Itália."},
      {"tipo":"vf","enunciado":"O pai de João Bosco morreu quando ele tinha 2 anos.","correta":true,"explicacao":"Ele foi criado pela mãe, Margarida, que hoje é venerável."},
      {"tipo":"multipla","enunciado":"Qual era o nome da mãe de Dom Bosco?","opcoes":["Margarida","Mônica","Teresa","Rita"],"correta":0,"explicacao":"Mamãe Margarida depois foi morar com ele em Turim e ajudou a cuidar dos meninos."},
      {"tipo":"vf","enunciado":"Aos 9 anos, João teve um sonho que marcou toda a sua vida.","correta":true,"explicacao":"Sonhou com meninos brigando que se transformavam em cordeiros, guiados por uma Senhora."},
      {"tipo":"multipla","enunciado":"No sonho dos 9 anos, como Jesus disse que ele deveria conquistar os meninos?","opcoes":["Com mansidão e caridade","Com pancadas","Com dinheiro","Com castigos"],"correta":0,"explicacao":"Não com pancadas, mas com mansidão e caridade, ouviu ele no sonho."},
      {"tipo":"vf","enunciado":"Quando menino, João aprendeu truques de mágica e equilibrismo para atrair outras crianças.","correta":true,"explicacao":"Depois do espetáculo, ele repetia o sermão do padre e rezava com elas."},
      {"tipo":"multipla","enunciado":"Por que João teve dificuldade para estudar quando era jovem?","opcoes":["Era pobre e precisava trabalhar","Não gostava de ler","Era proibido pela lei","Morava numa ilha"],"correta":0,"explicacao":"Trabalhou no campo, como alfaiate, ferreiro e em um café para pagar os estudos."},
      {"tipo":"ordenar","enunciado":"Ordene a juventude de João Bosco:","blocos":["Nasceu nos Becchi","Teve o sonho dos 9 anos","Trabalhou para pagar os estudos","Foi ordenado padre em Turim"],"explicacao":"Foi ordenado padre em 1841."},
      {"tipo":"vf","enunciado":"Dom Bosco foi ordenado padre em Roma.","correta":false,"explicacao":"Foi ordenado em Turim, em 5 de junho de 1841."},
      {"tipo":"multipla","enunciado":"Quem apareceu a João no sonho dos 9 anos para guiá-lo?","opcoes":["Nossa Senhora","Um rei","Um soldado","Um professor"],"correta":0,"explicacao":"Ela lhe disse: torna-te humilde, forte e robusto."}]},
    {"slug":"bosco-2","titulo":"O Oratório de Turim","conteudo":[
      {"tipo":"multipla","enunciado":"Em que cidade Dom Bosco fez seu grande trabalho com os jovens?","opcoes":["Turim","Milão","Veneza","Nápoles"],"correta":0,"explicacao":"Turim estava cheia de jovens pobres que vinham trabalhar nas fábricas e construções."},
      {"tipo":"vf","enunciado":"O Oratório começou com um menino chamado Bartolomeu Garelli.","correta":true,"explicacao":"Em 8 de dezembro de 1841, Dom Bosco começou a ensinar o catecismo a ele, numa sacristia de Turim."},
      {"tipo":"multipla","enunciado":"O que era o Oratório de Dom Bosco?","opcoes":["Um lugar de oração, estudo e brincadeira para jovens","Um mosteiro fechado","Uma fábrica","Um quartel"],"correta":0,"explicacao":"Ali os jovens encontravam casa, escola, oficina e igreja."},
      {"tipo":"vf","enunciado":"Dom Bosco visitava jovens presos nas cadeias de Turim.","correta":true,"explicacao":"Ver tantos jovens presos o fez decidir ajudá-los antes que caíssem no crime."},
      {"tipo":"multipla","enunciado":"Como se chama o método de educar de Dom Bosco?","opcoes":["Sistema preventivo","Sistema repressivo","Método do castigo","Escola do silêncio"],"correta":0,"explicacao":"Ele se apoia em três pilares: razão, religião e bondade."},
      {"tipo":"ordenar","enunciado":"Ordene os três pilares do sistema preventivo:","blocos":["Razão,","religião","e bondade"],"explicacao":"Dom Bosco dizia que a educação é coisa do coração."},
      {"tipo":"vf","enunciado":"Dom Bosco educava os meninos principalmente com castigos.","correta":false,"explicacao":"Ele preferia prevenir com carinho e presença, e não punir."},
      {"tipo":"multipla","enunciado":"Que congregação Dom Bosco fundou para continuar sua obra?","opcoes":["Salesianos","Franciscanos","Jesuítas","Dominicanos"],"correta":0,"explicacao":"O nome vem de São Francisco de Sales, o santo da doçura."},
      {"tipo":"vf","enunciado":"Dom Bosco fundou, com Santa Maria Mazzarello, as Filhas de Maria Auxiliadora.","correta":true,"explicacao":"As Irmãs Salesianas, fundadas em 1872, cuidam especialmente das meninas."},
      {"tipo":"multipla","enunciado":"Qual aluno de Dom Bosco também se tornou santo?","opcoes":["São Domingos Sávio","São Luís Gonzaga","São Tarcísio","São Francisco Marto"],"correta":0,"explicacao":"Domingos Sávio morreu aos 14 anos, e Dom Bosco escreveu a vida dele."}]},
    {"slug":"bosco-3","titulo":"Pai e mestre da juventude","conteudo":[
      {"tipo":"multipla","enunciado":"A qual título de Nossa Senhora Dom Bosco tinha grande devoção?","opcoes":["Maria Auxiliadora","Nossa Senhora de Fátima","Nossa Senhora de Lourdes","Nossa Senhora de Guadalupe"],"correta":0,"explicacao":"Sobre a sua obra, ele dizia: foi ela quem fez tudo."},
      {"tipo":"vf","enunciado":"Dom Bosco construiu a Basílica de Maria Auxiliadora, em Turim.","correta":true,"explicacao":"A basílica foi consagrada em 1868."},
      {"tipo":"multipla","enunciado":"De qual cidade brasileira Dom Bosco é padroeiro, por causa de um sonho?","opcoes":["Brasília","Salvador","Manaus","Curitiba"],"correta":0,"explicacao":"Em 1883 ele sonhou com uma terra rica entre os paralelos 15 e 20, onde depois nasceu Brasília."},
      {"tipo":"vf","enunciado":"Conta-se que um cão cinzento misterioso, o Grigio, protegia Dom Bosco de ataques.","correta":true,"explicacao":"Ele aparecia nas horas de perigo e depois sumia."},
      {"tipo":"multipla","enunciado":"Em que ano Dom Bosco morreu?","opcoes":["1888","1815","1934","1900"],"correta":0,"explicacao":"Morreu em Turim, em 31 de janeiro de 1888."},
      {"tipo":"vf","enunciado":"A festa de Dom Bosco é em 16 de agosto.","correta":false,"explicacao":"Ele nasceu em 16 de agosto, mas a festa é no dia 31 de janeiro, dia da sua morte."},
      {"tipo":"multipla","enunciado":"Qual papa canonizou Dom Bosco?","opcoes":["Pio XI","Pio IX","Leão XIII","João XXIII"],"correta":0,"explicacao":"Foi canonizado no domingo de Páscoa de 1934."},
      {"tipo":"ordenar","enunciado":"Ordene a frase de Dom Bosco:","blocos":["Basta que sejais jovens","para que eu","vos ame muito."],"explicacao":"Ele amava os jovens como um pai."},
      {"tipo":"vf","enunciado":"São João Paulo II proclamou Dom Bosco Pai e Mestre da Juventude.","correta":true,"explicacao":"Foi em 1988, no centenário da morte dele."},
      {"tipo":"multipla","enunciado":"O que resume o espírito de Dom Bosco?","opcoes":["Alegria, estudo e oração","Tristeza e medo","Riqueza e fama","Silêncio e solidão"],"correta":0,"explicacao":"Para ele, a santidade combina com alegria."}]}]},
  {"slug":"madre-teresa","santo":"Santa Teresa de Calcutá","titulo":"Madre Teresa de Calcutá","descricao":"A mãe dos mais pobres entre os pobres.","medalha":"Compaixão","virtude":"Compaixão",
   "licoes":[
    {"slug":"calcuta-1","titulo":"Agnes de Skopje","conteudo":[
      {"tipo":"multipla","enunciado":"Qual era o nome de batismo de Madre Teresa?","opcoes":["Agnes Gonxha Bojaxhiu","Maria Goretti","Teresa Sánchez","Ana Maria Taigi"],"correta":0,"explicacao":"Ela nasceu em 26 de agosto de 1910, numa família albanesa."},
      {"tipo":"multipla","enunciado":"Em que cidade ela nasceu?","opcoes":["Skopje","Calcutá","Roma","Dublin"],"correta":0,"explicacao":"Skopje hoje é a capital da Macedônia do Norte."},
      {"tipo":"vf","enunciado":"O pai de Agnes morreu quando ela tinha 8 anos.","correta":true,"explicacao":"A mãe criou os filhos com fé e muitas vezes recebia pobres à mesa."},
      {"tipo":"vf","enunciado":"Agnes entrou para a vida religiosa já idosa.","correta":false,"explicacao":"Entrou aos 18 anos, em 1928."},
      {"tipo":"multipla","enunciado":"Em qual congregação Agnes entrou primeiro?","opcoes":["Irmãs de Loreto","Missionárias da Caridade","Carmelitas","Salesianas"],"correta":0,"explicacao":"Foi para a Irlanda aprender inglês com as Irmãs de Loreto e depois seguiu para a Índia."},
      {"tipo":"multipla","enunciado":"Por que ela escolheu o nome Teresa?","opcoes":["Por causa de Santa Teresinha do Menino Jesus","Por causa de uma rainha","Por causa de uma tia","Porque era moda"],"correta":0,"explicacao":"Ela escolheu o nome da padroeira das missões."},
      {"tipo":"vf","enunciado":"Por quase 20 anos, ela foi professora numa escola de meninas em Calcutá.","correta":true,"explicacao":"Ensinou na escola Santa Maria e chegou a ser diretora."},
      {"tipo":"ordenar","enunciado":"Ordene a juventude de Agnes:","blocos":["Nasceu em Skopje","Entrou nas Irmãs de Loreto","Viajou para a Índia","Ensinou em Calcutá"],"explicacao":"Ela chegou à Índia em 1929."},
      {"tipo":"vf","enunciado":"Ela considerava o dia do batismo como seu verdadeiro aniversário.","correta":true,"explicacao":"Foi batizada em 27 de agosto de 1910, um dia depois de nascer."},
      {"tipo":"multipla","enunciado":"Em que país Madre Teresa viveu e trabalhou a maior parte da vida?","opcoes":["Índia","Brasil","Estados Unidos","Itália"],"correta":0,"explicacao":"Ela até se tornou cidadã indiana."}]},
    {"slug":"calcuta-2","titulo":"O chamado dentro do chamado","conteudo":[
      {"tipo":"multipla","enunciado":"Em 10 de setembro de 1946, onde Madre Teresa sentiu o chamado para servir os mais pobres?","opcoes":["Num trem para Darjeeling","Numa praia","Num hospital de Roma","Num barco no rio Ganges"],"correta":0,"explicacao":"Ela chamou essa experiência de chamado dentro do chamado."},
      {"tipo":"vf","enunciado":"Ao deixar as Irmãs de Loreto, ela passou a usar um sári branco com listras azuis.","correta":true,"explicacao":"Era a roupa simples das mulheres pobres da Índia."},
      {"tipo":"multipla","enunciado":"Qual congregação Madre Teresa fundou em 1950?","opcoes":["Missionárias da Caridade","Irmãs de Loreto","Filhas de Maria Auxiliadora","Clarissas"],"correta":0,"explicacao":"Foi aprovada em 7 de outubro de 1950, em Calcutá."},
      {"tipo":"vf","enunciado":"As Missionárias da Caridade fazem um quarto voto, além de pobreza, castidade e obediência.","correta":true,"explicacao":"Prometem servir de todo o coração e de graça os mais pobres entre os pobres."},
      {"tipo":"multipla","enunciado":"O que era Nirmal Hriday, aberta em 1952?","opcoes":["Uma casa para moribundos","Uma escola de música","Um mercado","Uma universidade"],"correta":0,"explicacao":"Ali, quem estava morrendo na rua era acolhido para morrer com dignidade e amor."},
      {"tipo":"vf","enunciado":"Madre Teresa só cuidava de pessoas cristãs.","correta":false,"explicacao":"Ela servia hindus, muçulmanos e todos os que sofriam."},
      {"tipo":"multipla","enunciado":"Quais palavras de Jesus na cruz estão escritas nas capelas das Missionárias da Caridade?","opcoes":["Tenho sede","Está consumado","Pai, perdoai-lhes","Mulher, eis aí teu filho"],"correta":0,"explicacao":"Para ela, a sede de Jesus era sede de amor e de almas."},
      {"tipo":"ordenar","enunciado":"Ordene a frase de Madre Teresa:","blocos":["O fruto do silêncio é a oração,","o fruto da oração é a fé,","o fruto da fé é o amor,","o fruto do amor é o serviço,","o fruto do serviço é a paz."],"explicacao":"Tudo começa no silêncio diante de Deus."},
      {"tipo":"vf","enunciado":"Madre Teresa estudou enfermagem antes de começar a trabalhar nas ruas.","correta":true,"explicacao":"Fez um curso com irmãs missionárias médicas em Patna."},
      {"tipo":"multipla","enunciado":"Quem Madre Teresa chamava de os mais pobres entre os pobres?","opcoes":["Os doentes, abandonados e esquecidos","Os comerciantes","Os soldados","Os artistas"],"correta":0,"explicacao":"Ela dizia que a pior pobreza é não ser amado."}]},
    {"slug":"calcuta-3","titulo":"Pequenas coisas com grande amor","conteudo":[
      {"tipo":"multipla","enunciado":"Que prêmio Madre Teresa recebeu em 1979?","opcoes":["Nobel da Paz","Oscar","Nobel de Literatura","Copa do Mundo"],"correta":0,"explicacao":"Ela recebeu o prêmio em nome dos pobres."},
      {"tipo":"vf","enunciado":"Ao receber o Nobel, ela pediu que o banquete fosse cancelado.","correta":true,"explicacao":"O dinheiro do jantar foi para os pobres de Calcutá."},
      {"tipo":"multipla","enunciado":"Qual destas frases é de Madre Teresa?","opcoes":["Não podemos fazer grandes coisas, só pequenas coisas com grande amor","Penso, logo existo","O homem é a medida de todas as coisas","Conhece-te a ti mesmo"],"correta":0,"explicacao":"Para ela, o valor está no amor que colocamos no que fazemos."},
      {"tipo":"vf","enunciado":"Por muitos anos, Madre Teresa sentiu uma grande escuridão interior, mas continuou a rezar e servir.","correta":true,"explicacao":"Isso foi conhecido pelas cartas dela, publicadas depois de sua morte."},
      {"tipo":"multipla","enunciado":"Em que ano Madre Teresa morreu?","opcoes":["1997","1979","2003","1950"],"correta":0,"explicacao":"Morreu em Calcutá, em 5 de setembro de 1997."},
      {"tipo":"vf","enunciado":"Madre Teresa foi canonizada por São João Paulo II.","correta":false,"explicacao":"João Paulo II a beatificou em 2003; o Papa Francisco a canonizou em 2016."},
      {"tipo":"multipla","enunciado":"Em que dia se celebra a festa de Santa Teresa de Calcutá?","opcoes":["5 de setembro","1º de outubro","15 de outubro","26 de agosto"],"correta":0,"explicacao":"É o dia da morte dela. As outras datas são de Santa Teresinha, de Santa Teresa de Ávila e do nascimento de Madre Teresa."},
      {"tipo":"ordenar","enunciado":"Ordene a vida de Madre Teresa:","blocos":["Professora em Calcutá","Chamado no trem","Fundou as Missionárias da Caridade","Recebeu o Nobel da Paz"],"explicacao":"Uma vida inteira entregue aos mais pobres."},
      {"tipo":"vf","enunciado":"Hoje as Missionárias da Caridade estão em muitos países.","correta":true,"explicacao":"Elas cuidam de doentes, pobres e abandonados em mais de cem países."},
      {"tipo":"multipla","enunciado":"Quem Madre Teresa via em cada pobre?","opcoes":["Jesus","Um problema","Um estranho","Um número"],"correta":0,"explicacao":"Ela dizia que servia a Jesus disfarçado de pobre."}]}]},
  {"slug":"sao-maximiliano","santo":"São Maximiliano Kolbe","titulo":"São Maximiliano Kolbe","descricao":"O mártir da caridade, que deu a vida por um pai de família.","medalha":"Doação","virtude":"Doação",
   "licoes":[
    {"slug":"kolbe-1","titulo":"As duas coroas","conteudo":[
      {"tipo":"multipla","enunciado":"Em que país nasceu São Maximiliano Kolbe?","opcoes":["Polônia","Alemanha","Itália","Hungria"],"correta":0,"explicacao":"Nasceu em 8 de janeiro de 1894, em Zduńska Wola."},
      {"tipo":"vf","enunciado":"O nome de batismo de Maximiliano era Raimundo.","correta":true,"explicacao":"Ele se chamava Rajmund Kolbe e recebeu o nome Maximiliano ao entrar nos franciscanos."},
      {"tipo":"multipla","enunciado":"Quando menino, que duas coroas Nossa Senhora lhe ofereceu numa visão?","opcoes":["Uma branca e uma vermelha","Uma de ouro e uma de prata","Uma azul e uma verde","Uma de flores e uma de espinhos"],"correta":0,"explicacao":"A branca era a pureza; a vermelha, o martírio."},
      {"tipo":"vf","enunciado":"Na visão, ele escolheu só a coroa branca.","correta":false,"explicacao":"Ele aceitou as duas: a da pureza e a do martírio."},
      {"tipo":"multipla","enunciado":"Em que ordem religiosa Raimundo entrou?","opcoes":["Franciscanos Conventuais","Jesuítas","Dominicanos","Beneditinos"],"correta":0,"explicacao":"Entrou em 1910 e recebeu o nome de Maximiliano."},
      {"tipo":"vf","enunciado":"Maximiliano estudou em Roma e fez doutorado em filosofia e em teologia.","correta":true,"explicacao":"Depois voltou à Polônia para servir a Igreja."},
      {"tipo":"multipla","enunciado":"Que doença enfraqueceu os pulmões de Maximiliano?","opcoes":["Tuberculose","Malária","Varíola","Gripe espanhola"],"correta":0,"explicacao":"Mesmo doente, trabalhou sem parar pela Imaculada."},
      {"tipo":"ordenar","enunciado":"Ordene a juventude de Maximiliano:","blocos":["Nasceu na Polônia","Teve a visão das duas coroas","Entrou nos franciscanos","Foi ordenado padre em Roma"],"explicacao":"Foi ordenado padre em 1918."},
      {"tipo":"vf","enunciado":"A visão das duas coroas aconteceu depois que a mãe perguntou o que seria dele.","correta":true,"explicacao":"Ele foi rezar a Nossa Senhora com essa pergunta, e ela apareceu com as coroas."},
      {"tipo":"multipla","enunciado":"O que a coroa vermelha significava?","opcoes":["Martírio","Riqueza","Realeza","Fama"],"correta":0,"explicacao":"Anos depois, ele daria a vida por outro homem."}]},
    {"slug":"kolbe-2","titulo":"Cavaleiro da Imaculada","conteudo":[
      {"tipo":"multipla","enunciado":"Que movimento Maximiliano fundou em 1917, em Roma?","opcoes":["Milícia da Imaculada","Ação Católica","Legião de Maria","Renovação Carismática"],"correta":0,"explicacao":"Ele queria levar o mundo inteiro a Jesus por meio de Maria."},
      {"tipo":"vf","enunciado":"Maximiliano foi ordenado padre em Roma, em 1918.","correta":true,"explicacao":"Depois voltou à Polônia com muitos planos para a Imaculada."},
      {"tipo":"multipla","enunciado":"Como se chamava a cidade-convento fundada por ele perto de Varsóvia?","opcoes":["Niepokalanów","Częstochowa","Cracóvia","Wadowice"],"correta":0,"explicacao":"O nome quer dizer Cidade da Imaculada."},
      {"tipo":"vf","enunciado":"Niepokalanów chegou a ser um dos maiores conventos do mundo.","correta":true,"explicacao":"Centenas de frades viviam ali, rezando e trabalhando na imprensa."},
      {"tipo":"multipla","enunciado":"Como se chamava a revista que ele publicava?","opcoes":["O Cavaleiro da Imaculada","O Mensageiro","A Voz da Polônia","O Peregrino"],"correta":0,"explicacao":"Chegou a ter centenas de milhares de exemplares por mês."},
      {"tipo":"vf","enunciado":"Maximiliano também usava o rádio para evangelizar.","correta":true,"explicacao":"Em 1938 começou a funcionar a rádio de Niepokalanów."},
      {"tipo":"multipla","enunciado":"Para qual país Maximiliano foi como missionário em 1930?","opcoes":["Japão","China","Brasil","Índia"],"correta":0,"explicacao":"Fundou um convento em Nagasaki."},
      {"tipo":"vf","enunciado":"O convento que ele fundou em Nagasaki não foi destruído pela bomba atômica de 1945.","correta":true,"explicacao":"Ficava atrás de uma montanha, que o protegeu da explosão."},
      {"tipo":"ordenar","enunciado":"Ordene as obras de Maximiliano:","blocos":["Fundou a Milícia da Imaculada","Fundou Niepokalanów","Foi missionário no Japão"],"explicacao":"Primeiro em Roma, depois na Polônia e no Japão."},
      {"tipo":"multipla","enunciado":"Que meios Maximiliano usou para espalhar a fé?","opcoes":["Revistas, jornais e rádio","Só cartas escritas à mão","Pinturas em cavernas","Telegramas secretos"],"correta":0,"explicacao":"Ele usava o que havia de mais moderno no seu tempo."}]},
    {"slug":"kolbe-3","titulo":"Mártir da caridade","conteudo":[
      {"tipo":"multipla","enunciado":"Em que campo de concentração Maximiliano foi preso em 1941?","opcoes":["Auschwitz","Dachau","Treblinka","Buchenwald"],"correta":0,"explicacao":"Lá recebeu o número 16670."},
      {"tipo":"vf","enunciado":"Maximiliano ofereceu-se para morrer no lugar de um pai de família.","correta":true,"explicacao":"O homem tinha sido escolhido para morrer de fome depois de uma fuga no campo."},
      {"tipo":"multipla","enunciado":"Como se chamava o homem salvo por Maximiliano?","opcoes":["Franciszek Gajowniczek","Karol Wojtyła","Jan Kowalski","Lech Wałęsa"],"correta":0,"explicacao":"Ele sobreviveu à guerra e esteve na canonização de São Maximiliano."},
      {"tipo":"vf","enunciado":"Na cela da fome, Maximiliano rezava e cantava com os outros presos.","correta":true,"explicacao":"Os guardas se espantavam com a paz que havia ali."},
      {"tipo":"multipla","enunciado":"Como Maximiliano se apresentou ao oficial?","opcoes":["Sou um padre católico","Sou um soldado","Sou um médico","Sou um professor"],"correta":0,"explicacao":"Pediu para tomar o lugar do outro, que tinha mulher e filhos."},
      {"tipo":"vf","enunciado":"Maximiliano morreu de fome depois de três dias.","correta":false,"explicacao":"Depois de duas semanas ainda estava vivo e foi morto com uma injeção, em 14 de agosto de 1941."},
      {"tipo":"multipla","enunciado":"Qual papa canonizou São Maximiliano, em 1982?","opcoes":["São João Paulo II","Paulo VI","Bento XVI","Pio XII"],"correta":0,"explicacao":"Foi canonizado como mártir da caridade. Paulo VI o tinha beatificado em 1971."},
      {"tipo":"ordenar","enunciado":"Ordene os últimos dias de Maximiliano:","blocos":["Foi preso em Auschwitz","Ofereceu a vida por um pai de família","Rezou com os presos na cela da fome","Morreu na véspera da Assunção"],"explicacao":"Morreu em 14 de agosto, véspera da festa da Assunção de Nossa Senhora."},
      {"tipo":"vf","enunciado":"A festa de São Maximiliano é em 14 de agosto.","correta":true,"explicacao":"É o dia em que ele morreu."},
      {"tipo":"multipla","enunciado":"São João Paulo II chamou São Maximiliano de padroeiro de quê?","opcoes":["Do nosso século difícil","Dos navegantes","Dos cozinheiros","Dos atletas"],"correta":0,"explicacao":"Ele mostrou que o amor vence até onde reina o ódio."}]}]},
  {"slug":"santa-faustina","santo":"Santa Faustina Kowalska","titulo":"Santa Faustina","descricao":"A apóstola da Divina Misericórdia: Jesus, eu confio em Vós.","medalha":"Misericórdia","virtude":"Misericórdia",
   "licoes":[
    {"slug":"faustina-1","titulo":"Helena, a menina do campo","conteudo":[
      {"tipo":"multipla","enunciado":"Qual era o nome de batismo de Santa Faustina?","opcoes":["Helena Kowalska","Maria Goretti","Ana Kolbe","Teresa Wojtyła"],"correta":0,"explicacao":"Nasceu em 25 de agosto de 1905, em Głogowiec, na Polônia."},
      {"tipo":"vf","enunciado":"Helena era a terceira de dez filhos de uma família pobre do campo.","correta":true,"explicacao":"Os pais eram camponeses simples e muito religiosos."},
      {"tipo":"multipla","enunciado":"Com quantos anos Helena sentiu pela primeira vez o chamado à vida religiosa?","opcoes":["7 anos","15 anos","25 anos","30 anos"],"correta":0,"explicacao":"Ela conta no diário que sentiu o chamado aos 7 anos, diante do Santíssimo."},
      {"tipo":"vf","enunciado":"Antes de entrar no convento, Helena trabalhou como empregada doméstica.","correta":true,"explicacao":"Trabalhou em casas de família para ajudar os pais."},
      {"tipo":"multipla","enunciado":"Onde Helena viu Jesus sofrendo, o que a fez decidir entrar no convento?","opcoes":["Num baile","Numa feira","Num hospital","Numa escola"],"correta":0,"explicacao":"Jesus lhe perguntou até quando ela iria adiar o chamado."},
      {"tipo":"vf","enunciado":"Os pais de Helena apoiaram desde o início que ela fosse freira.","correta":false,"explicacao":"No começo eles não deixaram, e ela precisou esperar e insistir."},
      {"tipo":"multipla","enunciado":"Em que congregação ela entrou, em 1925?","opcoes":["Irmãs de Nossa Senhora da Misericórdia","Missionárias da Caridade","Carmelitas Descalças","Irmãs de Loreto"],"correta":0,"explicacao":"Entrou em Varsóvia, em 1º de agosto de 1925."},
      {"tipo":"ordenar","enunciado":"Ordene a juventude de Helena:","blocos":["Sentiu o chamado aos 7 anos","Trabalhou como empregada","Viu Jesus sofrendo num baile","Entrou no convento em Varsóvia"],"explicacao":"Depois de muita espera, ela finalmente respondeu ao chamado."},
      {"tipo":"vf","enunciado":"No convento, Faustina trabalhou como cozinheira, jardineira e porteira.","correta":true,"explicacao":"Fazia tarefas simples com muito amor."},
      {"tipo":"multipla","enunciado":"Que nome ela recebeu no convento?","opcoes":["Irmã Maria Faustina","Irmã Teresa","Irmã Clara","Irmã Dulce"],"correta":0,"explicacao":"Seu nome completo era Maria Faustina do Santíssimo Sacramento."}]},
    {"slug":"faustina-2","titulo":"Jesus, eu confio em Vós","conteudo":[
      {"tipo":"multipla","enunciado":"Em que cidade Jesus apareceu a Faustina pedindo que pintasse sua imagem, em 1931?","opcoes":["Płock","Roma","Fátima","Lourdes"],"correta":0,"explicacao":"Foi em 22 de fevereiro de 1931."},
      {"tipo":"vf","enunciado":"Na imagem da Divina Misericórdia, saem dois raios do coração de Jesus.","correta":true,"explicacao":"Um raio é pálido e o outro é vermelho."},
      {"tipo":"multipla","enunciado":"O que significam os raios da imagem, segundo Jesus?","opcoes":["A Água e o Sangue que jorraram do seu Coração","O sol e a lua","A Igreja e o mundo","O Céu e a Terra"],"correta":0,"explicacao":"O pálido é a Água que purifica; o vermelho, o Sangue que é vida das almas."},
      {"tipo":"ordenar","enunciado":"Ordene a frase escrita na imagem:","blocos":["Jesus,","eu confio","em Vós"],"explicacao":"Jesus pediu que essas palavras estivessem na imagem."},
      {"tipo":"vf","enunciado":"O primeiro quadro da Divina Misericórdia foi pintado em Vilnius.","correta":true,"explicacao":"Foi pintado em 1934 por Eugeniusz Kazimirowski."},
      {"tipo":"multipla","enunciado":"Quem foi o confessor que ajudou Faustina a cumprir os pedidos de Jesus?","opcoes":["Beato Miguel Sopoćko","São Padre Pio","São João Bosco","São Maximiliano Kolbe"],"correta":0,"explicacao":"Ele pediu que ela escrevesse tudo num diário."},
      {"tipo":"vf","enunciado":"Faustina nunca escreveu nada sobre as suas experiências.","correta":false,"explicacao":"Ela escreveu um diário com tudo o que Jesus lhe disse."},
      {"tipo":"multipla","enunciado":"Como se chama o diário de Santa Faustina?","opcoes":["A Misericórdia Divina na minha alma","História de uma alma","Castelo interior","Confissões"],"correta":0,"explicacao":"Os outros livros são de Santa Teresinha, Santa Teresa de Ávila e Santo Agostinho."},
      {"tipo":"vf","enunciado":"Jesus pediu que a imagem fosse venerada no mundo inteiro.","correta":true,"explicacao":"Hoje ela está em igrejas e casas de todos os cantos do mundo."},
      {"tipo":"multipla","enunciado":"Que oração Jesus ensinou a Faustina em 1935?","opcoes":["Terço da Divina Misericórdia","Ângelus","Salve-Rainha","Pai-Nosso"],"correta":0,"explicacao":"Foi em Vilnius, e ela a anotou no diário."}]},
    {"slug":"faustina-3","titulo":"A Hora da Misericórdia","conteudo":[
      {"tipo":"multipla","enunciado":"A que horas é a Hora da Misericórdia?","opcoes":["15h","6h","12h","18h"],"correta":0,"explicacao":"É a hora em que Jesus morreu na cruz."},
      {"tipo":"vf","enunciado":"Jesus pediu a Faustina que às três da tarde se meditasse a sua Paixão.","correta":true,"explicacao":"Nessa hora, Ele prometeu não recusar nada a quem pedir pela sua Paixão."},
      {"tipo":"multipla","enunciado":"Que festa Jesus pediu a Faustina?","opcoes":["Festa da Divina Misericórdia","Festa das Flores","Festa da Colheita","Festa de Corpus Christi"],"correta":0,"explicacao":"São João Paulo II a instituiu para toda a Igreja."},
      {"tipo":"vf","enunciado":"A Festa da Divina Misericórdia é celebrada no segundo domingo da Páscoa.","correta":true,"explicacao":"É o domingo logo depois do Domingo de Páscoa."},
      {"tipo":"ordenar","enunciado":"Ordene a oração do Terço da Misericórdia:","blocos":["Pela sua dolorosa Paixão,","tende misericórdia de nós","e do mundo inteiro."],"explicacao":"É rezada nas contas pequenas do terço."},
      {"tipo":"multipla","enunciado":"Em que ano Santa Faustina morreu?","opcoes":["1938","1905","1931","2000"],"correta":0,"explicacao":"Morreu em 5 de outubro de 1938, em Cracóvia, aos 33 anos."},
      {"tipo":"vf","enunciado":"Faustina morreu idosa.","correta":false,"explicacao":"Morreu aos 33 anos, de tuberculose."},
      {"tipo":"multipla","enunciado":"Quem canonizou Santa Faustina?","opcoes":["São João Paulo II","Bento XVI","Pio XII","Francisco"],"correta":0,"explicacao":"Foi canonizada em 30 de abril de 2000, a primeira santa do novo milênio."},
      {"tipo":"vf","enunciado":"A festa de Santa Faustina é em 5 de outubro.","correta":true,"explicacao":"É o dia em que ela morreu."},
      {"tipo":"multipla","enunciado":"Por que Faustina é chamada de apóstola da Divina Misericórdia?","opcoes":["Porque espalhou a mensagem da misericórdia de Jesus","Porque foi papa","Porque fundou um país","Porque escreveu a Bíblia"],"correta":0,"explicacao":"A mensagem dela chegou ao mundo inteiro."}]}]},
  {"slug":"sao-sebastiao","santo":"São Sebastião","titulo":"São Sebastião","descricao":"O soldado de Cristo que não teve medo das flechas.","medalha":"Fortaleza","virtude":"Fortaleza",
   "licoes":[
    {"slug":"sebastiao-1","titulo":"Soldado de Roma","conteudo":[
      {"tipo":"multipla","enunciado":"Qual era a profissão de São Sebastião?","opcoes":["Soldado do exército romano","Pescador","Comerciante","Padre"],"correta":0,"explicacao":"Segundo a tradição, era oficial da guarda do imperador."},
      {"tipo":"vf","enunciado":"Sebastião viveu no tempo em que os cristãos eram perseguidos pelo Império Romano.","correta":true,"explicacao":"Ele viveu no século III, no tempo do imperador Diocleciano."},
      {"tipo":"multipla","enunciado":"Qual imperador perseguia os cristãos no tempo de São Sebastião?","opcoes":["Diocleciano","Constantino","Augusto","Carlos Magno"],"correta":0,"explicacao":"Anos depois, Constantino deu liberdade aos cristãos."},
      {"tipo":"vf","enunciado":"Sebastião usava sua posição no exército para animar os cristãos presos.","correta":true,"explicacao":"Visitava os presos e os encorajava a não negar a fé."},
      {"tipo":"multipla","enunciado":"Segundo a tradição, onde Sebastião nasceu?","opcoes":["Em Narbona, na Gália","Em Jerusalém","Em Atenas","Em Lisboa"],"correta":0,"explicacao":"Narbona fica no sul da atual França. Ele foi criado em Milão."},
      {"tipo":"vf","enunciado":"Sebastião abandonou o exército assim que se tornou cristão.","correta":false,"explicacao":"Ele continuou soldado e aproveitava o cargo para ajudar os cristãos."},
      {"tipo":"multipla","enunciado":"Segundo a tradição, que milagre Sebastião fez com Zoé, mulher de um oficial?","opcoes":["Ela voltou a falar","Ela aprendeu a voar","Ela ficou rica","Ela virou rainha"],"correta":0,"explicacao":"Zoé não falava havia anos e voltou a falar quando Sebastião fez o sinal da cruz sobre ela."},
      {"tipo":"ordenar","enunciado":"Ordene a história de Sebastião:","blocos":["Nasceu na Gália","Tornou-se soldado em Roma","Animou os cristãos presos","Foi denunciado ao imperador"],"explicacao":"Quando descobriram que ele era cristão, foi levado ao imperador."},
      {"tipo":"vf","enunciado":"Muitas pessoas se converteram por causa do testemunho de Sebastião.","correta":true,"explicacao":"A coragem dele levou outros a crer em Jesus."},
      {"tipo":"multipla","enunciado":"Em que cidade Sebastião serviu como soldado?","opcoes":["Roma","Atenas","Cartago","Alexandria"],"correta":0,"explicacao":"Roma era a capital do império."}]},
    {"slug":"sebastiao-2","titulo":"As flechas","conteudo":[
      {"tipo":"multipla","enunciado":"O que o imperador mandou fazer quando descobriu que Sebastião era cristão?","opcoes":["Amarrá-lo e atirar flechas nele","Exilá-lo numa ilha","Torná-lo general","Mandá-lo para casa"],"correta":0,"explicacao":"Os arqueiros o deixaram cheio de flechas, pensando que estava morto."},
      {"tipo":"vf","enunciado":"Segundo a tradição, Sebastião sobreviveu às flechas.","correta":true,"explicacao":"Os soldados o deixaram por morto, mas ele ainda estava vivo."},
      {"tipo":"multipla","enunciado":"Quem cuidou de Sebastião depois das flechas?","opcoes":["Santa Irene","Santa Helena","Santa Mônica","Santa Clara"],"correta":0,"explicacao":"Irene, uma viúva cristã, foi buscar o corpo para sepultar e o encontrou vivo."},
      {"tipo":"vf","enunciado":"Depois de curado, Sebastião fugiu de Roma para se esconder.","correta":false,"explicacao":"Ele voltou e foi falar com o imperador, defendendo os cristãos."},
      {"tipo":"multipla","enunciado":"Como Sebastião morreu, afinal?","opcoes":["Espancado com bastões","Afogado no mar","De velhice","Num incêndio"],"correta":0,"explicacao":"O imperador mandou matá-lo a pauladas."},
      {"tipo":"vf","enunciado":"São Sebastião é chamado de duas vezes mártir.","correta":true,"explicacao":"Primeiro sobreviveu às flechas; depois deu a vida pela fé."},
      {"tipo":"multipla","enunciado":"Como São Sebastião costuma aparecer nas imagens?","opcoes":["Jovem, amarrado a uma árvore e ferido por flechas","Idoso, com um livro","Montado num cavalo branco","Com uma chave na mão"],"correta":0,"explicacao":"As outras descrições lembram outros santos, como São Jorge e São Pedro."},
      {"tipo":"ordenar","enunciado":"Ordene o martírio de Sebastião:","blocos":["Foi atingido por flechas","Foi cuidado por Irene","Voltou a falar com o imperador","Deu a vida pela fé"],"explicacao":"Nem as flechas apagaram a coragem dele."},
      {"tipo":"vf","enunciado":"São Sebastião foi sepultado nas catacumbas da Via Ápia, em Roma.","correta":true,"explicacao":"Ali hoje está a Basílica de São Sebastião."},
      {"tipo":"multipla","enunciado":"O que as flechas lembram na imagem de São Sebastião?","opcoes":["O sofrimento que ele aceitou por Cristo","Um esporte","Uma caçada","Uma guerra que ele venceu"],"correta":0,"explicacao":"Ele preferiu sofrer a negar a sua fé."}]},
    {"slug":"sebastiao-3","titulo":"Padroeiro do Rio de Janeiro","conteudo":[
      {"tipo":"multipla","enunciado":"Em que dia se celebra São Sebastião?","opcoes":["20 de janeiro","13 de junho","24 de junho","29 de junho"],"correta":0,"explicacao":"As outras datas são de Santo Antônio, São João e São Pedro."},
      {"tipo":"vf","enunciado":"São Sebastião é o padroeiro da cidade do Rio de Janeiro.","correta":true,"explicacao":"O nome completo da cidade é São Sebastião do Rio de Janeiro."},
      {"tipo":"multipla","enunciado":"Quem fundou a cidade de São Sebastião do Rio de Janeiro, em 1565?","opcoes":["Estácio de Sá","Pedro Álvares Cabral","Tiradentes","Dom Pedro I"],"correta":0,"explicacao":"A cidade foi fundada em 1º de março de 1565."},
      {"tipo":"vf","enunciado":"O nome da cidade também homenageava o rei de Portugal da época, Dom Sebastião.","correta":true,"explicacao":"O santo e o rei tinham o mesmo nome."},
      {"tipo":"multipla","enunciado":"De quem São Sebastião é padroeiro?","opcoes":["Dos soldados e atletas","Dos padeiros","Dos marinheiros","Dos músicos"],"correta":0,"explicacao":"A força e a coragem dele inspiram soldados e atletas."},
      {"tipo":"vf","enunciado":"Os cristãos antigos rezavam a São Sebastião pedindo proteção contra a peste.","correta":true,"explicacao":"Ele é invocado contra epidemias e doenças contagiosas."},
      {"tipo":"multipla","enunciado":"Segundo a tradição, em que batalha São Sebastião teria aparecido para ajudar os portugueses no Rio?","opcoes":["Uruçumirim","Guararapes","Riachuelo","Tuiuti"],"correta":0,"explicacao":"A batalha foi em 20 de janeiro de 1567, justamente o dia do santo."},
      {"tipo":"ordenar","enunciado":"Ordene a história:","blocos":["Sebastião morre mártir em Roma","Estácio de Sá funda o Rio de Janeiro","A cidade celebra o padroeiro em 20 de janeiro"],"explicacao":"Mais de mil anos separam o martírio e a fundação do Rio."},
      {"tipo":"vf","enunciado":"São Sebastião é venerado só no Brasil.","correta":false,"explicacao":"Ele é venerado no mundo inteiro desde os primeiros séculos."},
      {"tipo":"multipla","enunciado":"Qual virtude São Sebastião mais nos ensina?","opcoes":["Fortaleza","Vaidade","Preguiça","Avareza"],"correta":0,"explicacao":"Fortaleza é a coragem de fazer o bem mesmo nas dificuldades."}]}]},
  {"slug":"santa-monica","santo":"Santa Mônica","titulo":"Santa Mônica","descricao":"A mãe que rezou com lágrimas até o filho voltar para Deus.","medalha":"Paciência","virtude":"Paciência",
   "licoes":[
    {"slug":"monica-1","titulo":"A menina de Tagaste","conteudo":[
      {"tipo":"multipla","enunciado":"Em que cidade nasceu Santa Mônica?","opcoes":["Tagaste, no norte da África","Roma","Jerusalém","Milão"],"correta":0,"explicacao":"Nasceu por volta de 331, onde hoje fica a Argélia."},
      {"tipo":"vf","enunciado":"Santa Mônica nasceu numa família cristã.","correta":true,"explicacao":"Foi educada na fé também por uma criada idosa e muito sábia."},
      {"tipo":"multipla","enunciado":"Quem conta a história de Santa Mônica no livro Confissões?","opcoes":["Seu filho, Santo Agostinho","Santo Ambrósio","São Jerônimo","São Patrício"],"correta":0,"explicacao":"Agostinho escreveu sobre a mãe com muito amor e gratidão."},
      {"tipo":"vf","enunciado":"Quando menina, Mônica bebia escondido pequenos goles de vinho na adega.","correta":true,"explicacao":"Uma criada a chamou de beberrona, e ela abandonou o costume."},
      {"tipo":"multipla","enunciado":"Em que continente fica Tagaste, a cidade de Mônica?","opcoes":["África","Europa","Ásia","América"],"correta":0,"explicacao":"Naquele tempo, o norte da África fazia parte do Império Romano."},
      {"tipo":"vf","enunciado":"Mônica se casou com um homem cristão e muito calmo.","correta":false,"explicacao":"Patrício não era cristão e tinha um gênio muito forte."},
      {"tipo":"multipla","enunciado":"Como se chamava o marido de Santa Mônica?","opcoes":["Patrício","Ambrósio","Paulino","Valério"],"correta":0,"explicacao":"Patrício era um funcionário pagão de Tagaste."},
      {"tipo":"ordenar","enunciado":"Ordene a vida de Mônica:","blocos":["Nasceu em Tagaste","Foi educada na fé","Casou-se com Patrício","Teve três filhos"],"explicacao":"Uma vida simples, cheia de fé e de oração."},
      {"tipo":"vf","enunciado":"Mônica teve três filhos: Agostinho, Navígio e Perpétua.","correta":true,"explicacao":"Agostinho era o mais velho."},
      {"tipo":"multipla","enunciado":"Qual dos filhos de Mônica se tornou um grande santo e Doutor da Igreja?","opcoes":["Agostinho","Navígio","Perpétua","Patrício"],"correta":0,"explicacao":"Santo Agostinho é um dos maiores pensadores da história da Igreja."}]},
    {"slug":"monica-2","titulo":"Esposa paciente","conteudo":[
      {"tipo":"multipla","enunciado":"Como era o temperamento de Patrício, marido de Mônica?","opcoes":["Explosivo e difícil","Calmo e piedoso","Tímido e silencioso","Alegre e generoso"],"correta":0,"explicacao":"Mesmo assim, ele respeitava a esposa."},
      {"tipo":"vf","enunciado":"Mônica não respondia ao marido quando ele estava com raiva.","correta":true,"explicacao":"Esperava ele se acalmar para conversar com mansidão."},
      {"tipo":"multipla","enunciado":"Que conselho Mônica dava a outras esposas?","opcoes":["Não responder na hora da raiva e falar no momento certo","Brigar de volta","Contar tudo para a vizinhança","Nunca mais falar com o marido"],"correta":0,"explicacao":"Ela ensinava a vencer com bondade, e não com brigas."},
      {"tipo":"vf","enunciado":"A sogra de Mônica, que no começo não gostava dela, foi conquistada pela sua bondade.","correta":true,"explicacao":"Com o tempo, as duas passaram a viver em paz."},
      {"tipo":"multipla","enunciado":"O que aconteceu com Patrício no fim da vida?","opcoes":["Converteu-se e foi batizado","Fugiu para Roma","Tornou-se bispo","Virou soldado"],"correta":0,"explicacao":"Foi batizado pouco antes de morrer, por volta de 371."},
      {"tipo":"vf","enunciado":"Mônica desistiu de rezar pelo marido porque ele demorou a mudar.","correta":false,"explicacao":"Ela rezou com perseverança até ver a conversão dele."},
      {"tipo":"multipla","enunciado":"Qual virtude marcou o casamento de Santa Mônica?","opcoes":["Paciência","Impaciência","Vaidade","Rancor"],"correta":0,"explicacao":"A paciência dela foi uma forma de amor."},
      {"tipo":"ordenar","enunciado":"Ordene a história do casamento de Mônica:","blocos":["Casou-se com Patrício","Suportou com paciência o seu gênio","Rezou pela conversão dele","Patrício foi batizado"],"explicacao":"A oração paciente de Mônica deu fruto."},
      {"tipo":"vf","enunciado":"Santa Mônica é padroeira das mães e das esposas.","correta":true,"explicacao":"Muitas mães pedem a ela que reze pelos filhos."},
      {"tipo":"multipla","enunciado":"Como Mônica conquistou o marido para Deus?","opcoes":["Com paciência, bondade e oração","Com gritos","Com ameaças","Com dinheiro"],"correta":0,"explicacao":"Mais do que palavras, ela mostrou a fé com a vida."}]},
    {"slug":"monica-3","titulo":"O filho de tantas lágrimas","conteudo":[
      {"tipo":"multipla","enunciado":"O que Mônica fazia pelo filho que estava longe de Deus?","opcoes":["Rezava e chorava por ele","Brigava com ele todos os dias","Esquecia dele","Mandava cartas com ameaças"],"correta":0,"explicacao":"Por anos, ela não deixou de rezar um só dia."},
      {"tipo":"vf","enunciado":"Agostinho, quando jovem, se afastou da fé e seguiu os maniqueus.","correta":true,"explicacao":"Mônica chorava e rezava por ele todos os dias."},
      {"tipo":"multipla","enunciado":"Para qual cidade Mônica seguiu Agostinho, onde ele conheceu Santo Ambrósio?","opcoes":["Milão","Atenas","Jerusalém","Cartago"],"correta":0,"explicacao":"Ambrósio era o bispo de Milão."},
      {"tipo":"vf","enunciado":"Agostinho foi batizado por Santo Ambrósio na Páscoa de 387.","correta":true,"explicacao":"Mônica viu com os próprios olhos a resposta às suas orações."},
      {"tipo":"multipla","enunciado":"Onde Mônica morreu?","opcoes":["Em Óstia, perto de Roma","Em Tagaste","Em Jerusalém","Em Cartago"],"correta":0,"explicacao":"Morreu em 387, quando esperava o navio para voltar à África."},
      {"tipo":"vf","enunciado":"Antes de morrer, Mônica e Agostinho conversaram sobre o Céu numa janela em Óstia.","correta":true,"explicacao":"Agostinho conta essa conversa nas Confissões."},
      {"tipo":"multipla","enunciado":"O que Mônica pediu aos filhos antes de morrer?","opcoes":["Que se lembrassem dela no altar do Senhor","Que a sepultassem em Tagaste","Que construíssem uma igreja","Que vendessem a casa"],"correta":0,"explicacao":"Disse que não se preocupassem com o lugar onde seria sepultada."},
      {"tipo":"ordenar","enunciado":"Ordene as palavras do bispo a Mônica:","blocos":["É impossível","que se perca","o filho de tantas lágrimas."],"explicacao":"Mônica recebeu essas palavras como vindas do Céu."},
      {"tipo":"vf","enunciado":"A festa de Santa Mônica é no mesmo dia da de Santo Agostinho.","correta":false,"explicacao":"Mônica é celebrada em 27 de agosto, e Agostinho no dia seguinte, 28."},
      {"tipo":"multipla","enunciado":"Onde estão hoje as relíquias de Santa Mônica?","opcoes":["Em Roma, na Basílica de Santo Agostinho","Em Tagaste","Em Milão","Em Hipona"],"correta":0,"explicacao":"Foram levadas de Óstia para Roma."}]}]}
];

const ATIVIDADES_EXTRAS = {
  "francisco-1": [
    {"tipo":"multipla","enunciado":"Qual era a profissão do pai de Francisco, Pietro di Bernardone?","opcoes":["Comerciante de tecidos","Ferreiro","Soldado","Agricultor"],"correta":0,"explicacao":"Pietro era um rico comerciante de tecidos de Assis."},
    {"tipo":"vf","enunciado":"Francisco ficou preso durante uma guerra entre Assis e Perúgia.","correta":true,"explicacao":"Foi prisioneiro por cerca de um ano, depois da batalha de Collestrada, em 1202."},
    {"tipo":"multipla","enunciado":"O que Francisco fez ao encontrar um leproso na estrada?","opcoes":["Abraçou-o e beijou-o","Fugiu assustado","Chamou os guardas","Jogou moedas de longe"],"correta":0,"explicacao":"Ele venceu o próprio nojo: o que era amargo se tornou doce, como contou em seu Testamento."},
    {"tipo":"ordenar","enunciado":"Ordene a vida de Francisco antes da conversão:","blocos":["Jovem rico e festeiro","Prisioneiro de guerra","Encontro com o leproso"],"explicacao":"A conversão foi acontecendo aos poucos, depois da prisão e da doença."},
    {"tipo":"vf","enunciado":"Diante do bispo de Assis, Francisco devolveu ao pai até as próprias roupas.","correta":true,"explicacao":"Renunciou à herança e disse que dali em diante só chamaria de pai o Pai do Céu."},
    {"tipo":"multipla","enunciado":"Que tipo de vida Francisco escolheu depois da conversão?","opcoes":["Pobreza total, como Jesus","Vida de nobre","Carreira militar","Comércio com o pai"],"correta":0,"explicacao":"Quis viver o Evangelho ao pé da letra, sem nada de seu."},
    {"tipo":"vf","enunciado":"Francisco nasceu numa família pobre.","correta":false,"explicacao":"Nasceu numa família rica; a pobreza foi uma escolha dele por amor a Cristo."},
    {"tipo":"multipla","enunciado":"Que nome a mãe de Francisco lhe deu no batismo?","opcoes":["Giovanni (João)","Pietro","Bernardo","Leão"],"correta":0,"explicacao":"A mãe o batizou Giovanni; o pai passou a chamá-lo de Francesco."}
  ],
  "francisco-2": [
    {"tipo":"multipla","enunciado":"O que Francisco fez primeiro depois de ouvir o Crucifixo?","opcoes":["Reconstruiu igrejinhas com as próprias mãos","Fundou uma universidade","Viajou a Roma como embaixador","Tornou-se bispo"],"correta":0,"explicacao":"Carregou pedras e restaurou São Damião e outras capelas."},
    {"tipo":"vf","enunciado":"Francisco vendeu tecidos do pai para ajudar a reconstruir São Damião.","correta":true,"explicacao":"Vendeu tecidos e um cavalo em Foligno, o que irritou muito o pai."},
    {"tipo":"multipla","enunciado":"Qual Papa aprovou a primeira regra de Francisco?","opcoes":["Inocêncio III","Gregório Magno","Leão XIII","Pio X"],"correta":0,"explicacao":"Inocêncio III aprovou a forma de vida dos frades por volta de 1209."},
    {"tipo":"vf","enunciado":"Francisco foi ordenado sacerdote.","correta":false,"explicacao":"Por humildade, permaneceu diácono a vida inteira."},
    {"tipo":"multipla","enunciado":"Como são chamados os seguidores de Francisco?","opcoes":["Franciscanos ou Frades Menores","Beneditinos","Jesuítas","Dominicanos"],"correta":0,"explicacao":"A Ordem dos Frades Menores nasceu com Francisco."},
    {"tipo":"ordenar","enunciado":"Ordene o chamado do Crucifixo:","blocos":["Francisco,","vai e repara","a minha casa"],"explicacao":"A frase continua: que, como vês, está em ruínas."},
    {"tipo":"vf","enunciado":"A pequena igreja da Porciúncula foi muito amada por Francisco.","correta":true,"explicacao":"Foi ali que a fraternidade cresceu e onde ele quis morrer."},
    {"tipo":"multipla","enunciado":"O que quer dizer Frades Menores?","opcoes":["Irmãos pequenos e humildes","Frades jovens","Frades de pouca fé","Frades de pouca altura"],"correta":0,"explicacao":"Menores porque queriam ser os últimos, a serviço de todos."}
  ],
  "francisco-3": [
    {"tipo":"multipla","enunciado":"Com que animal feroz Francisco fez as pazes na cidade de Gubbio?","opcoes":["Um lobo","Um urso","Um leão","Um javali"],"correta":0,"explicacao":"O lobo de Gubbio deixou de atacar e passou a ser alimentado pelos moradores."},
    {"tipo":"vf","enunciado":"Francisco montou o primeiro presépio vivo, em Greccio.","correta":true,"explicacao":"Foi na noite de Natal, para as pessoas verem com os olhos a humildade de Belém."},
    {"tipo":"multipla","enunciado":"Em que ano Francisco montou o presépio de Greccio?","opcoes":["1223","1098","1350","1500"],"correta":0,"explicacao":"No Natal de 1223, três anos antes de sua morte."},
    {"tipo":"vf","enunciado":"Segundo a tradição, Francisco pregou até aos pássaros.","correta":true,"explicacao":"É uma das cenas mais conhecidas de sua vida."},
    {"tipo":"multipla","enunciado":"De que Francisco é padroeiro, entre outras causas?","opcoes":["Da ecologia e dos animais","Dos banqueiros","Dos militares","Dos navegantes"],"correta":0,"explicacao":"João Paulo II o proclamou padroeiro da ecologia em 1979."},
    {"tipo":"ordenar","enunciado":"Ordene o início do Cântico das Criaturas:","blocos":["Altíssimo,","onipotente,","bom Senhor"],"explicacao":"É assim que começa o louvor do Irmão Sol."},
    {"tipo":"vf","enunciado":"Francisco chamou a morte de irmã.","correta":true,"explicacao":"No Cântico, ele louva a Deus pela irmã morte corporal."},
    {"tipo":"multipla","enunciado":"Em que ano Francisco morreu?","opcoes":["1226","1181","1300","1450"],"correta":0,"explicacao":"Morreu na Porciúncula em 3 de outubro de 1226; sua festa é no dia 4."}
  ],
  "jose-1": [
    {"tipo":"multipla","enunciado":"Como o Evangelho descreve José?","opcoes":["Homem justo","Rei poderoso","Sacerdote do Templo","Profeta"],"correta":0,"explicacao":"Mateus 1,19 o chama de homem justo."},
    {"tipo":"vf","enunciado":"José era da descendência do rei Davi.","correta":true,"explicacao":"Por isso Jesus é chamado filho de Davi."},
    {"tipo":"multipla","enunciado":"O que José pensou em fazer ao saber que Maria esperava um filho?","opcoes":["Deixá-la em segredo, sem expô-la","Denunciá-la em público","Fugir para o Egito","Procurar o sumo sacerdote"],"correta":0,"explicacao":"Justo e bondoso, não quis expô-la à vergonha."},
    {"tipo":"vf","enunciado":"Um anjo apareceu em sonho a José para explicar que o filho vinha do Espírito Santo.","correta":true,"explicacao":"É o que narra Mateus 1,20."},
    {"tipo":"multipla","enunciado":"Que nome o anjo mandou José dar ao menino?","opcoes":["Jesus","Emanuel","João","Davi"],"correta":0,"explicacao":"Jesus quer dizer Deus salva, pois ele salvaria o povo dos seus pecados."},
    {"tipo":"ordenar","enunciado":"Ordene a frase do anjo a José:","blocos":["José, filho de Davi,","não temas receber","Maria, tua esposa"],"explicacao":"Palavras de Mateus 1,20."},
    {"tipo":"vf","enunciado":"José obedeceu ao anjo e recebeu Maria em sua casa.","correta":true,"explicacao":"Mateus 1,24: fez como o anjo do Senhor havia mandado."},
    {"tipo":"multipla","enunciado":"Em que cidade Jesus nasceu, quando José e Maria foram para o recenseamento?","opcoes":["Belém","Nazaré","Jerusalém","Cafarnaum"],"correta":0,"explicacao":"Belém, a cidade de Davi."}
  ],
  "jose-2": [
    {"tipo":"multipla","enunciado":"Para que país a Sagrada Família fugiu?","opcoes":["Egito","Grécia","Pérsia","Itália"],"correta":0,"explicacao":"Fugiram para o Egito para salvar a vida do menino."},
    {"tipo":"vf","enunciado":"José só voltou do Egito depois da morte de Herodes.","correta":true,"explicacao":"O anjo avisou: já morreram os que queriam matar o menino."},
    {"tipo":"multipla","enunciado":"Em que cidade a Sagrada Família foi morar ao voltar?","opcoes":["Nazaré","Belém","Jericó","Roma"],"correta":0,"explicacao":"Foram viver em Nazaré, na Galileia."},
    {"tipo":"vf","enunciado":"Na fuga, José levou o menino e Maria durante a noite.","correta":true,"explicacao":"Mateus 2,14: levantou-se de noite e partiu."},
    {"tipo":"vf","enunciado":"José e Maria perderam o menino Jesus em Jerusalém quando ele tinha doze anos.","correta":true,"explicacao":"Lucas 2 conta que o procuraram por três dias."},
    {"tipo":"multipla","enunciado":"Onde encontraram Jesus depois de três dias?","opcoes":["No Templo, entre os doutores","No mercado","Na casa de Isabel","No deserto"],"correta":0,"explicacao":"Ele ouvia e fazia perguntas aos mestres da Lei."},
    {"tipo":"ordenar","enunciado":"Ordene os acontecimentos:","blocos":["Nascimento em Belém","Fuga para o Egito","Volta para Nazaré"],"explicacao":"José guiou a família em cada passo."},
    {"tipo":"multipla","enunciado":"Quem levou Jesus para ser apresentado no Templo, junto com Maria?","opcoes":["José","Zacarias","João Batista","Pedro"],"correta":0,"explicacao":"José e Maria o apresentaram ao Senhor, como mandava a Lei."}
  ],
  "jose-3": [
    {"tipo":"multipla","enunciado":"Em que dia a Igreja celebra a solenidade de São José?","opcoes":["19 de março","25 de dezembro","15 de agosto","1º de novembro"],"correta":0,"explicacao":"19 de março é a solenidade de São José, esposo de Maria."},
    {"tipo":"vf","enunciado":"Em 1º de maio celebramos São José Operário.","correta":true,"explicacao":"A festa lembra a dignidade do trabalho."},
    {"tipo":"multipla","enunciado":"Qual Papa criou a festa de São José Operário?","opcoes":["Pio XII","Pio IX","João XXIII","Bento XVI"],"correta":0,"explicacao":"Pio XII a instituiu em 1955."},
    {"tipo":"vf","enunciado":"São José é invocado como padroeiro da boa morte.","correta":true,"explicacao":"A tradição diz que ele morreu assistido por Jesus e Maria."},
    {"tipo":"multipla","enunciado":"Por que São José é padroeiro da boa morte?","opcoes":["A tradição diz que morreu junto de Jesus e Maria","Porque foi mártir","Porque viveu cem anos","Porque morreu em Roma"],"correta":0,"explicacao":"Não há morte mais bonita do que nos braços de Jesus e Maria."},
    {"tipo":"vf","enunciado":"O Papa Francisco escreveu a carta Com coração de pai, sobre São José.","correta":true,"explicacao":"A carta Patris corde é de 2020."},
    {"tipo":"ordenar","enunciado":"Ordene a jaculatória:","blocos":["Jesus, Maria e José,","minha alma","vossa é"],"explicacao":"Uma oração curta muito conhecida no Brasil."},
    {"tipo":"multipla","enunciado":"Que ofício, segundo o Evangelho, Jesus aprendeu em casa?","opcoes":["Carpinteiro","Pescador","Pastor","Escriba"],"correta":0,"explicacao":"Marcos 6,3 chama Jesus de o carpinteiro."}
  ],
  "teresinha-1": [
    {"tipo":"multipla","enunciado":"Qual era o nome de batismo de Santa Teresinha?","opcoes":["Marie-Françoise-Thérèse Martin","Teresa Sánchez","Marie Bernarde","Jeanne Martin"],"correta":0,"explicacao":"Nasceu Marie-Françoise-Thérèse Martin."},
    {"tipo":"vf","enunciado":"Os pais de Teresinha, Luís e Zélia Martin, também foram canonizados.","correta":true,"explicacao":"Foram proclamados santos em 2015."},
    {"tipo":"multipla","enunciado":"Em que ano nasceu Santa Teresinha?","opcoes":["1873","1800","1920","1750"],"correta":0,"explicacao":"Nasceu em 2 de janeiro de 1873."},
    {"tipo":"vf","enunciado":"Teresinha pediu ao Papa Leão XIII para entrar cedo no Carmelo.","correta":true,"explicacao":"Numa audiência em Roma, em 1887, ela fez o pedido pessoalmente."},
    {"tipo":"multipla","enunciado":"Quantas irmãs de Teresinha também se tornaram religiosas?","opcoes":["Quatro","Nenhuma","Uma","Dez"],"correta":0,"explicacao":"Marie, Pauline, Léonie e Céline: todas se consagraram a Deus."},
    {"tipo":"ordenar","enunciado":"Ordene a vida de Teresinha:","blocos":["Nasce em Alençon","Entra no Carmelo de Lisieux","Morre aos 24 anos"],"explicacao":"Uma vida curta e cheia de amor."},
    {"tipo":"vf","enunciado":"Teresinha nasceu em Alençon, na França.","correta":true,"explicacao":"Depois a família se mudou para Lisieux."},
    {"tipo":"multipla","enunciado":"Que nome religioso Teresinha recebeu no Carmelo?","opcoes":["Teresa do Menino Jesus e da Sagrada Face","Teresa de Jesus","Maria do Coração","Clara da Cruz"],"correta":0,"explicacao":"O nome une a infância de Jesus e a sua Paixão."}
  ],
  "teresinha-2": [
    {"tipo":"multipla","enunciado":"Com que invenção moderna Teresinha comparou o pequeno caminho?","opcoes":["Um elevador","Um trem","Um avião","Um relógio"],"correta":0,"explicacao":"O elevador que a levaria ao Céu eram os braços de Jesus."},
    {"tipo":"vf","enunciado":"Para Teresinha, pequenos sacrifícios oferecidos com amor agradam a Deus.","correta":true,"explicacao":"O que vale não é o tamanho do gesto, mas o amor."},
    {"tipo":"multipla","enunciado":"Como Teresinha se via diante de Deus?","opcoes":["Como uma criança nos braços do Pai","Como uma rainha","Como uma juíza","Como uma guerreira"],"correta":0,"explicacao":"A infância espiritual é confiar como uma criança."},
    {"tipo":"vf","enunciado":"Teresinha prometeu passar o seu Céu fazendo o bem na terra.","correta":true,"explicacao":"E muitos dizem receber graças por sua intercessão."},
    {"tipo":"ordenar","enunciado":"Ordene a promessa de Teresinha:","blocos":["Quero passar","o meu Céu","fazendo o bem na terra"],"explicacao":"Uma das frases mais famosas da santa."},
    {"tipo":"multipla","enunciado":"Que chuva Teresinha prometeu mandar do Céu?","opcoes":["Chuva de rosas","Chuva de estrelas","Chuva de ouro","Chuva de pão"],"correta":0,"explicacao":"As rosas simbolizam as graças que ela alcança."},
    {"tipo":"vf","enunciado":"O pequeno caminho exige fazer coisas extraordinárias.","correta":false,"explicacao":"É justamente o contrário: coisas pequenas, feitas com grande amor."},
    {"tipo":"multipla","enunciado":"Qual virtude está no centro do pequeno caminho?","opcoes":["A confiança e o amor","O medo","A fama","A riqueza"],"correta":0,"explicacao":"Confiar no amor misericordioso de Deus."}
  ],
  "teresinha-3": [
    {"tipo":"multipla","enunciado":"Qual Papa declarou Teresinha Doutora da Igreja?","opcoes":["João Paulo II","Pio X","Leão XIII","Francisco"],"correta":0,"explicacao":"Foi em 1997, cem anos depois de sua morte."},
    {"tipo":"vf","enunciado":"Teresinha é padroeira das missões junto com São Francisco Xavier.","correta":true,"explicacao":"Pio XI os proclamou padroeiros das missões em 1927."},
    {"tipo":"multipla","enunciado":"Em que ano Teresinha foi canonizada?","opcoes":["1925","1897","1965","2000"],"correta":0,"explicacao":"Pio XI a canonizou em 1925."},
    {"tipo":"vf","enunciado":"Teresinha rezava e escrevia cartas para padres missionários.","correta":true,"explicacao":"Ela os chamava de irmãos espirituais."},
    {"tipo":"multipla","enunciado":"Que doença levou Teresinha à morte?","opcoes":["Tuberculose","Gripe","Malária","Varíola"],"correta":0,"explicacao":"Sofreu muito, mas com paz e confiança."},
    {"tipo":"ordenar","enunciado":"Ordene as últimas palavras de Teresinha:","blocos":["Meu Deus,","eu vos","amo"],"explicacao":"Morreu olhando para o crucifixo, em 30 de setembro de 1897."},
    {"tipo":"vf","enunciado":"Teresinha é uma das quatro mulheres Doutoras da Igreja.","correta":true,"explicacao":"Junto com Teresa de Ávila, Catarina de Sena e Hildegarda de Bingen."},
    {"tipo":"multipla","enunciado":"Qual é a festa de Santa Teresinha?","opcoes":["1º de outubro","19 de março","13 de junho","4 de outubro"],"correta":0,"explicacao":"Celebrada em 1º de outubro."}
  ],
  "antonio-1": [
    {"tipo":"multipla","enunciado":"Qual era o nome de batismo de Santo Antônio?","opcoes":["Fernando","Francisco","Pedro","Luís"],"correta":0,"explicacao":"Chamava-se Fernando; adotou o nome Antônio ao virar franciscano."},
    {"tipo":"vf","enunciado":"Antônio decidiu ser franciscano ao ver os corpos de frades martirizados em Marrocos.","correta":true,"explicacao":"O exemplo dos cinco mártires de 1220 o marcou profundamente."},
    {"tipo":"multipla","enunciado":"Para onde Antônio partiu como missionário?","opcoes":["Marrocos","Japão","Brasil","Índia"],"correta":0,"explicacao":"Queria pregar e dar a vida por Cristo na África."},
    {"tipo":"vf","enunciado":"Uma tempestade levou o barco de Antônio até a Sicília.","correta":true,"explicacao":"Doente, voltava para casa quando o barco foi desviado para a Itália."},
    {"tipo":"multipla","enunciado":"Perto de que cidade italiana Antônio morreu?","opcoes":["Pádua","Roma","Nápoles","Veneza"],"correta":0,"explicacao":"Morreu em Arcella, junto de Pádua, em 1231."},
    {"tipo":"ordenar","enunciado":"Ordene o caminho de Antônio:","blocos":["Nasce em Lisboa","Torna-se franciscano","Morre perto de Pádua"],"explicacao":"De Portugal à Itália, sempre pregando."},
    {"tipo":"vf","enunciado":"Antônio foi canonizado menos de um ano depois de morrer.","correta":true,"explicacao":"Gregório IX o canonizou em 1232."},
    {"tipo":"multipla","enunciado":"Em que dia se celebra Santo Antônio?","opcoes":["13 de junho","24 de junho","29 de junho","8 de dezembro"],"correta":0,"explicacao":"13 de junho, abrindo as festas juninas."}
  ],
  "antonio-2": [
    {"tipo":"multipla","enunciado":"Segundo a tradição, a quem Antônio pregou quando as pessoas não quiseram ouvir?","opcoes":["Aos peixes","Às árvores","Às pedras","Aos cavalos"],"correta":0,"explicacao":"Em Rimini, os peixes teriam colocado a cabeça para fora da água para escutá-lo."},
    {"tipo":"vf","enunciado":"Antônio foi declarado Doutor da Igreja.","correta":true,"explicacao":"Pio XII o declarou Doutor em 1946."},
    {"tipo":"multipla","enunciado":"Qual o título de Antônio como Doutor da Igreja?","opcoes":["Doutor Evangélico","Doutor Angélico","Doutor Seráfico","Doutor da Graça"],"correta":0,"explicacao":"Pelo amor e conhecimento que tinha do Evangelho."},
    {"tipo":"vf","enunciado":"São Francisco pediu que Antônio ensinasse teologia aos frades.","correta":true,"explicacao":"Numa carta, Francisco o autorizou, pedindo que não apagasse o espírito de oração."},
    {"tipo":"multipla","enunciado":"Que apelido o Papa Gregório IX deu a Antônio?","opcoes":["Arca do Testamento","Martelo de Deus","Leão de Judá","Luz do Oriente"],"correta":0,"explicacao":"Porque conhecia a Bíblia quase de cor."},
    {"tipo":"ordenar","enunciado":"Ordene a pregação aos peixes:","blocos":["As pessoas não quiseram ouvir,","Antônio foi à beira do mar","e os peixes o escutaram"],"explicacao":"Uma lição sobre a dureza do coração humano."},
    {"tipo":"vf","enunciado":"Antônio sabia de memória grandes partes da Bíblia.","correta":true,"explicacao":"Sua pregação era toda tecida com a Palavra de Deus."},
    {"tipo":"multipla","enunciado":"Qual Papa declarou Antônio Doutor da Igreja?","opcoes":["Pio XII","Gregório IX","Leão XIII","João Paulo II"],"correta":0,"explicacao":"Pio XII, em 1946."}
  ],
  "antonio-3": [
    {"tipo":"multipla","enunciado":"Por que Santo Antônio é chamado de santo casamenteiro no Brasil?","opcoes":["Pela devoção popular de pedir a ele um bom casamento","Porque se casou","Porque celebrou casamentos de reis","Porque era juiz"],"correta":0,"explicacao":"É uma devoção do povo, muito viva nas festas juninas."},
    {"tipo":"vf","enunciado":"O lírio nas imagens de Santo Antônio simboliza a pureza.","correta":true,"explicacao":"Lembra sua vida casta e o coração limpo."},
    {"tipo":"multipla","enunciado":"O que a devoção popular mais pede a Santo Antônio, além de um bom casamento?","opcoes":["Encontrar objetos perdidos","Ganhar na loteria","Vencer guerras","Ficar famoso"],"correta":0,"explicacao":"É invocado como o santo das coisas perdidas."},
    {"tipo":"vf","enunciado":"Santo Antônio é muito celebrado nas festas juninas do Brasil.","correta":true,"explicacao":"Junto com São João e São Pedro."},
    {"tipo":"multipla","enunciado":"Em que mês acontecem as festas de Santo Antônio no Brasil?","opcoes":["Junho","Dezembro","Fevereiro","Abril"],"correta":0,"explicacao":"No dia 13 de junho."},
    {"tipo":"ordenar","enunciado":"Ordene os santos juninos pela data da festa:","blocos":["Santo Antônio (13)","São João (24)","São Pedro (29)"],"explicacao":"Os três grandes santos de junho."},
    {"tipo":"vf","enunciado":"O Menino Jesus nos braços de Antônio lembra uma visão que ele teve.","correta":true,"explicacao":"Segundo a tradição, o Menino apareceu a ele enquanto rezava."},
    {"tipo":"multipla","enunciado":"Em que ano Antônio morreu?","opcoes":["1231","1195","1300","1500"],"correta":0,"explicacao":"Em 13 de junho de 1231, com cerca de 36 anos."}
  ],
  "pio-1": [
    {"tipo":"multipla","enunciado":"Qual era o nome de batismo de Padre Pio?","opcoes":["Francesco Forgione","Giovanni Bosco","Pietro Martini","Angelo Roncalli"],"correta":0,"explicacao":"Nasceu Francesco Forgione, em 1887."},
    {"tipo":"vf","enunciado":"Padre Pio nasceu em Pietrelcina, no sul da Itália.","correta":true,"explicacao":"Uma pequena cidade de família camponesa."},
    {"tipo":"multipla","enunciado":"Em que ano Padre Pio recebeu os estigmas visíveis?","opcoes":["1918","1887","1950","1968"],"correta":0,"explicacao":"Em 20 de setembro de 1918."},
    {"tipo":"vf","enunciado":"Padre Pio viveu grande parte da vida em San Giovanni Rotondo.","correta":true,"explicacao":"Ali ficou por mais de cinquenta anos."},
    {"tipo":"multipla","enunciado":"Em que ano Padre Pio morreu?","opcoes":["1968","1918","1999","2002"],"correta":0,"explicacao":"Morreu em 23 de setembro de 1968."},
    {"tipo":"ordenar","enunciado":"Ordene a vida de Padre Pio:","blocos":["Nasce em Pietrelcina","Recebe os estigmas","É canonizado"],"explicacao":"De frade simples a santo do mundo inteiro."},
    {"tipo":"vf","enunciado":"Padre Pio nunca foi ordenado sacerdote.","correta":false,"explicacao":"Foi ordenado sacerdote em 1910."},
    {"tipo":"multipla","enunciado":"Qual é a festa de São Padre Pio?","opcoes":["23 de setembro","4 de outubro","25 de maio","2 de novembro"],"correta":0,"explicacao":"O dia em que ele partiu para o Céu."}
  ],
  "pio-2": [
    {"tipo":"multipla","enunciado":"Como Padre Pio chamava o Rosário?","opcoes":["A arma","O enfeite","O costume","O amuleto"],"correta":0,"explicacao":"Para ele, o Rosário era a arma do cristão."},
    {"tipo":"vf","enunciado":"Padre Pio passava muitas horas por dia atendendo confissões.","correta":true,"explicacao":"Às vezes mais de dez horas num só dia."},
    {"tipo":"multipla","enunciado":"Que grupos Padre Pio incentivou pelo mundo?","opcoes":["Grupos de Oração","Clubes de leitura","Ordens de cavalaria","Times esportivos"],"correta":0,"explicacao":"Os Grupos de Oração de Padre Pio existem até hoje em vários países."},
    {"tipo":"vf","enunciado":"Pessoas vinham de muitos países para se confessar com Padre Pio.","correta":true,"explicacao":"As filas para o confessionário eram enormes."},
    {"tipo":"multipla","enunciado":"Segundo Padre Pio, o que é a oração?","opcoes":["A melhor arma que temos","Perda de tempo","Coisa só de padres","Algo só para domingos"],"correta":0,"explicacao":"Ele dizia que a oração é a chave que abre o coração de Deus."},
    {"tipo":"ordenar","enunciado":"Ordene a frase de Padre Pio:","blocos":["A oração","é a melhor arma","que temos"],"explicacao":"Um conselho que ele repetia muitas vezes."},
    {"tipo":"vf","enunciado":"Padre Pio celebrava a Missa com grande devoção.","correta":true,"explicacao":"Muitos se emocionavam só de assistir à sua Missa."},
    {"tipo":"multipla","enunciado":"Que sacramento Padre Pio mais atendia no confessionário?","opcoes":["A Confissão","O Matrimônio","A Crisma","A Ordem"],"correta":0,"explicacao":"A Confissão, sacramento da misericórdia de Deus."}
  ],
  "pio-3": [
    {"tipo":"multipla","enunciado":"Qual Papa canonizou Padre Pio?","opcoes":["João Paulo II","Paulo VI","Bento XVI","Francisco"],"correta":0,"explicacao":"João Paulo II, em 2002."},
    {"tipo":"vf","enunciado":"A Casa Alívio do Sofrimento foi inaugurada em 1956.","correta":true,"explicacao":"O hospital foi inaugurado em 5 de maio de 1956."},
    {"tipo":"multipla","enunciado":"Onde fica a Casa Alívio do Sofrimento?","opcoes":["San Giovanni Rotondo","Roma","Assis","Pádua"],"correta":0,"explicacao":"Ao lado do convento onde Padre Pio viveu."},
    {"tipo":"vf","enunciado":"Karol Wojtyła, o futuro João Paulo II, se encontrou com Padre Pio quando era jovem padre.","correta":true,"explicacao":"Foi em 1947, quando Karol estudava em Roma."},
    {"tipo":"multipla","enunciado":"Em que ano Padre Pio foi beatificado?","opcoes":["1999","1968","1950","2010"],"correta":0,"explicacao":"Beatificado em 1999 e canonizado em 2002."},
    {"tipo":"ordenar","enunciado":"Ordene os passos até o altar:","blocos":["Morte em 1968","Beatificação em 1999","Canonização em 2002"],"explicacao":"Trinta e quatro anos depois de morrer, foi proclamado santo."},
    {"tipo":"vf","enunciado":"Peregrinos podem visitar o corpo de Padre Pio em San Giovanni Rotondo.","correta":true,"explicacao":"O santuário recebe milhões de peregrinos."},
    {"tipo":"multipla","enunciado":"Que obra de caridade Padre Pio fundou?","opcoes":["Um hospital","Uma universidade","Um banco","Um jornal"],"correta":0,"explicacao":"Para cuidar dos doentes com amor e com a melhor medicina."}
  ],
  "maria-1": [
    {"tipo":"multipla","enunciado":"Em que cidade aconteceu a Anunciação?","opcoes":["Nazaré","Belém","Jerusalém","Caná"],"correta":0,"explicacao":"Numa pequena cidade da Galileia."},
    {"tipo":"vf","enunciado":"O anjo saudou Maria dizendo: Ave, cheia de graça, o Senhor é contigo.","correta":true,"explicacao":"Lucas 1,28."},
    {"tipo":"multipla","enunciado":"Que nome o anjo disse que Maria daria ao menino?","opcoes":["Jesus","João","Davi","Moisés"],"correta":0,"explicacao":"Lucas 1,31."},
    {"tipo":"vf","enunciado":"Maria perguntou ao anjo como aquilo aconteceria.","correta":true,"explicacao":"Não por falta de fé, mas para entender e responder de coração."},
    {"tipo":"multipla","enunciado":"Qual parenta de Maria também esperava um filho?","opcoes":["Isabel","Ana","Marta","Sara"],"correta":0,"explicacao":"Isabel, que já era idosa, esperava João Batista."},
    {"tipo":"multipla","enunciado":"Em que dia a Igreja celebra a Anunciação?","opcoes":["25 de março","25 de dezembro","15 de agosto","8 de setembro"],"correta":0,"explicacao":"Nove meses antes do Natal."},
    {"tipo":"vf","enunciado":"O anjo disse a Maria que para Deus nada é impossível.","correta":true,"explicacao":"Lucas 1,37."},
    {"tipo":"ordenar","enunciado":"Ordene a saudação do anjo:","blocos":["Ave,","cheia de graça,","o Senhor é contigo"],"explicacao":"É o começo da Ave-Maria."}
  ],
  "maria-2": [
    {"tipo":"multipla","enunciado":"Como começa o cântico de Maria?","opcoes":["A minha alma engrandece o Senhor","Pai nosso que estais no céu","Glória a Deus nas alturas","Creio em Deus Pai"],"correta":0,"explicacao":"Em latim, Magnificat anima mea Dominum."},
    {"tipo":"vf","enunciado":"Ao ouvir a saudação de Maria, o menino saltou no ventre de Isabel.","correta":true,"explicacao":"João Batista já se alegrava com a chegada de Jesus."},
    {"tipo":"multipla","enunciado":"Que filho Isabel esperava?","opcoes":["João Batista","Tiago","André","Pedro"],"correta":0,"explicacao":"O precursor que prepararia o caminho de Jesus."},
    {"tipo":"vf","enunciado":"Isabel chamou Maria de bendita entre as mulheres.","correta":true,"explicacao":"Lucas 1,42."},
    {"tipo":"ordenar","enunciado":"Ordene o início do Magnificat:","blocos":["A minha alma","engrandece","o Senhor"],"explicacao":"Maria louva a Deus pelas maravilhas que fez nela."},
    {"tipo":"multipla","enunciado":"Quanto tempo Maria ficou com Isabel?","opcoes":["Cerca de três meses","Um dia","Dez anos","Uma semana"],"correta":0,"explicacao":"Lucas 1,56."},
    {"tipo":"vf","enunciado":"No Magnificat, Maria diz que todas as gerações a chamarão bem-aventurada.","correta":true,"explicacao":"Lucas 1,48."},
    {"tipo":"multipla","enunciado":"Em que dia se celebra a Visitação de Nossa Senhora?","opcoes":["31 de maio","2 de fevereiro","1º de janeiro","12 de outubro"],"correta":0,"explicacao":"Encerrando o mês de maio, dedicado a Maria."}
  ],
  "maria-3": [
    {"tipo":"multipla","enunciado":"Qual é a padroeira do Brasil?","opcoes":["Nossa Senhora Aparecida","Nossa Senhora de Fátima","Nossa Senhora de Lourdes","Nossa Senhora de Guadalupe"],"correta":0,"explicacao":"A imagem foi encontrada por pescadores no rio Paraíba do Sul."},
    {"tipo":"vf","enunciado":"A festa de Nossa Senhora Aparecida é em 12 de outubro.","correta":true,"explicacao":"É feriado nacional no Brasil."},
    {"tipo":"multipla","enunciado":"Em Fátima, Nossa Senhora apareceu a quantos pastorinhos?","opcoes":["Três","Um","Doze","Sete"],"correta":0,"explicacao":"Lúcia, Francisco e Jacinta, em 1917."},
    {"tipo":"vf","enunciado":"A Assunção ensina que Maria foi levada ao Céu de corpo e alma.","correta":true,"explicacao":"É um dogma proclamado por Pio XII em 1950."},
    {"tipo":"multipla","enunciado":"Em que dia se celebra a Assunção de Nossa Senhora?","opcoes":["15 de agosto","8 de dezembro","25 de março","1º de maio"],"correta":0,"explicacao":"No Brasil, a solenidade costuma ser no domingo seguinte."},
    {"tipo":"ordenar","enunciado":"Ordene o pedido de Maria em Caná:","blocos":["Fazei","tudo o que","Ele vos disser"],"explicacao":"João 2,5: o conselho de Maria para todos nós."},
    {"tipo":"vf","enunciado":"Em Lourdes, Nossa Senhora apareceu a Santa Bernadete.","correta":true,"explicacao":"Foram dezoito aparições, em 1858."},
    {"tipo":"multipla","enunciado":"O que celebramos em 8 de dezembro?","opcoes":["A Imaculada Conceição","A Assunção","A Anunciação","A Natividade de Maria"],"correta":0,"explicacao":"Maria foi preservada do pecado original desde a sua concepção."}
  ],
  "bento-1": [
    {"tipo":"multipla","enunciado":"Em que cidade italiana nasceu São Bento?","opcoes":["Núrsia","Assis","Milão","Nápoles"],"correta":0,"explicacao":"Núrsia, hoje Norcia, na Úmbria."},
    {"tipo":"vf","enunciado":"Segundo a tradição, Bento tinha uma irmã gêmea, Santa Escolástica.","correta":true,"explicacao":"Ela também se consagrou a Deus."},
    {"tipo":"multipla","enunciado":"Onde Bento viveu como eremita, numa gruta?","opcoes":["Subiaco","Cluny","Lisboa","Paris"],"correta":0,"explicacao":"Viveu três anos numa gruta perto de Subiaco."},
    {"tipo":"vf","enunciado":"Bento deixou os estudos em Roma para buscar a Deus na solidão.","correta":true,"explicacao":"Não quis se perder na vida desregrada da cidade."},
    {"tipo":"multipla","enunciado":"Em que século viveu São Bento?","opcoes":["Século VI","Século XIII","Século I","Século XIX"],"correta":0,"explicacao":"Viveu por volta de 480 a 547."},
    {"tipo":"ordenar","enunciado":"Ordene a vida de Bento:","blocos":["Estudos em Roma","Eremita em Subiaco","Mosteiro de Monte Cassino"],"explicacao":"Da solidão nasceu uma grande família de monges."},
    {"tipo":"vf","enunciado":"A festa de São Bento é em 11 de julho.","correta":true,"explicacao":"Celebrada em 11 de julho."},
    {"tipo":"multipla","enunciado":"Qual Papa proclamou São Bento padroeiro da Europa?","opcoes":["Paulo VI","Pio IX","João XXIII","Gregório Magno"],"correta":0,"explicacao":"Paulo VI, em 1964."}
  ],
  "bento-2": [
    {"tipo":"multipla","enunciado":"Qual é a primeira palavra da Regra de São Bento?","opcoes":["Escuta","Reza","Trabalha","Cala"],"correta":0,"explicacao":"A Regra começa com: Escuta, filho."},
    {"tipo":"vf","enunciado":"A Regra de São Bento é usada até hoje por muitos mosteiros.","correta":true,"explicacao":"Há quase 1500 anos ela guia monges e monjas."},
    {"tipo":"multipla","enunciado":"Segundo a Regra, como os hóspedes devem ser recebidos?","opcoes":["Como o próprio Cristo","Com desconfiança","Só se pagarem","Só aos domingos"],"correta":0,"explicacao":"A hospitalidade é sinal de amor a Cristo."},
    {"tipo":"vf","enunciado":"A Regra ensina que nada deve vir antes da oração, a Obra de Deus.","correta":true,"explicacao":"Nada se anteponha à Obra de Deus, diz o capítulo 43."},
    {"tipo":"multipla","enunciado":"Como se chama o superior de um mosteiro beneditino?","opcoes":["Abade","Cardeal","Bispo","Diácono"],"correta":0,"explicacao":"Abade vem de abbá, pai."},
    {"tipo":"ordenar","enunciado":"Ordene o início da Regra:","blocos":["Escuta, filho,","os preceitos","do mestre"],"explicacao":"Um convite a ouvir com o coração."},
    {"tipo":"vf","enunciado":"Os monges beneditinos fazem voto de estabilidade, ligando-se ao seu mosteiro.","correta":true,"explicacao":"Assim aprendem a buscar a Deus no mesmo lugar, com a mesma comunidade."},
    {"tipo":"multipla","enunciado":"Quantos capítulos tem a Regra de São Bento?","opcoes":["73","10","150","365"],"correta":0,"explicacao":"São 73 capítulos, com um prólogo."}
  ],
  "bento-3": [
    {"tipo":"multipla","enunciado":"O que significam as letras C.S.P.B. na medalha?","opcoes":["Cruz do Santo Pai Bento","Cristo Salva Pelo Batismo","Caridade, Santidade, Paz e Bem","Casa de São Pedro e Bento"],"correta":0,"explicacao":"Do latim Crux Sancti Patris Benedicti."},
    {"tipo":"vf","enunciado":"Na medalha está a frase latina Vade retro satana: afasta-te, satanás.","correta":true,"explicacao":"É uma antiga oração contra o mal."},
    {"tipo":"multipla","enunciado":"Segundo a tradição, como Bento escapou de um cálice envenenado?","opcoes":["Fez o sinal da cruz e o cálice se partiu","Jogou o cálice no rio","Bebeu e nada aconteceu","Um anjo levou o cálice"],"correta":0,"explicacao":"A história é contada por São Gregório Magno."},
    {"tipo":"vf","enunciado":"O corvo nas imagens de São Bento lembra a história do pão envenenado.","correta":true,"explicacao":"O corvo levou para longe o pão que tentaram lhe dar."},
    {"tipo":"multipla","enunciado":"Quem escreveu a vida de São Bento nos Diálogos?","opcoes":["São Gregório Magno","Santo Agostinho","São Jerônimo","Santo Tomás de Aquino"],"correta":0,"explicacao":"O Papa Gregório Magno, no século VI."},
    {"tipo":"ordenar","enunciado":"Ordene a frase gravada na cruz da medalha:","blocos":["A santa cruz","seja a minha","luz"],"explicacao":"Em latim: Crux sacra sit mihi lux."},
    {"tipo":"vf","enunciado":"A medalha de São Bento é um sacramental da Igreja.","correta":true,"explicacao":"Sacramentais ajudam a viver a fé, mas não são amuletos."},
    {"tipo":"multipla","enunciado":"Para que serve um sacramental como a medalha?","opcoes":["Lembrar de Deus e pedir sua proteção","Ter sorte no jogo","Adivinhar o futuro","Ficar rico"],"correta":0,"explicacao":"Ele nos leva a rezar e confiar em Deus."}
  ],
  "clara-1": [
    {"tipo":"multipla","enunciado":"De que tipo de família Clara vinha?","opcoes":["Nobre e rica","Camponesa e pobre","De pescadores","De soldados"],"correta":0,"explicacao":"Deixou uma vida de conforto para seguir Cristo pobre."},
    {"tipo":"vf","enunciado":"Clara fugiu de casa na noite do Domingo de Ramos para seguir Cristo.","correta":true,"explicacao":"Foi em 1212, com 18 anos."},
    {"tipo":"multipla","enunciado":"Em que ano Clara deixou tudo para seguir Cristo?","opcoes":["1212","1181","1300","1500"],"correta":0,"explicacao":"Na Semana Santa de 1212."},
    {"tipo":"vf","enunciado":"Francisco cortou os cabelos de Clara como sinal de consagração.","correta":true,"explicacao":"Aconteceu na Porciúncula, naquela mesma noite."},
    {"tipo":"multipla","enunciado":"Qual irmã de Clara também a seguiu na vida religiosa?","opcoes":["Santa Inês de Assis","Santa Mônica","Santa Rita","Santa Ana"],"correta":0,"explicacao":"Inês a seguiu poucos dias depois."},
    {"tipo":"ordenar","enunciado":"Ordene a noite da fuga de Clara:","blocos":["Sai de casa à noite","Encontra Francisco na Porciúncula","Consagra-se a Deus"],"explicacao":"Uma decisão corajosa por amor a Jesus."},
    {"tipo":"vf","enunciado":"Clara viveu por mais de 40 anos em São Damião.","correta":true,"explicacao":"De 1212 até a morte, em 1253."},
    {"tipo":"multipla","enunciado":"Como eram chamadas as primeiras irmãs de Clara?","opcoes":["Damas Pobres","Irmãs da Caridade","Carmelitas","Beneditinas"],"correta":0,"explicacao":"As Damas Pobres de São Damião."}
  ],
  "clara-2": [
    {"tipo":"multipla","enunciado":"Quem eram os soldados que atacaram o convento de Clara?","opcoes":["Sarracenos a serviço do imperador","Vikings","Romanos antigos","Cavaleiros franceses"],"correta":0,"explicacao":"Soldados sarracenos a serviço de Frederico II, por volta de 1240."},
    {"tipo":"vf","enunciado":"Mesmo doente, Clara enfrentou os invasores com a Eucaristia.","correta":true,"explicacao":"Confiou em Jesus presente no Santíssimo Sacramento."},
    {"tipo":"multipla","enunciado":"Com quem Clara trocava cartas cheias de conselhos espirituais?","opcoes":["Santa Inês de Praga","Santa Teresa de Ávila","Santa Mônica","Santa Joana d'Arc"],"correta":0,"explicacao":"Inês, uma princesa que também escolheu a pobreza."},
    {"tipo":"vf","enunciado":"Clara foi a primeira mulher a escrever uma regra de vida religiosa aprovada pelo Papa.","correta":true,"explicacao":"Uma regra centrada na pobreza e na oração."},
    {"tipo":"multipla","enunciado":"Que privilégio Clara defendeu a vida toda?","opcoes":["O privilégio da pobreza","O privilégio da riqueza","O privilégio de viajar","O privilégio de governar"],"correta":0,"explicacao":"O direito de viver sem posses, confiando só em Deus."},
    {"tipo":"ordenar","enunciado":"Ordene a defesa do convento:","blocos":["Soldados cercam o mosteiro","Clara ergue o Santíssimo","Os invasores fogem"],"explicacao":"Uma vitória da fé, não das armas."},
    {"tipo":"vf","enunciado":"A regra de Clara foi aprovada pouco antes de sua morte.","correta":true,"explicacao":"Aprovada em 1253, dois dias antes de ela morrer."},
    {"tipo":"multipla","enunciado":"Em que ano Santa Clara morreu?","opcoes":["1253","1226","1300","1212"],"correta":0,"explicacao":"Em 11 de agosto de 1253."}
  ],
  "clara-3": [
    {"tipo":"multipla","enunciado":"Qual Papa proclamou Santa Clara padroeira da televisão?","opcoes":["Pio XII","Pio IX","Leão XIII","João Paulo II"],"correta":0,"explicacao":"Pio XII, em 1958."},
    {"tipo":"vf","enunciado":"Santa Clara é celebrada em 11 de agosto.","correta":true,"explicacao":"O dia de sua morte."},
    {"tipo":"multipla","enunciado":"O nome Clara lembra qual palavra?","opcoes":["Luz e claridade","Força","Riqueza","Silêncio"],"correta":0,"explicacao":"Uma vida que iluminou muitas outras."},
    {"tipo":"vf","enunciado":"Clara foi canonizada apenas dois anos depois de morrer.","correta":true,"explicacao":"Canonizada em 1255."},
    {"tipo":"multipla","enunciado":"Como se chama a ordem fundada por Clara?","opcoes":["Ordem de Santa Clara, as Clarissas","Ordem dos Pregadores","Companhia de Jesus","Ordem de São Bento"],"correta":0,"explicacao":"As Clarissas estão hoje no mundo inteiro."},
    {"tipo":"ordenar","enunciado":"Ordene a vida de Clara:","blocos":["Deixa a família rica","Vive em São Damião","É proclamada santa"],"explicacao":"Pobreza, oração e alegria."},
    {"tipo":"vf","enunciado":"Clara e Francisco foram grandes amigos na fé.","correta":true,"explicacao":"Uma amizade santa, toda voltada para Deus."},
    {"tipo":"multipla","enunciado":"O que Clara via como a maior riqueza?","opcoes":["Jesus pobre e crucificado","As joias da família","Os títulos de nobreza","As terras da família"],"correta":0,"explicacao":"Para ela, quem tem Jesus tem tudo."}
  ],
  "jpii-1": [
    {"tipo":"multipla","enunciado":"Qual era o nome de batismo de João Paulo II?","opcoes":["Karol Wojtyła","Joseph Ratzinger","Angelo Roncalli","Giovanni Montini"],"correta":0,"explicacao":"Karol Józef Wojtyła."},
    {"tipo":"vf","enunciado":"Durante a guerra, Karol trabalhou numa pedreira e numa fábrica.","correta":true,"explicacao":"Conheceu de perto a vida dos operários."},
    {"tipo":"multipla","enunciado":"Em que ano ele foi eleito Papa?","opcoes":["1978","1958","2005","1963"],"correta":0,"explicacao":"Em 16 de outubro de 1978."},
    {"tipo":"vf","enunciado":"Karol gostava de teatro e de esportes como esqui e canoagem.","correta":true,"explicacao":"Foi ator na juventude e sempre amou a natureza."},
    {"tipo":"multipla","enunciado":"Qual era a sua cidade natal?","opcoes":["Wadowice","Cracóvia","Varsóvia","Roma"],"correta":0,"explicacao":"Nasceu em Wadowice, em 1920."},
    {"tipo":"ordenar","enunciado":"Ordene a vida de Karol:","blocos":["Nasce em Wadowice","Arcebispo de Cracóvia","Papa em 1978"],"explicacao":"Da Polônia para o mundo inteiro."},
    {"tipo":"vf","enunciado":"Seu pontificado foi um dos mais longos da história, com quase 27 anos.","correta":true,"explicacao":"De 1978 a 2005."},
    {"tipo":"multipla","enunciado":"Em que ano João Paulo II morreu?","opcoes":["2005","1999","2010","2014"],"correta":0,"explicacao":"Em 2 de abril de 2005, véspera do Domingo da Divina Misericórdia."}
  ],
  "jpii-2": [
    {"tipo":"multipla","enunciado":"Qual santa polonesa, ligada à Divina Misericórdia, ele canonizou?","opcoes":["Santa Faustina Kowalska","Santa Teresinha","Santa Edith Stein","Santa Hedwig"],"correta":0,"explicacao":"Canonizada no ano 2000."},
    {"tipo":"vf","enunciado":"João Paulo II visitou o Brasil mais de uma vez.","correta":true,"explicacao":"Esteve no Brasil em 1980, 1991 e 1997."},
    {"tipo":"multipla","enunciado":"Quantas vezes João Paulo II veio ao Brasil?","opcoes":["Três","Uma","Dez","Nenhuma"],"correta":0,"explicacao":"Três viagens apostólicas."},
    {"tipo":"vf","enunciado":"Ele chamou os jovens de sentinelas da manhã.","correta":true,"explicacao":"Na Jornada Mundial da Juventude do ano 2000, em Roma."},
    {"tipo":"multipla","enunciado":"Em que ano foi instituído o Domingo da Divina Misericórdia?","opcoes":["2000","1978","1987","2005"],"correta":0,"explicacao":"No mesmo dia da canonização de Santa Faustina."},
    {"tipo":"ordenar","enunciado":"Ordene a frase aos jovens:","blocos":["Vós sois","a esperança","da Igreja"],"explicacao":"Ele confiava muito na juventude."},
    {"tipo":"vf","enunciado":"João Paulo II canonizou muitos santos, mostrando que a santidade é possível hoje.","correta":true,"explicacao":"Canonizou centenas de santos de todos os continentes."},
    {"tipo":"multipla","enunciado":"Como ficou conhecido o seu ensinamento sobre o amor humano?","opcoes":["Teologia do Corpo","Suma Teológica","Confissões","Imitação de Cristo"],"correta":0,"explicacao":"Uma série de catequeses dadas entre 1979 e 1984."}
  ],
  "jpii-3": [
    {"tipo":"multipla","enunciado":"Em que ano João Paulo II sofreu o atentado na Praça São Pedro?","opcoes":["1981","1978","1995","2001"],"correta":0,"explicacao":"Em 13 de maio de 1981."},
    {"tipo":"vf","enunciado":"O atentado aconteceu em 13 de maio, dia de Nossa Senhora de Fátima.","correta":true,"explicacao":"Ele viu nisso um sinal da proteção de Maria."},
    {"tipo":"multipla","enunciado":"A quem o Papa atribuiu ter sobrevivido ao atentado?","opcoes":["A Nossa Senhora de Fátima","Só aos médicos","À sorte","A um guarda-costas"],"correta":0,"explicacao":"Disse que uma mão disparou e outra guiou a bala."},
    {"tipo":"vf","enunciado":"A bala do atentado foi colocada na coroa de Nossa Senhora de Fátima.","correta":true,"explicacao":"Ele a ofereceu ao santuário como agradecimento."},
    {"tipo":"multipla","enunciado":"Em que ano João Paulo II foi canonizado?","opcoes":["2014","2005","2011","2020"],"correta":0,"explicacao":"Em 27 de abril de 2014."},
    {"tipo":"ordenar","enunciado":"Ordene os passos até o altar:","blocos":["Morre em 2005","Beatificado em 2011","Canonizado em 2014"],"explicacao":"O povo já gritava santo súbito no seu funeral."},
    {"tipo":"vf","enunciado":"Ele foi canonizado no mesmo dia que São João XXIII.","correta":true,"explicacao":"Uma cerimônia com dois Papas santos."},
    {"tipo":"multipla","enunciado":"Qual é a festa de São João Paulo II?","opcoes":["22 de outubro","2 de abril","13 de maio","1º de novembro"],"correta":0,"explicacao":"O dia do início do seu pontificado, em 1978."}
  ],
  "rita-1": [
    {"tipo":"multipla","enunciado":"Em que país nasceu Santa Rita?","opcoes":["Itália","Espanha","Portugal","França"],"correta":0,"explicacao":"Em Roccaporena, perto de Cássia."},
    {"tipo":"vf","enunciado":"Rita queria ser religiosa desde jovem, mas seus pais arranjaram seu casamento.","correta":true,"explicacao":"Ela obedeceu e viveu o casamento com fé."},
    {"tipo":"multipla","enunciado":"Como era o marido de Rita no começo do casamento?","opcoes":["Violento e difícil","Muito calmo","Tímido","Brincalhão"],"correta":0,"explicacao":"A tradição diz que ele tinha um gênio muito forte."},
    {"tipo":"vf","enunciado":"Com paciência e oração, Rita ajudou o marido a mudar de vida.","correta":true,"explicacao":"A mansidão dela tocou o coração dele."},
    {"tipo":"multipla","enunciado":"Quantos filhos Rita teve, segundo a tradição?","opcoes":["Dois","Um","Cinco","Nenhum"],"correta":0,"explicacao":"Dois meninos, que ela educou na fé."},
    {"tipo":"ordenar","enunciado":"Ordene a vida de Rita:","blocos":["Esposa e mãe","Viúva","Religiosa agostiniana"],"explicacao":"Santa em todas as fases da vida."},
    {"tipo":"vf","enunciado":"Santa Rita é celebrada em 22 de maio.","correta":true,"explicacao":"O dia de sua morte, em 1457."},
    {"tipo":"multipla","enunciado":"Qual flor é símbolo de Santa Rita?","opcoes":["A rosa","O girassol","A tulipa","O cravo"],"correta":0,"explicacao":"Por causa da rosa que floresceu no inverno."}
  ],
  "rita-2": [
    {"tipo":"multipla","enunciado":"O que aconteceu com o marido de Rita?","opcoes":["Foi assassinado numa briga entre famílias","Tornou-se monge","Mudou-se para longe","Virou rei"],"correta":0,"explicacao":"Uma rixa entre famílias tirou a vida dele."},
    {"tipo":"vf","enunciado":"Rita perdoou os assassinos do marido.","correta":true,"explicacao":"Escolheu o perdão em vez do ódio."},
    {"tipo":"multipla","enunciado":"O que Rita pediu a Deus para que os filhos não se vingassem?","opcoes":["Que Deus os levasse antes de cometerem esse pecado","Que ficassem ricos","Que fossem para a guerra","Que esquecessem o pai"],"correta":0,"explicacao":"Segundo a tradição, os dois morreram de doença, em paz com Deus."},
    {"tipo":"vf","enunciado":"Rita conseguiu reconciliar as famílias inimigas.","correta":true,"explicacao":"A tradição diz que essa foi a condição para entrar no convento."},
    {"tipo":"multipla","enunciado":"Qual virtude é mais lembrada na vida de Rita?","opcoes":["O perdão","A vaidade","A pressa","A ambição"],"correta":0,"explicacao":"O perdão que quebra o ciclo da vingança."},
    {"tipo":"ordenar","enunciado":"Ordene o caminho do perdão:","blocos":["Rita sofre a perda,","reza e perdoa","e promove a paz"],"explicacao":"O perdão começa na oração."},
    {"tipo":"vf","enunciado":"Perdoar não significa aprovar o mal, e sim não guardar ódio no coração.","correta":true,"explicacao":"O perdão cura quem perdoa."},
    {"tipo":"multipla","enunciado":"Segundo a tradição, qual foi a condição para Rita entrar no convento?","opcoes":["Reconciliar as famílias rivais","Pagar um dote alto","Aprender latim","Esperar dez anos"],"correta":0,"explicacao":"Só depois da paz entre as famílias ela foi aceita."}
  ],
  "rita-3": [
    {"tipo":"multipla","enunciado":"Em que cidade fica o mosteiro de Santa Rita?","opcoes":["Cássia","Roma","Assis","Veneza"],"correta":0,"explicacao":"Por isso ela é chamada Rita de Cássia."},
    {"tipo":"vf","enunciado":"Segundo a tradição, uma rosa floresceu no inverno a pedido de Rita doente.","correta":true,"explicacao":"Foi encontrada no jardim da casa onde ela nasceu."},
    {"tipo":"multipla","enunciado":"Que frutos, segundo a tradição, também apareceram no inverno para Rita?","opcoes":["Figos","Uvas","Maçãs","Laranjas"],"correta":0,"explicacao":"Dois figos maduros, junto com a rosa."},
    {"tipo":"vf","enunciado":"O corpo de Santa Rita é venerado em Cássia.","correta":true,"explicacao":"No santuário construído em sua honra."},
    {"tipo":"multipla","enunciado":"Em que ano Santa Rita foi canonizada?","opcoes":["1900","1457","1600","1990"],"correta":0,"explicacao":"Em 24 de maio de 1900."},
    {"tipo":"ordenar","enunciado":"Ordene a oração de Rita diante do Crucifixo:","blocos":["Rita reza","diante de Jesus crucificado","e recebe o espinho"],"explicacao":"Ela quis participar das dores de Cristo."},
    {"tipo":"vf","enunciado":"Santa Rita viveu no século XV.","correta":true,"explicacao":"Viveu por volta de 1381 a 1457."},
    {"tipo":"multipla","enunciado":"Qual Papa canonizou Santa Rita?","opcoes":["Leão XIII","Pio X","João Paulo II","Pio XII"],"correta":0,"explicacao":"Leão XIII, no ano jubilar de 1900."}
  ],
  "judas-1": [
    {"tipo":"multipla","enunciado":"Com qual apóstolo Judas Tadeu é celebrado no mesmo dia?","opcoes":["São Simão","São Pedro","São João","São Tomé"],"correta":0,"explicacao":"Os dois são celebrados juntos em 28 de outubro."},
    {"tipo":"vf","enunciado":"Na Última Ceia, Judas Tadeu fez uma pergunta a Jesus.","correta":true,"explicacao":"João 14,22 fala de Judas, não o Iscariotes."},
    {"tipo":"multipla","enunciado":"O que Judas, não o Iscariotes, perguntou a Jesus na Última Ceia?","opcoes":["Por que se manifestaria a eles e não ao mundo","Onde seria a ceia","Quando voltaria","Quem o trairia"],"correta":0,"explicacao":"Jesus respondeu que viria morar em quem o ama."},
    {"tipo":"vf","enunciado":"O nome Tadeu ajuda a distinguir este apóstolo de Judas Iscariotes.","correta":true,"explicacao":"Assim ninguém confunde o apóstolo fiel com o traidor."},
    {"tipo":"multipla","enunciado":"Segundo a tradição, como Judas Tadeu morreu?","opcoes":["Como mártir","De velhice em Roma","Num naufrágio","Na prisão de Jerusalém"],"correta":0,"explicacao":"Deu a vida pelo Evangelho."},
    {"tipo":"ordenar","enunciado":"Ordene a pergunta da Última Ceia:","blocos":["Senhor, por que","te manifestarás a nós","e não ao mundo?"],"explicacao":"João 14,22."},
    {"tipo":"vf","enunciado":"Segundo a tradição, Judas Tadeu era parente de Jesus.","correta":true,"explicacao":"Muitos o consideram primo do Senhor."},
    {"tipo":"multipla","enunciado":"Como Lucas chama Judas Tadeu na lista dos apóstolos?","opcoes":["Judas de Tiago","Judas, o zelote","Judas de Belém","Judas, o pescador"],"correta":0,"explicacao":"Lucas 6,16: Judas de Tiago."}
  ],
  "judas-2": [
    {"tipo":"multipla","enunciado":"Quantos capítulos tem a Carta de Judas?","opcoes":["Um","Dez","Cinco","Vinte"],"correta":0,"explicacao":"É uma carta curta, de um só capítulo."},
    {"tipo":"vf","enunciado":"A Carta de Judas pede que os cristãos lutem pela fé.","correta":true,"explicacao":"Judas 3: combater pela fé transmitida aos santos."},
    {"tipo":"multipla","enunciado":"Em que parte da Bíblia está a Carta de Judas?","opcoes":["Novo Testamento","Antigo Testamento","Livro dos Salmos","Livros dos Reis"],"correta":0,"explicacao":"Entre as cartas do Novo Testamento."},
    {"tipo":"vf","enunciado":"Na Bíblia, a Carta de Judas vem logo antes do Apocalipse.","correta":true,"explicacao":"É o penúltimo livro da Bíblia."},
    {"tipo":"multipla","enunciado":"O que a Carta de Judas pede em relação aos que duvidam?","opcoes":["Ter compaixão deles","Expulsá-los","Ignorá-los","Castigá-los"],"correta":0,"explicacao":"Judas 22."},
    {"tipo":"ordenar","enunciado":"Ordene o conselho da Carta:","blocos":["Conservai-vos","no amor","de Deus"],"explicacao":"Judas 21."},
    {"tipo":"vf","enunciado":"A Carta de Judas termina com um louvor a Deus.","correta":true,"explicacao":"Um belo hino de glória a Deus."},
    {"tipo":"multipla","enunciado":"Por que algumas cartas são chamadas de cartas católicas?","opcoes":["Porque se dirigem a todos os cristãos","Porque são só para padres","Porque são só para judeus","Porque são só para romanos"],"correta":0,"explicacao":"Católico quer dizer universal."}
  ],
  "judas-3": [
    {"tipo":"multipla","enunciado":"Para que São Judas Tadeu é mais invocado?","opcoes":["Causas difíceis e desesperadas","Viagens de avião","Boas colheitas","Vitória no futebol"],"correta":0,"explicacao":"É o apóstolo da esperança."},
    {"tipo":"vf","enunciado":"Muitos fiéis visitam o Santuário de São Judas Tadeu, em São Paulo.","correta":true,"explicacao":"Um dos santuários mais visitados da cidade."},
    {"tipo":"multipla","enunciado":"Que imagem Judas Tadeu costuma levar no peito?","opcoes":["O rosto de Jesus","Uma chave","Um peixe","Um sino"],"correta":0,"explicacao":"Um medalhão com a face de Cristo."},
    {"tipo":"vf","enunciado":"A chama sobre sua cabeça lembra a vinda do Espírito Santo em Pentecostes.","correta":true,"explicacao":"Ele estava com os apóstolos no Cenáculo."},
    {"tipo":"multipla","enunciado":"Que objeto aparece com ele em muitas imagens?","opcoes":["Um machado ou alabarda","Um violino","Uma âncora","Uma balança"],"correta":0,"explicacao":"Lembra o instrumento do seu martírio."},
    {"tipo":"ordenar","enunciado":"Ordene a invocação:","blocos":["São Judas Tadeu,","rogai","por nós"],"explicacao":"Uma prece curta de confiança."},
    {"tipo":"vf","enunciado":"Ter devoção a um santo é pedir que ele interceda por nós junto a Deus.","correta":true,"explicacao":"Os santos são amigos de Deus que rezam por nós."},
    {"tipo":"multipla","enunciado":"O que significa pedir a intercessão de um santo?","opcoes":["Pedir que ele reze a Deus por nós","Adorá-lo no lugar de Deus","Fazer mágica","Trocar favores com ele"],"correta":0,"explicacao":"Só Deus é adorado; os santos rezam conosco e por nós."}
  ],
  "avila-1": [
    {"tipo":"multipla","enunciado":"Em que país nasceu Santa Teresa de Ávila?","opcoes":["Espanha","Itália","França","Portugal"],"correta":0,"explicacao":"Em Ávila, na Espanha."},
    {"tipo":"vf","enunciado":"Quando criança, Teresa fugiu com o irmão sonhando em ser mártir.","correta":true,"explicacao":"Um tio os encontrou no caminho e os levou de volta."},
    {"tipo":"multipla","enunciado":"Em que ano nasceu Santa Teresa?","opcoes":["1515","1215","1815","1415"],"correta":0,"explicacao":"Em 28 de março de 1515."},
    {"tipo":"vf","enunciado":"Teresa fundou vários mosteiros de Carmelitas Descalças.","correta":true,"explicacao":"Fundou dezessete mosteiros pela Espanha."},
    {"tipo":"multipla","enunciado":"Qual foi o primeiro mosteiro reformado que Teresa fundou?","opcoes":["São José de Ávila","Monte Cassino","São Damião","Lisieux"],"correta":0,"explicacao":"Em 1562, em Ávila."},
    {"tipo":"ordenar","enunciado":"Ordene a vida de Teresa:","blocos":["Nasce em Ávila","Funda o mosteiro de São José","É proclamada Doutora da Igreja"],"explicacao":"Da Espanha do século XVI para a Igreja inteira."},
    {"tipo":"vf","enunciado":"Teresa viajou muito pela Espanha, mesmo com a saúde frágil.","correta":true,"explicacao":"Em carroças simples, por estradas difíceis."},
    {"tipo":"multipla","enunciado":"Qual é a festa de Santa Teresa de Ávila?","opcoes":["15 de outubro","1º de outubro","19 de março","22 de maio"],"correta":0,"explicacao":"Celebrada em 15 de outubro."}
  ],
  "avila-2": [
    {"tipo":"multipla","enunciado":"Quantas moradas tem o Castelo Interior?","opcoes":["Sete","Três","Doze","Quarenta"],"correta":0,"explicacao":"Sete moradas até a união com Deus."},
    {"tipo":"vf","enunciado":"No Castelo Interior, Deus mora no centro da alma.","correta":true,"explicacao":"A vida de oração é caminhar até esse centro."},
    {"tipo":"multipla","enunciado":"Qual é a porta de entrada do castelo, segundo Teresa?","opcoes":["A oração","O dinheiro","A fama","O estudo sozinho"],"correta":0,"explicacao":"A porta para entrar no castelo é a oração."},
    {"tipo":"vf","enunciado":"Teresa escreveu o livro Caminho de Perfeição para suas irmãs.","correta":true,"explicacao":"Um guia para a vida de oração."},
    {"tipo":"multipla","enunciado":"Qual destes livros foi escrito por Santa Teresa?","opcoes":["Livro da Vida","Confissões","Suma Teológica","Filoteia"],"correta":0,"explicacao":"Nele ela conta a própria história com Deus."},
    {"tipo":"ordenar","enunciado":"Ordene o final do poema:","blocos":["Quem a Deus tem","nada lhe falta:","só Deus basta"],"explicacao":"O fim do famoso Nada te perturbe."},
    {"tipo":"vf","enunciado":"Teresa compara a alma a um castelo feito de diamante ou de cristal muito claro.","correta":true,"explicacao":"Uma imagem da beleza da alma criada por Deus."},
    {"tipo":"multipla","enunciado":"O que Teresa ensina a buscar dentro de nós?","opcoes":["A presença de Deus","O orgulho","A riqueza","O medo"],"correta":0,"explicacao":"Deus está mais perto do que imaginamos."}
  ],
  "avila-3": [
    {"tipo":"multipla","enunciado":"Que experiência de Teresa é mostrada na famosa escultura de Bernini?","opcoes":["A transverberação do coração","Os estigmas","A levitação","A bilocação"],"correta":0,"explicacao":"Ela contou que um anjo lhe atravessou o coração com um dardo de fogo."},
    {"tipo":"vf","enunciado":"Teresa dizia que Deus também anda entre as panelas da cozinha.","correta":true,"explicacao":"Deus está nas tarefas simples do dia a dia."},
    {"tipo":"multipla","enunciado":"Qual frase de Teresa lembra que Deus está no dia a dia?","opcoes":["Entre as panelas também anda o Senhor","Deus só está no templo","Deus mora longe","Deus não liga para o trabalho"],"correta":0,"explicacao":"Está no Livro das Fundações."},
    {"tipo":"vf","enunciado":"Teresa morreu em Alba de Tormes, na Espanha.","correta":true,"explicacao":"Em 1582, durante uma viagem."},
    {"tipo":"multipla","enunciado":"Em que ano Teresa morreu?","opcoes":["1582","1515","1622","1700"],"correta":0,"explicacao":"Em outubro de 1582."},
    {"tipo":"ordenar","enunciado":"Ordene a definição de oração:","blocos":["Oração é tratar de amizade","com quem sabemos","que nos ama"],"explicacao":"A definição do Livro da Vida."},
    {"tipo":"vf","enunciado":"Teresa foi canonizada em 1622.","correta":true,"explicacao":"Quarenta anos depois de morrer."},
    {"tipo":"multipla","enunciado":"Com quais santos Teresa foi canonizada no mesmo dia?","opcoes":["Inácio de Loyola e Francisco Xavier","Francisco e Clara","Pedro e Paulo","Bento e Escolástica"],"correta":0,"explicacao":"Junto também com Isidoro Lavrador e Filipe Néri."}
  ]
};

TRILHAS_ORIGINAIS.forEach((trilha) => {
  trilha.licoes.forEach((licao) => {
    const extras = ATIVIDADES_EXTRAS[licao.slug];
    if (extras) licao.conteudo = licao.conteudo.concat(extras);
  });
});

const BIOGRAFIA_DA_TRILHA = {
  'santo-francisco': 'francisco-assis',
  'santo-jose': 'jose',
  'santa-teresinha': 'teresinha',
  'santo-antonio': 'antonio-padua',
  'padre-pio': 'padre-pio',
  'sao-bento': 'bento-nursia',
  'santa-clara': 'clara-assis',
  'joao-paulo-ii': 'joao-paulo-ii',
  'santa-rita': 'rita-cassia',
  'sao-judas': 'judas-tadeu',
  'teresa-avila': 'teresa-avila',
  'santa-dulce': 'dulce-pobres',
  'dom-bosco': 'joao-bosco',
  'madre-teresa': 'teresa-calcuta',
  'sao-maximiliano': 'maximiliano-kolbe',
  'santa-faustina': 'faustina',
  'sao-sebastiao': 'sebastiao',
  'santa-monica': 'monica',
};

function santoParaFotoDaTrilha(trilha) {
  if (trilha.santoId && typeof santosData !== 'undefined') {
    const santo = santosData.find((s) => s.id === trilha.santoId);
    if (santo) return santo;
  }
  if (trilha.slug === 'nossa-senhora') {
    return { id: 'trilha-nossa-senhora', nome: 'Nossa Senhora', wiki: 'Maria (mãe de Jesus)' };
  }
  return null;
}

const TEXTOS_TRILHAS = {
  pt: {
    virtude: 'Virtude: {v}',
    conclua_trilha: 'Conclua a trilha de {santo} para abrir esta.',
    missao_rotulo: 'Missão {n}: {titulo}',
    missao_refazer: ' (concluída — revisar)',
    revisao_de: 'Revisão da missão {n} · {titulo}',
    revisar_feita: 'Missão concluída',
    revisar_titulo: 'Missão {n} · {titulo}',
    revisar_botao: 'Revisar',
    revisar_fe: '+{n} Fé',
    missao_bloqueada: ' (bloqueada)',
    comecar_balao: 'Começar',
    continuar_titulo: 'Continue de onde parou',
    continuar_botao: 'Continuar',
    continuar_sub: '{santo} · Missão {n} de {total}',
    tudo_feito_titulo: 'Você concluiu todas as trilhas!',
    tudo_feito_sub: 'Pode refazer as missões para ganhar mais Fé.',
    resumo_trilhas: '{feitas} de {total} missões · {medalhas} de {totalMedalhas} medalhas',
    ver_missoes: 'Ver missões',
    esconder_missoes: 'Esconder missões',
    medalha_de: 'Medalha da {m}',
    insignia_da_trilha: 'Insígnia da trilha',
    ler_historia: 'Ler a história →',
    fe: 'Fé',
    ofensiva: 'Ofensiva',
    santidade: 'Santidade',
    conclua_missao: 'Conclua a missão anterior para desbloquear esta.',
    santidade_renovando: 'Sua Santidade está se renovando — a próxima chega em {min} min. Que tal ler a história de {santo} enquanto isso?',
    missao_de: 'Missão {n} de {total} · {titulo}',
    escolha_certa: 'Escolha a resposta certa',
    vf_titulo: 'Verdadeiro ou falso?',
    verdadeiro: 'Verdadeiro',
    falso: 'Falso',
    monte_frase: 'Monte a frase na ordem certa',
    verificar: 'Verificar',
    continuar: 'Continuar',
    quase: 'Quase!',
    resposta_certa: 'Resposta certa:',
    elogios: ['Muito bem!', 'Isso mesmo!', 'Perfeito!', 'Que beleza!', 'Excelente!', 'Graças a Deus, acertou!'],
    missao_concluida: 'Missão concluída!',
    de_fe: 'de Fé',
    de_primeira: 'de primeira',
    acertos: 'acertos',
    insignia_de: 'Insígnia de {santo}',
    ganhou_medalha: 'Você concluiu a trilha inteira e ganhou a <b>{medalha}</b>.',
    santidade_acabou: 'Sua Santidade acabou por agora',
    santidade_renova: 'Ela se renova sozinha, 1 a cada {intervalo} minutos — a próxima chega em {min} min.',
    ler_enquanto: 'Enquanto isso, ler a história de {santo}',
    voltar_trilhas: 'Voltar às trilhas',
    sair_titulo: 'Quer mesmo sair desta missão?',
    sair_texto: 'Se sair agora, você perde o progresso e a Fé desta missão.',
    sair_continuar: 'Continuar a missão',
    sair_sair: 'Sair da missão',
    insignias_titulo: 'Minhas medalhas',
    insignias_resumo: '{feitas} de {total} medalhas. Conclua todas as missões de um santo para ganhar a dele.',
    conquistada: 'Conquistada',
    missoes_feitas: '{feitas} de {total} missões',
    medalha_significado: 'O que esta medalha significa',
    medalha_conquistada_em: 'Conquistada em {data}',
    medalha_como_ganhar: 'Termine as {total} missões da trilha de {santo} para ganhar esta medalha.',
    ir_para_trilha: 'Ir para a trilha',
    voltar_medalhas: 'Voltar às medalhas',
    ofensiva_dias: '{n} dias de ofensiva!',
    ofensiva_um_dia: '1 dia de ofensiva!',
    ofensiva_subiu: 'O seu fogo está aceso hoje. Volte amanhã para continuar a sequência.',
    perfeita_titulo: 'Missão perfeita!',
    perfeita_texto: 'Você acertou todas as perguntas de primeira. Compartilhe com mais pessoas!',
    perfeita_postar: 'Postar na Comunidade',
    perfeita_enviar: 'Enviar para amigos',
    perfeita_agora_nao: 'Agora não',
    perfeita_postado: 'Pronto! Sua missão perfeita está na Comunidade.',
    perfeita_mensagem: 'Fiz uma missão perfeita na trilha de {santo} no Lumina Sancti! Venha aprender sobre a vida dos santos também:',
    perfeita_copiado: 'Mensagem copiada! Cole onde quiser compartilhar.',
    fechar: 'Fechar',
    erro_sem_santidade: 'Sua Santidade está se renovando. Volte daqui a pouco.',
    santidade_pouca: 'Esta missão tem {n} perguntas e cada resposta usa 1 de Santidade. Você tem {tem}. A próxima volta em {min} min.',
    erro_sem_perguntas: 'Esta missão ainda não tem perguntas para este perfil.',
    erro_abrir: 'Não foi possível abrir esta missão agora. Verifique sua internet.',
    leia_antes: 'Leia antes de começar',
    comecar: 'Começar',
    verificando: 'Verificando...',
    salvando: 'Salvando...',
    erro_conferir: 'Não foi possível conferir a resposta. Verifique sua internet e tente de novo.',
    erro_salvar_titulo: 'Não foi possível salvar agora',
    erro_salvar_texto: 'Verifique sua internet e faça a missão de novo.',
    estrelas: '{n} de 3 estrelas',
    revisao: 'Revisão da trilha',
    vida_de: 'A vida de {santo}',
    faixa_ver_perfil: 'Ver meu perfil',
    faixa_ranking: 'Ranking',
    faixa_trocar: 'Trocar perfil',
    faixa_sair_kids: 'Sair do modo infantil',
    nota_conta: 'Seu progresso fica salvo na sua conta, neste perfil.',
    convite_conta: 'Entre na sua conta para salvar seu progresso, criar perfis para a família e participar do ranking.',
    entrar_ou_criar: 'Entrar ou criar conta',
    nota_sem_conta: 'Sem conta, seu progresso fica salvo só neste aparelho.',
    nota_aparelho: 'Seu progresso fica salvo neste aparelho.',
  },
  en: {
    virtude: 'Virtue: {v}',
    conclua_trilha: 'Finish the trail of {santo} to open this one.',
    missao_rotulo: 'Mission {n}: {titulo}',
    missao_refazer: ' (completed — review)',
    revisao_de: 'Review of mission {n} · {titulo}',
    revisar_feita: 'Mission complete',
    revisar_titulo: 'Mission {n} · {titulo}',
    revisar_botao: 'Review',
    revisar_fe: '+{n} Faith',
    missao_bloqueada: ' (locked)',
    comecar_balao: 'Start',
    continuar_titulo: 'Pick up where you left off',
    continuar_botao: 'Continue',
    continuar_sub: '{santo} · Mission {n} of {total}',
    tudo_feito_titulo: 'You finished every trail!',
    tudo_feito_sub: 'You can redo missions to earn more Faith.',
    resumo_trilhas: '{feitas} of {total} missions · {medalhas} of {totalMedalhas} medals',
    ver_missoes: 'See missions',
    esconder_missoes: 'Hide missions',
    medalha_de: 'Medal of {m}',
    insignia_da_trilha: 'Trail badge',
    ler_historia: 'Read the story →',
    fe: 'Faith',
    ofensiva: 'Streak',
    santidade: 'Holiness',
    conclua_missao: 'Finish the previous mission to unlock this one.',
    santidade_renovando: 'Your Holiness is being renewed — the next point arrives in {min} min. How about reading the story of {santo} in the meantime?',
    missao_de: 'Mission {n} of {total} · {titulo}',
    escolha_certa: 'Choose the right answer',
    vf_titulo: 'True or false?',
    verdadeiro: 'True',
    falso: 'False',
    monte_frase: 'Put the sentence in the right order',
    verificar: 'Check',
    continuar: 'Continue',
    quase: 'Almost!',
    resposta_certa: 'Right answer:',
    elogios: ['Well done!', "That's right!", 'Perfect!', 'Beautiful!', 'Excellent!', 'Thanks be to God, you got it!'],
    missao_concluida: 'Mission complete!',
    de_fe: 'Faith',
    de_primeira: 'on the first try',
    acertos: 'correct',
    insignia_de: 'Badge of {santo}',
    ganhou_medalha: 'You finished the whole trail and won the <b>{medalha}</b>.',
    santidade_acabou: 'Your Holiness has run out for now',
    santidade_renova: 'It renews by itself, 1 point every {intervalo} minutes — the next one arrives in {min} min.',
    ler_enquanto: 'Meanwhile, read the story of {santo}',
    voltar_trilhas: 'Back to the trails',
    sair_titulo: 'Do you really want to leave this mission?',
    sair_texto: 'If you leave now, you lose the progress and the Faith from this mission.',
    sair_continuar: 'Keep going',
    sair_sair: 'Leave the mission',
    insignias_titulo: 'My medals',
    insignias_resumo: '{feitas} of {total} medals. Finish all the missions of a saint to earn that medal.',
    conquistada: 'Earned',
    missoes_feitas: '{feitas} of {total} missions',
    medalha_significado: 'What this medal means',
    medalha_conquistada_em: 'Earned on {data}',
    medalha_como_ganhar: 'Finish the {total} missions of the {santo} trail to earn this medal.',
    ir_para_trilha: 'Go to the trail',
    voltar_medalhas: 'Back to medals',
    ofensiva_dias: '{n}-day streak!',
    ofensiva_um_dia: '1-day streak!',
    ofensiva_subiu: 'Your fire is lit today. Come back tomorrow to keep your streak going.',
    perfeita_titulo: 'Perfect mission!',
    perfeita_texto: 'You got every question right on the first try. Share it with more people!',
    perfeita_postar: 'Post in the Community',
    perfeita_enviar: 'Send to friends',
    perfeita_agora_nao: 'Not now',
    perfeita_postado: 'Done! Your perfect mission is in the Community.',
    perfeita_mensagem: 'I completed a perfect mission on the {santo} trail in Lumina Sancti! Come learn about the lives of the saints too:',
    perfeita_copiado: 'Message copied! Paste it wherever you want to share.',
    fechar: 'Close',
    erro_sem_santidade: 'Your Holiness is being renewed. Come back in a little while.',
    santidade_pouca: 'This mission has {n} questions and each answer uses 1 Holiness. You have {tem}. The next one comes back in {min} min.',
    erro_sem_perguntas: 'This mission does not have questions for this profile yet.',
    erro_abrir: 'This mission could not be opened right now. Check your internet connection.',
    leia_antes: 'Read before you start',
    comecar: 'Start',
    verificando: 'Checking...',
    salvando: 'Saving...',
    erro_conferir: 'The answer could not be checked. Check your internet connection and try again.',
    erro_salvar_titulo: 'Could not save right now',
    erro_salvar_texto: 'Check your internet connection and do the mission again.',
    estrelas: '{n} of 3 stars',
    revisao: 'Trail review',
    vida_de: 'The life of {santo}',
    faixa_ver_perfil: 'See my profile',
    faixa_ranking: 'Ranking',
    faixa_trocar: 'Switch profile',
    faixa_sair_kids: 'Leave kids mode',
    nota_conta: 'Your progress is saved in your account, in this profile.',
    convite_conta: 'Sign in to save your progress, create profiles for your family and join the ranking.',
    entrar_ou_criar: 'Sign in or create an account',
    nota_sem_conta: 'Without an account, your progress is saved only on this device.',
    nota_aparelho: 'Your progress is saved on this device.',
  },
  es: {
    virtude: 'Virtud: {v}',
    conclua_trilha: 'Termina el sendero de {santo} para abrir este.',
    missao_rotulo: 'Misión {n}: {titulo}',
    missao_refazer: ' (completada — repasar)',
    revisao_de: 'Repaso de la misión {n} · {titulo}',
    revisar_feita: 'Misión cumplida',
    revisar_titulo: 'Misión {n} · {titulo}',
    revisar_botao: 'Repasar',
    revisar_fe: '+{n} Fe',
    missao_bloqueada: ' (bloqueada)',
    comecar_balao: 'Empezar',
    continuar_titulo: 'Sigue donde lo dejaste',
    continuar_botao: 'Continuar',
    continuar_sub: '{santo} · Misión {n} de {total}',
    tudo_feito_titulo: '¡Terminaste todas las rutas!',
    tudo_feito_sub: 'Puedes repetir las misiones para ganar más Fe.',
    resumo_trilhas: '{feitas} de {total} misiones · {medalhas} de {totalMedalhas} medallas',
    ver_missoes: 'Ver misiones',
    esconder_missoes: 'Ocultar misiones',
    medalha_de: 'Medalla de {m}',
    insignia_da_trilha: 'Insignia del sendero',
    ler_historia: 'Leer la historia →',
    fe: 'Fe',
    ofensiva: 'Racha',
    santidade: 'Santidad',
    conclua_missao: 'Termina la misión anterior para desbloquear esta.',
    santidade_renovando: 'Tu Santidad se está renovando — el próximo punto llega en {min} min. ¿Qué tal leer la historia de {santo} mientras tanto?',
    missao_de: 'Misión {n} de {total} · {titulo}',
    escolha_certa: 'Elige la respuesta correcta',
    vf_titulo: '¿Verdadero o falso?',
    verdadeiro: 'Verdadero',
    falso: 'Falso',
    monte_frase: 'Ordena la frase correctamente',
    verificar: 'Comprobar',
    continuar: 'Continuar',
    quase: '¡Casi!',
    resposta_certa: 'Respuesta correcta:',
    elogios: ['¡Muy bien!', '¡Eso es!', '¡Perfecto!', '¡Qué belleza!', '¡Excelente!', '¡Gracias a Dios, acertaste!'],
    missao_concluida: '¡Misión cumplida!',
    de_fe: 'de Fe',
    de_primeira: 'a la primera',
    acertos: 'aciertos',
    insignia_de: 'Insignia de {santo}',
    ganhou_medalha: 'Terminaste todo el sendero y ganaste la <b>{medalha}</b>.',
    santidade_acabou: 'Tu Santidad se acabó por ahora',
    santidade_renova: 'Se renueva sola, 1 punto cada {intervalo} minutos — el próximo llega en {min} min.',
    ler_enquanto: 'Mientras tanto, leer la historia de {santo}',
    voltar_trilhas: 'Volver a los senderos',
    sair_titulo: '¿De verdad quieres salir de esta misión?',
    sair_texto: 'Si sales ahora, pierdes el progreso y la Fe de esta misión.',
    sair_continuar: 'Seguir con la misión',
    sair_sair: 'Salir de la misión',
    insignias_titulo: 'Mis medallas',
    insignias_resumo: '{feitas} de {total} medallas. Termina todas las misiones de un santo para ganar su medalla.',
    conquistada: 'Conseguida',
    missoes_feitas: '{feitas} de {total} misiones',
    medalha_significado: 'Lo que significa esta medalla',
    medalha_conquistada_em: 'Conseguida el {data}',
    medalha_como_ganhar: 'Termina las {total} misiones del sendero de {santo} para ganar esta medalla.',
    ir_para_trilha: 'Ir al sendero',
    voltar_medalhas: 'Volver a las medallas',
    ofensiva_dias: '¡{n} días de racha!',
    ofensiva_um_dia: '¡1 día de racha!',
    ofensiva_subiu: 'Tu fuego está encendido hoy. Vuelve mañana para seguir la racha.',
    perfeita_titulo: '¡Misión perfecta!',
    perfeita_texto: 'Acertaste todas las preguntas a la primera. ¡Compártelo con más personas!',
    perfeita_postar: 'Publicar en la Comunidad',
    perfeita_enviar: 'Enviar a amigos',
    perfeita_agora_nao: 'Ahora no',
    perfeita_postado: '¡Listo! Tu misión perfecta está en la Comunidad.',
    perfeita_mensagem: '¡Hice una misión perfecta en el sendero de {santo} en Lumina Sancti! Ven a aprender sobre la vida de los santos tú también:',
    perfeita_copiado: '¡Mensaje copiado! Pégalo donde quieras compartir.',
    fechar: 'Cerrar',
    erro_sem_santidade: 'Tu Santidad se está renovando. Vuelve dentro de un rato.',
    santidade_pouca: 'Esta misión tiene {n} preguntas y cada respuesta usa 1 de Santidad. Tienes {tem}. La próxima vuelve en {min} min.',
    erro_sem_perguntas: 'Esta misión todavía no tiene preguntas para este perfil.',
    erro_abrir: 'No se pudo abrir esta misión ahora. Revisa tu conexión a internet.',
    leia_antes: 'Lee antes de empezar',
    comecar: 'Empezar',
    verificando: 'Comprobando...',
    salvando: 'Guardando...',
    erro_conferir: 'No se pudo comprobar la respuesta. Revisa tu conexión e inténtalo de nuevo.',
    erro_salvar_titulo: 'No se pudo guardar ahora',
    erro_salvar_texto: 'Revisa tu conexión y haz la misión de nuevo.',
    estrelas: '{n} de 3 estrellas',
    revisao: 'Repaso del sendero',
    vida_de: 'La vida de {santo}',
    faixa_ver_perfil: 'Ver mi perfil',
    faixa_ranking: 'Ranking',
    faixa_trocar: 'Cambiar perfil',
    faixa_sair_kids: 'Salir del modo infantil',
    nota_conta: 'Tu progreso se guarda en tu cuenta, en este perfil.',
    convite_conta: 'Entra en tu cuenta para guardar tu progreso, crear perfiles para la familia y participar en el ranking.',
    entrar_ou_criar: 'Entrar o crear cuenta',
    nota_sem_conta: 'Sin cuenta, tu progreso se guarda solo en este dispositivo.',
    nota_aparelho: 'Tu progreso se guarda en este dispositivo.',
  },
};

function idiomaDasTrilhas() {
  return typeof idiomaAtual !== 'undefined' && TEXTOS_TRILHAS[idiomaAtual] ? idiomaAtual : 'pt';
}

function tt(chave, valores, idioma) {
  const dicionario = TEXTOS_TRILHAS[idioma || idiomaDasTrilhas()] || TEXTOS_TRILHAS.pt;
  const texto = dicionario[chave] !== undefined ? dicionario[chave] : TEXTOS_TRILHAS.pt[chave];
  if (typeof texto !== 'string' || !valores) return texto;
  return texto.replace(/\{(\w+)\}/g, (marca, nome) => (valores[nome] !== undefined ? valores[nome] : marca));
}

function nomeDaMedalha(trilha) {
  return trilha.medalhaCompleta || tt('medalha_de', { m: trilha.medalha });
}

function variaveisDeCorDaTrilha(trilha) {
  const cor = typeof corDaTrilha === 'function' ? corDaTrilha(trilha) : '#34d399';
  const rgb = [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16)).join(', ');
  const clara = typeof misturarCor === 'function' ? misturarCor(cor, '#ffffff', 0.38) : cor;
  const escura = typeof misturarCor === 'function' ? misturarCor(cor, '#000000', 0.42) : cor;
  return `--cor-santo:${cor};--cor-santo-rgb:${rgb};--cor-santo-clara:${clara};--cor-santo-escura:${escura}`;
}

function desenhoDaMedalha(trilha, conquistada, classe) {
  if (typeof medalhaSvg !== 'function') return icone(conquistada ? 'medalha' : 'cadeado');
  return medalhaSvg(trilha, { conquistada, classe: classe || '', titulo: conquistada ? nomeDaMedalha(trilha) : trilha.medalha });
}

function medalhaGrandeAnimada(trilha) {
  return `
    <div class="medalha-palco conquistada" style="${variaveisDeCorDaTrilha(trilha)}">
      <span class="medalha-raios" aria-hidden="true"></span>
      <span class="medalha-faiscas" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      ${desenhoDaMedalha(trilha, true, 'medalha-grande medalha-entrada')}
    </div>`;
}

function dataDaMedalha(iso) {
  const data = new Date(iso);
  if (!iso || Number.isNaN(data.getTime())) return '';
  const local = { en: 'en-US', es: 'es-ES' }[idiomaDasTrilhas()] || 'pt-BR';
  return data.toLocaleDateString(local, { day: 'numeric', month: 'long', year: 'numeric' });
}

function renderizarVitrineDeMedalhas(trilhas, estado) {
  const vitrine = document.getElementById('trilhas-vitrine');
  const conta = document.getElementById('trilhas-medalhas-conta');
  if (!vitrine) return;
  const lista = trilhas.map((trilha) => ({ trilha, tem: trilhaConcluida(trilha, estado) }));
  const ganhas = lista.filter((item) => item.tem).length;
  if (conta) conta.textContent = `${ganhas}/${trilhas.length}`;
  lista.sort((a, b) => Number(b.tem) - Number(a.tem));
  vitrine.innerHTML = lista.map(({ trilha, tem }) => `
    <button type="button" class="vitrine-medalha${tem ? ' conquistada' : ''}" data-medalha="${trilha.slug}" title="${tem ? nomeDaMedalha(trilha) : trilha.medalha} · ${trilha.santo}" aria-label="${tem ? nomeDaMedalha(trilha) : trilha.medalha}">
      ${desenhoDaMedalha(trilha, tem)}
    </button>`).join('');
  vitrine.querySelectorAll('[data-medalha]').forEach((botao) => {
    botao.addEventListener('click', () => abrirInsignias(botao.dataset.medalha));
  });
}

let contadorDeChamas = 0;

function htmlDaOfensivaAcesa(dias) {
  const n = Math.max(1, Number(dias) || 1);
  const id = `chama-fim-${++contadorDeChamas}`;
  const fagulhas = Array.from({ length: 9 }, (_, i) => `<i style="--x:${(i - 4) * 9}px;--d:${(i * 0.23).toFixed(2)}s"></i>`).join('');
  return `
    <div class="licao-ofensiva" role="status">
      <div class="licao-ofensiva-fogo" aria-hidden="true">
        <span class="licao-ofensiva-brilho"></span>
        <span class="licao-ofensiva-fagulhas">${fagulhas}</span>
        <svg class="licao-ofensiva-chama" viewBox="0 0 64 80">
          <defs>
            <linearGradient id="${id}-fora" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde047"/><stop offset="0.55" stop-color="#fb923c"/><stop offset="1" stop-color="#dc2626"/></linearGradient>
            <linearGradient id="${id}-dentro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbeb"/><stop offset="1" stop-color="#fde047"/></linearGradient>
          </defs>
          <path class="chama-fora" d="M32 2C36 16 55 26 55 49C55 65 45 77 32 77C19 77 9 65 9 49C9 38 14 31 20 26C20 34 24 39 28 39C26 26 26 14 32 2Z" fill="url(#${id}-fora)"/>
          <path class="chama-dentro" d="M32 38C35 47 44 51 44 61C44 69 39 75 32 75C25 75 20 69 20 61C20 56 23 52 26 50C27 55 29 57 31 57C30 51 30 44 32 38Z" fill="url(#${id}-dentro)"/>
        </svg>
      </div>
      <strong class="licao-ofensiva-numero" data-para="${n}">${Math.max(0, n - 1)}</strong>
      <span class="licao-ofensiva-texto">${n === 1 ? tt('ofensiva_um_dia') : tt('ofensiva_dias', { n })}</span>
      <small class="licao-ofensiva-explica">${tt('ofensiva_subiu')}</small>
    </div>`;
}

function animarOfensivaAcesa(lugar) {
  const numero = lugar && lugar.querySelector('.licao-ofensiva-numero');
  if (!numero) return;
  setTimeout(() => {
    if (!numero.isConnected) return;
    numero.textContent = numero.dataset.para;
    numero.classList.add('subiu');
  }, 900);
}

function expandirEmMissoes(trilha, idioma) {
  const missoes = [];
  const revisao = [];
  trilha.licoes.forEach((capitulo) => {
    const atividades = capitulo.conteudo;
    for (let parte = 0; parte < 3; parte++) {
      const trecho = atividades.slice(parte * 3, parte * 3 + 3);
      if (trecho.length === 0) continue;
      missoes.push({
        slug: `${trilha.slug}-m${missoes.length + 1}`,
        titulo: `${capitulo.titulo} · ${parte + 1}`,
        conteudo: trecho,
      });
    }
    revisao.push(...atividades.slice(9));
  });
  if (revisao.length > 0) {
    missoes.push({ slug: `${trilha.slug}-m${missoes.length + 1}`, titulo: tt('revisao', null, idioma || 'pt'), conteudo: revisao });
  }
  return Object.assign({}, trilha, { licoes: missoes });
}

function traducaoDaTrilha(slug, idioma) {
  if (!idioma || idioma === 'pt' || typeof window === 'undefined') return null;
  const todas = window.TRILHAS_TRADUZIDAS && window.TRILHAS_TRADUZIDAS[idioma];
  return todas ? todas[slug] || null : null;
}

function juntarAtividadeTraduzida(original, traduzida) {
  if (!traduzida || traduzida.tipo !== original.tipo) return original;
  const junta = Object.assign({}, original, {
    enunciado: traduzida.enunciado || original.enunciado,
    explicacao: traduzida.explicacao || original.explicacao,
  });
  if (original.tipo === 'multipla') {
    if (!Array.isArray(traduzida.opcoes) || traduzida.opcoes.length !== original.opcoes.length) return original;
    junta.opcoes = traduzida.opcoes;
  }
  if (original.tipo === 'ordenar') {
    if (!Array.isArray(traduzida.blocos) || traduzida.blocos.length !== original.blocos.length) return original;
    junta.blocos = traduzida.blocos;
  }
  return junta;
}

function juntarListaTraduzida(originais, traduzidas) {
  if (!Array.isArray(traduzidas) || traduzidas.length !== originais.length) return originais;
  return originais.map((atividade, i) => juntarAtividadeTraduzida(atividade, traduzidas[i]));
}

function atividadesKidsDoCapitulo(capitulo, idioma, conteudoAdulto) {
  const todas = typeof window !== 'undefined' ? window.ATIVIDADES_KIDS : null;
  const kids = todas ? todas[capitulo.slug] : null;
  if (!Array.isArray(kids) || kids.length === 0) return conteudoAdulto;
  const traducoes = idioma !== 'pt' && typeof window !== 'undefined' && window.ATIVIDADES_KIDS_TRADUZIDAS
    ? (window.ATIVIDADES_KIDS_TRADUZIDAS[idioma] || {})[capitulo.slug]
    : null;
  return juntarListaTraduzida(kids, traducoes);
}

function montarTrilha(original, idioma, kids) {
  const traducao = traducaoDaTrilha(original.slug, idioma);
  const capitulos = original.licoes.map((capitulo) => {
    const capituloTraduzido = traducao && traducao.licoes ? traducao.licoes[capitulo.slug] : null;
    const adulto = juntarListaTraduzida(capitulo.conteudo, capituloTraduzido && capituloTraduzido.conteudo);
    return {
      slug: capitulo.slug,
      titulo: (capituloTraduzido && capituloTraduzido.titulo) || capitulo.titulo,
      conteudo: kids ? atividadesKidsDoCapitulo(capitulo, idioma, adulto) : adulto,
    };
  });
  const montada = Object.assign({}, original, {
    santo: (traducao && traducao.santo) || original.santo,
    titulo: (traducao && traducao.titulo) || original.titulo,
    descricao: (traducao && traducao.descricao) || original.descricao,
    medalha: (traducao && traducao.medalha) || original.medalha,
    virtude: (traducao && traducao.virtude) || original.virtude,
    medalhaCompleta: (traducao && traducao.medalhaCompleta) || null,
    santoId: BIOGRAFIA_DA_TRILHA[original.slug] || null,
    licoes: capitulos,
  });
  return expandirEmMissoes(montada, idioma);
}

const TRILHAS_SECRETAS = ['santo-jose', 'jose'];
TRILHAS_ORIGINAIS.sort((a, b) => Number(TRILHAS_SECRETAS.includes(a.slug)) - Number(TRILHAS_SECRETAS.includes(b.slug)));

function trilhaSecreta(trilha) {
  return TRILHAS_SECRETAS.includes(trilha.slug) || trilha.santoId === 'jose';
}

const TRILHAS = TRILHAS_ORIGINAIS.map((trilha) => montarTrilha(trilha, 'pt', false));

let cacheDeTrilhasLocais = {};

function perfilDeCrianca() {
  return typeof document !== 'undefined' && !!document.body && !!document.body.classList
    && document.body.classList.contains('modo-kids');
}

function conteudoKidsPronto(idioma) {
  if (typeof window === 'undefined' || !window.ATIVIDADES_KIDS) return false;
  if (idioma === 'pt') return true;
  return !!(window.ATIVIDADES_KIDS_TRADUZIDAS && window.ATIVIDADES_KIDS_TRADUZIDAS[idioma]);
}

function trilhasLocais() {
  const idioma = idiomaDasTrilhas();
  const kids = perfilDeCrianca() && typeof window !== 'undefined' && !!window.ATIVIDADES_KIDS;
  const chave = `${idioma}${kids ? '-kids' : ''}`;
  if (!cacheDeTrilhasLocais[chave]) {
    cacheDeTrilhasLocais[chave] = idioma === 'pt' && !kids
      ? TRILHAS
      : TRILHAS_ORIGINAIS.map((trilha) => montarTrilha(trilha, idioma, kids));
  }
  return cacheDeTrilhasLocais[chave];
}

const arquivosDasTrilhas = {};

function carregarArquivoDasTrilhas(nome) {
  if (arquivosDasTrilhas[nome]) return arquivosDasTrilhas[nome];
  arquivosDasTrilhas[nome] = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = nome;
    script.onload = () => {
      cacheDeTrilhasLocais = {};
      idiomaDasTrilhasDoServidor = null;
      resolve(true);
    };
    script.onerror = () => {
      delete arquivosDasTrilhas[nome];
      resolve(false);
    };
    (document.head || document.body).appendChild(script);
  });
  return arquivosDasTrilhas[nome];
}

function carregarTraducoesDasTrilhas(codigo) {
  const arquivos = [];
  if (codigo === 'en' || codigo === 'es') {
    arquivos.push(`trilhas-${codigo}.js`);
    if (perfilDeCrianca() && !modoConta()) arquivos.push(`trilhas-kids-${codigo}.js`);
  }
  return Promise.all(arquivos.map(carregarArquivoDasTrilhas));
}

function carregarAtividadesKids() {
  const idioma = idiomaDasTrilhas();
  const arquivos = ['trilhas-kids.js'];
  if (idioma !== 'pt') arquivos.push(`trilhas-kids-${idioma}.js`);
  return Promise.all(arquivos.map(carregarArquivoDasTrilhas));
}

function aoMudarIdiomaDasTrilhas() {
  const mapa = document.getElementById('view-trilhas');
  if (mapa && mapa.style.display === 'block') renderizarTrilhas();
}

let dadosDasTrilhasDoServidor = null;
let trilhasDoServidor = null;
let idiomaDasTrilhasDoServidor = null;

const TRILHAS_EXTRAS_DO_APP = {
  'carlo-acutis': {
    pt: {
      virtude: 'Amor à Eucaristia',
      medalha: 'Eucaristia',
      descricao: 'O jovem que chamava a Eucaristia de sua autoestrada para o Céu.',
    },
    en: {
      virtude: 'Love for the Eucharist',
      medalha: 'Eucharist',
      medalhaCompleta: 'Medal of the Eucharist',
      descricao: 'The young man who called the Eucharist his highway to Heaven.',
    },
    es: {
      virtude: 'Amor a la Eucaristía',
      medalha: 'Eucaristía',
      medalhaCompleta: 'Medalla de la Eucaristía',
      descricao: 'El joven que llamaba a la Eucaristía su autopista hacia el Cielo.',
    },
  },
  'historia-igreja': {
    pt: {
      virtude: 'Amor à Igreja',
      medalha: 'Igreja',
      descricao: 'De Pentecostes até hoje: a família de Jesus pelo mundo.',
    },
    en: {
      virtude: 'Love for the Church',
      medalha: 'Church',
      medalhaCompleta: 'Medal of the Church',
      descricao: 'From Pentecost to today: the family of Jesus around the world.',
    },
    es: {
      virtude: 'Amor a la Iglesia',
      medalha: 'Iglesia',
      medalhaCompleta: 'Medalla de la Iglesia',
      descricao: 'De Pentecostés hasta hoy: la familia de Jesús por el mundo.',
    },
  },
  'miguel': {
    pt: {
      virtude: 'Coragem',
      medalha: 'Coragem',
      descricao: 'O arcanjo que pergunta: quem é como Deus?',
    },
    en: {
      virtude: 'Courage',
      medalha: 'Courage',
      medalhaCompleta: 'Medal of Courage',
      descricao: 'The archangel who asks: who is like God?',
    },
    es: {
      virtude: 'Valentía',
      medalha: 'Valentía',
      medalhaCompleta: 'Medalla de la Valentía',
      descricao: 'El arcángel que pregunta: ¿quién como Dios?',
    },
  },
  'pedro-paulo-apostolos': {
    pt: {
      virtude: 'Fidelidade',
      medalha: 'Fidelidade',
      descricao: 'O pescador e o perseguidor que se tornaram colunas da Igreja.',
    },
    en: {
      virtude: 'Faithfulness',
      medalha: 'Faithfulness',
      medalhaCompleta: 'Medal of Faithfulness',
      descricao: 'The fisherman and the persecutor who became pillars of the Church.',
    },
    es: {
      virtude: 'Fidelidad',
      medalha: 'Fidelidad',
      medalhaCompleta: 'Medalla de la Fidelidad',
      descricao: 'El pescador y el perseguidor que fueron columnas de la Iglesia.',
    },
  },
  'agostinho': {
    pt: {
      virtude: 'Busca da verdade',
      medalha: 'Verdade',
      descricao: 'O coração inquieto que procurou a verdade e encontrou Deus.',
    },
    en: {
      virtude: 'Search for truth',
      medalha: 'Truth',
      medalhaCompleta: 'Medal of Truth',
      descricao: 'The restless heart that sought the truth and found God.',
    },
    es: {
      virtude: 'Búsqueda de la verdad',
      medalha: 'Verdad',
      medalhaCompleta: 'Medalla de la Verdad',
      descricao: 'El corazón inquieto que buscó la verdad y encontró a Dios.',
    },
  },
  'jorge': {
    pt: {
      virtude: 'Bravura',
      medalha: 'Bravura',
      descricao: 'O soldado mártir que mostra que o bem vence o mal.',
    },
    en: {
      virtude: 'Bravery',
      medalha: 'Bravery',
      medalhaCompleta: 'Medal of Bravery',
      descricao: 'The soldier martyr who shows that good defeats evil.',
    },
    es: {
      virtude: 'Bravura',
      medalha: 'Bravura',
      medalhaCompleta: 'Medalla de la Bravura',
      descricao: 'El soldado mártir que muestra que el bien vence al mal.',
    },
  },
  'frei-galvao': {
    pt: {
      virtude: 'Paz e caridade',
      medalha: 'Caridade',
      descricao: 'O primeiro santo nascido no Brasil, homem de paz e de caridade.',
    },
    en: {
      virtude: 'Peace and charity',
      medalha: 'Charity',
      medalhaCompleta: 'Medal of Charity',
      descricao: 'The first saint born in Brazil, a man of peace and charity.',
    },
    es: {
      virtude: 'Paz y caridad',
      medalha: 'Caridad',
      medalhaCompleta: 'Medalla de la Caridad',
      descricao: 'El primer santo nacido en Brasil, hombre de paz y caridad.',
    },
  },
  'cecilia': {
    pt: {
      virtude: 'Louvor',
      medalha: 'Louvor',
      descricao: 'A mártir que cantava a Deus no coração, padroeira da música.',
    },
    en: {
      virtude: 'Praise',
      medalha: 'Praise',
      medalhaCompleta: 'Medal of Praise',
      descricao: 'The martyr who sang to God in her heart, patroness of music.',
    },
    es: {
      virtude: 'Alabanza',
      medalha: 'Alabanza',
      medalhaCompleta: 'Medalla de la Alabanza',
      descricao: 'La mártir que cantaba a Dios en el corazón, patrona de la música.',
    },
  },
  'santa-luzia': {
    pt: {
      virtude: 'Luz',
      medalha: 'Luz',
      descricao: 'A jovem de Siracusa que levou a luz de Cristo até o fim.',
    },
    en: {
      virtude: 'Light',
      medalha: 'Light',
      medalhaCompleta: 'Medal of Light',
      descricao: 'The young woman of Syracuse who carried the light of Christ to the end.',
    },
    es: {
      virtude: 'Luz',
      medalha: 'Luz',
      medalhaCompleta: 'Medalla de la Luz',
      descricao: 'La joven de Siracusa que llevó la luz de Cristo hasta el final.',
    },
  },
  'tomas-aquino': {
    pt: {
      virtude: 'Sabedoria',
      medalha: 'Sabedoria',
      descricao: 'O mestre que mostrou que fé e razão caminham juntas.',
    },
    en: {
      virtude: 'Wisdom',
      medalha: 'Wisdom',
      medalhaCompleta: 'Medal of Wisdom',
      descricao: 'The teacher who showed that faith and reason walk together.',
    },
    es: {
      virtude: 'Sabiduría',
      medalha: 'Sabiduría',
      medalhaCompleta: 'Medalla de la Sabiduría',
      descricao: 'El maestro que mostró que la fe y la razón caminan juntas.',
    },
  },
  'jose-anchieta': {
    pt: {
      virtude: 'Missão',
      medalha: 'Missão',
      descricao: 'O Apóstolo do Brasil, que aprendeu a língua do povo para anunciar Jesus.',
    },
    en: {
      virtude: 'Mission',
      medalha: 'Mission',
      medalhaCompleta: 'Medal of Mission',
      descricao: 'The Apostle of Brazil, who learned the people\'s language to proclaim Jesus.',
    },
    es: {
      virtude: 'Misión',
      medalha: 'Misión',
      medalhaCompleta: 'Medalla de la Misión',
      descricao: 'El Apóstol de Brasil, que aprendió la lengua del pueblo para anunciar a Jesús.',
    },
  },
  "joao-maria-vianney": {"pt": {"virtude": "Zelo pelas almas", "medalha": "Confissão", "descricao": "O humilde padre de Ars, que passava o dia perdoando em nome de Jesus."}, "en": {"virtude": "Zeal for souls", "medalha": "Confession", "medalhaCompleta": "Medal of Confession", "descricao": "The humble priest of Ars, who spent his days forgiving in the name of Jesus."}, "es": {"virtude": "Celo por las almas", "medalha": "la Confesión", "medalhaCompleta": "Medalla de la Confesión", "descricao": "El humilde cura de Ars, que pasaba el día perdonando en nombre de Jesús."}},
  "inacio-loyola": {"pt": {"virtude": "Discernimento", "medalha": "Discernimento", "descricao": "O soldado ferido que aprendeu a buscar a maior glória de Deus."}, "en": {"virtude": "Discernment", "medalha": "Discernment", "medalhaCompleta": "Medal of Discernment", "descricao": "The wounded soldier who learned to seek the greater glory of God."}, "es": {"virtude": "Discernimiento", "medalha": "Discernimiento", "medalhaCompleta": "Medalla de Discernimiento", "descricao": "El soldado herido que aprendió a buscar la mayor gloria de Dios."}},
  "francisco-xavier": {"pt": {"virtude": "Espírito missionário", "medalha": "Missão", "descricao": "O missionário que levou o nome de Jesus até o outro lado do mundo."}, "en": {"virtude": "Missionary spirit", "medalha": "Mission", "medalhaCompleta": "Medal of Mission", "descricao": "The missionary who carried the name of Jesus to the other side of the world."}, "es": {"virtude": "Espíritu misionero", "medalha": "la Misión", "medalhaCompleta": "Medalla de la Misión", "descricao": "El misionero que llevó el nombre de Jesús hasta el otro lado del mundo."}},
  "joana-darc": {"pt": {"virtude": "Coragem", "medalha": "Coragem", "descricao": "A jovem que confiou em Deus e não teve medo de obedecer."}, "en": {"virtude": "Courage", "medalha": "Courage", "medalhaCompleta": "Medal of Courage", "descricao": "The young woman who trusted God and was not afraid to obey."}, "es": {"virtude": "Valentía", "medalha": "la Valentía", "medalhaCompleta": "Medalla de la Valentía", "descricao": "La joven que confió en Dios y no tuvo miedo de obedecer."}},
  "domingos-savio": {"pt": {"virtude": "Alegria", "medalha": "Alegria Santa", "descricao": "O menino de 14 anos que quis ser santo sendo alegre."}, "en": {"virtude": "Joy", "medalha": "Holy Joy", "medalhaCompleta": "Medal of Holy Joy", "descricao": "The 14-year-old boy who wanted to be a saint by being joyful."}, "es": {"virtude": "Alegría", "medalha": "la Santa Alegría", "medalhaCompleta": "Medalla de la Santa Alegría", "descricao": "El chico de 14 años que quiso ser santo estando alegre."}},
  "pastorinhos-fatima": {"pt": {"virtude": "Oração", "medalha": "Rosário", "descricao": "As crianças de Fátima, que rezaram pela paz e pela conversão."}, "en": {"virtude": "Prayer", "medalha": "Rosary", "medalhaCompleta": "Medal of Rosary", "descricao": "The children of Fatima, who prayed for peace and conversion."}, "es": {"virtude": "Oración", "medalha": "el Rosario", "medalhaCompleta": "Medalla de el Rosario", "descricao": "Los niños de Fátima, que rezaron por la paz y la conversión."}},
  "maria-goretti": {"pt": {"virtude": "Perdão", "medalha": "Perdão", "descricao": "A menina que perdoou de todo o coração."}, "en": {"virtude": "Forgiveness", "medalha": "Forgiveness", "medalhaCompleta": "Medal of Forgiveness", "descricao": "The girl who forgave with all her heart."}, "es": {"virtude": "Perdón", "medalha": "el Perdón", "medalhaCompleta": "Medalla de el Perdón", "descricao": "La niña que perdonó de todo corazón."}},
  "vicente-paulo": {"pt": {"virtude": "Caridade", "medalha": "Caridade", "descricao": "O padre que ensinou a França a cuidar dos pobres."}, "en": {"virtude": "Charity", "medalha": "Charity", "medalhaCompleta": "Medal of Charity", "descricao": "The priest who taught France to care for the poor."}, "es": {"virtude": "Caridad", "medalha": "la Caridad", "medalhaCompleta": "Medalla de la Caridad", "descricao": "El sacerdote que enseñó a Francia a cuidar de los pobres."}},
  "catarina-sena": {"pt": {"virtude": "Fortaleza", "medalha": "Verdade", "descricao": "A jovem que falava com coragem e amor até ao Papa."}, "en": {"virtude": "Fortitude", "medalha": "Truth", "medalhaCompleta": "Medal of Truth", "descricao": "The young woman who spoke with courage and love even to the Pope."}, "es": {"virtude": "Fortaleza", "medalha": "la Verdad", "medalhaCompleta": "Medalla de la Verdad", "descricao": "La joven que hablaba con valentía y amor hasta al Papa."}},
  "bernadete": {"pt": {"virtude": "Humildade", "medalha": "Humildade", "descricao": "A menina de Lourdes que contou o que viu, com simplicidade."}, "en": {"virtude": "Humility", "medalha": "Humility", "medalhaCompleta": "Medal of Humility", "descricao": "The girl from Lourdes who simply told what she saw."}, "es": {"virtude": "Humildad", "medalha": "la Humildad", "medalhaCompleta": "Medalla de la Humildad", "descricao": "La niña de Lourdes que contó con sencillez lo que vio."}},
  "sao-patricio": {"pt": {"virtude": "Perseverança", "medalha": "Irlanda", "descricao": "O jovem escravizado que voltou para levar Cristo à Irlanda."}, "en": {"virtude": "Perseverance", "medalha": "Ireland", "medalhaCompleta": "Medal of Ireland", "descricao": "The enslaved young man who returned to bring Christ to Ireland."}, "es": {"virtude": "Perseverancia", "medalha": "Irlanda", "medalhaCompleta": "Medalla de Irlanda", "descricao": "El joven esclavizado que volvió para llevar a Cristo a Irlanda."}},
  "sao-nicolau": {"pt": {"virtude": "Generosidade", "medalha": "Generosidade", "descricao": "O bispo que dava presentes em segredo."}, "en": {"virtude": "Generosity", "medalha": "Generosity", "medalhaCompleta": "Medal of Generosity", "descricao": "The bishop who gave gifts in secret."}, "es": {"virtude": "Generosidad", "medalha": "la Generosidad", "medalhaCompleta": "Medalla de la Generosidad", "descricao": "El obispo que hacía regalos en secreto."}},
  "juan-diego": {"pt": {"virtude": "Simplicidade", "medalha": "Guadalupe", "descricao": "O indígena a quem Maria falou como mãe."}, "en": {"virtude": "Simplicity", "medalha": "Guadalupe", "medalhaCompleta": "Medal of Guadalupe", "descricao": "The Indigenous man to whom Mary spoke as a mother."}, "es": {"virtude": "Sencillez", "medalha": "Guadalupe", "medalhaCompleta": "Medalla de Guadalupe", "descricao": "El indígena a quien María habló como madre."}},
  "maria-madalena": {"pt": {"virtude": "Fidelidade", "medalha": "Ressurreição", "descricao": "A discípula que viu o Ressuscitado e correu para anunciar."}, "en": {"virtude": "Faithfulness", "medalha": "Resurrection", "medalhaCompleta": "Medal of Resurrection", "descricao": "The disciple who saw the Risen Lord and ran to tell the news."}, "es": {"virtude": "Fidelidad", "medalha": "la Resurrección", "medalhaCompleta": "Medalla de la Resurrección", "descricao": "La discípula que vio al Resucitado y corrió a anunciarlo."}},
  "filipe-neri": {"pt": {"virtude": "Alegria", "medalha": "Bom Humor", "descricao": "O padre brincalhão que ensinava Roma a ser santa com alegria."}, "en": {"virtude": "Cheerfulness", "medalha": "Good Humour", "medalhaCompleta": "Medal of Good Humour", "descricao": "The playful priest who taught Rome to be holy with joy."}, "es": {"virtude": "Alegría", "medalha": "el Buen Humor", "medalhaCompleta": "Medalla de el Buen Humor", "descricao": "El sacerdote bromista que enseñaba a Roma a ser santa con alegría."}},
  "madre-paulina": {"pt": {"virtude": "Serviço", "medalha": "Serviço", "descricao": "A santa do Brasil que começou cuidando de uma doente num casebre."}, "en": {"virtude": "Service", "medalha": "Service", "medalhaCompleta": "Medal of Service", "descricao": "Brazil's saint who began by nursing a sick woman in a shack."}, "es": {"virtude": "Servicio", "medalha": "el Servicio", "medalhaCompleta": "Medalla de el Servicio", "descricao": "La santa de Brasil que empezó cuidando a una enferma en una choza."}},
  "rosa-lima": {"pt": {"virtude": "Penitência", "medalha": "Rosa", "descricao": "A primeira santa das Américas, que rezava num quartinho no jardim."}, "en": {"virtude": "Penance", "medalha": "Rose", "medalhaCompleta": "Medal of Rose", "descricao": "The first saint of the Americas, who prayed in a little room in her garden."}, "es": {"virtude": "Penitencia", "medalha": "la Rosa", "medalhaCompleta": "Medalla de la Rosa", "descricao": "La primera santa de América, que rezaba en un cuartito del jardín."}},
  "martin-porres": {"pt": {"virtude": "Humildade", "medalha": "Fraternidade", "descricao": "O irmão da vassoura, amigo dos pobres e dos animais."}, "en": {"virtude": "Humility", "medalha": "Brotherhood", "medalhaCompleta": "Medal of Brotherhood", "descricao": "The brother with the broom, friend of the poor and of animals."}, "es": {"virtude": "Humildad", "medalha": "la Fraternidad", "medalhaCompleta": "Medalla de la Fraternidad", "descricao": "El hermano de la escoba, amigo de los pobres y de los animales."}},
  "edith-stein": {"pt": {"virtude": "Busca da verdade", "medalha": "Verdade", "descricao": "A filósofa que procurou a verdade até encontrá-la na cruz."}, "en": {"virtude": "Search for truth", "medalha": "Truth", "medalhaCompleta": "Medal of Truth", "descricao": "The philosopher who sought the truth until she found it in the cross."}, "es": {"virtude": "Búsqueda de la verdad", "medalha": "la Verdad", "medalhaCompleta": "Medalla de la Verdad", "descricao": "La filósofa que buscó la verdad hasta hallarla en la cruz."}},
  "pier-giorgio": {"pt": {"virtude": "Amor aos pobres", "medalha": "Rumo ao Alto", "descricao": "O jovem montanhista que subia alto e descia até os pobres."}, "en": {"virtude": "Love for the poor", "medalha": "To the Heights", "medalhaCompleta": "Medal of To the Heights", "descricao": "The young mountaineer who climbed high and stooped to the poor."}, "es": {"virtude": "Amor a los pobres", "medalha": "Hacia lo Alto", "medalhaCompleta": "Medalla de Hacia lo Alto", "descricao": "El joven montañero que subía alto y bajaba hasta los pobres."}},
  "igreja-missa": {"pt": {"virtude": "Gratidão", "medalha": "Cálice", "descricao": "Passo a passo pela Missa, para participar entendendo."}, "en": {"virtude": "Gratitude", "medalha": "Chalice", "medalhaCompleta": "Medal of Chalice", "descricao": "Step by step through the Mass, to take part with understanding."}, "es": {"virtude": "Gratitud", "medalha": "el Cáliz", "medalhaCompleta": "Medalla de el Cáliz", "descricao": "Paso a paso por la Misa, para participar entendiendo."}},
  "igreja-sacramentos": {"pt": {"virtude": "Graça", "medalha": "Fonte", "descricao": "Os sinais pelos quais Deus age na vida do cristão."}, "en": {"virtude": "Grace", "medalha": "Spring", "medalhaCompleta": "Medal of Spring", "descricao": "The signs through which God acts in a Christian's life."}, "es": {"virtude": "Gracia", "medalha": "la Fuente", "medalhaCompleta": "Medalla de la Fuente", "descricao": "Los signos por los que Dios actúa en la vida del cristiano."}},
  "igreja-ano-liturgico": {"pt": {"virtude": "Vigilância", "medalha": "Círio", "descricao": "Os tempos, as cores e as grandes festas ao longo do ano."}, "en": {"virtude": "Watchfulness", "medalha": "Paschal Candle", "medalhaCompleta": "Medal of Paschal Candle", "descricao": "The seasons, colours and great feasts through the year."}, "es": {"virtude": "Vigilancia", "medalha": "el Cirio", "medalhaCompleta": "Medalla de el Cirio", "descricao": "Los tiempos, los colores y las grandes fiestas del año."}},
  "igreja-mandamentos": {"pt": {"virtude": "Retidão", "medalha": "Tábuas", "descricao": "O caminho do amor a Deus e ao próximo, do Sinai a Jesus."}, "en": {"virtude": "Uprightness", "medalha": "Tablets", "medalhaCompleta": "Medal of Tablets", "descricao": "The way of love of God and neighbour, from Sinai to Jesus."}, "es": {"virtude": "Rectitud", "medalha": "las Tablas", "medalhaCompleta": "Medalla de las Tablas", "descricao": "El camino del amor a Dios y al prójimo, del Sinaí a Jesús."}},
  "igreja-credo": {"pt": {"virtude": "Fé firme", "medalha": "Selo", "descricao": "O resumo da fé que a Igreja professa, frase por frase."}, "en": {"virtude": "Firm faith", "medalha": "Seal", "medalhaCompleta": "Medal of Seal", "descricao": "The summary of the faith the Church professes, line by line."}, "es": {"virtude": "Fe firme", "medalha": "el Sello", "medalhaCompleta": "Medalla de el Sello", "descricao": "El resumen de la fe que profesa la Iglesia, frase a frase."}},
  "familia-anunciacao": {"pt": {"virtude": "Sim a Deus", "medalha": "Sim", "descricao": "O anjo, a jovem de Nazaré e o sim que mudou o mundo."}, "en": {"virtude": "Yes to God", "medalha": "Yes", "medalhaCompleta": "Medal of Yes", "descricao": "The angel, the young woman of Nazareth and the yes that changed the world."}, "es": {"virtude": "Sí a Dios", "medalha": "el Sí", "medalhaCompleta": "Medalla de el Sí", "descricao": "El ángel, la joven de Nazaret y el sí que cambió el mundo."}},
  "familia-visitacao": {"pt": {"virtude": "Servir com alegria", "medalha": "Visita", "descricao": "Maria vai às pressas ajudar Isabel, e a casa se enche de alegria."}, "en": {"virtude": "Serving with joy", "medalha": "Visit", "medalhaCompleta": "Medal of Visit", "descricao": "Mary hurries to help Elizabeth, and the house fills with joy."}, "es": {"virtude": "Servir con alegría", "medalha": "la Visita", "medalhaCompleta": "Medalla de la Visita", "descricao": "María va de prisa a ayudar a Isabel y la casa se llena de alegría."}},
  "familia-jose": {"pt": {"virtude": "Fidelidade", "medalha": "Guardião", "descricao": "O homem justo que ouvia Deus em silêncio e cuidava da família."}, "en": {"virtude": "Faithfulness", "medalha": "Guardian", "medalhaCompleta": "Medal of Guardian", "descricao": "The just man who heard God in silence and cared for the family."}, "es": {"virtude": "Fidelidad", "medalha": "el Custodio", "medalhaCompleta": "Medalla de el Custodio", "descricao": "El hombre justo que escuchaba a Dios en silencio y cuidaba de la familia."}},
  "familia-belem": {"pt": {"virtude": "Simplicidade", "medalha": "Estrela", "descricao": "A viagem, a manjedoura e os pastores: o nascimento de Jesus."}, "en": {"virtude": "Simplicity", "medalha": "Star", "medalhaCompleta": "Medal of Star", "descricao": "The journey, the manger and the shepherds: the birth of Jesus."}, "es": {"virtude": "Sencillez", "medalha": "la Estrella", "medalhaCompleta": "Medalla de la Estrella", "descricao": "El viaje, el pesebre y los pastores: el nacimiento de Jesús."}},
  "familia-reis": {"pt": {"virtude": "Buscar a Deus", "medalha": "Guia", "descricao": "Os magos do Oriente, a estrela e os presentes para o menino."}, "en": {"virtude": "Seeking God", "medalha": "Guiding Star", "medalhaCompleta": "Medal of Guiding Star", "descricao": "The Magi from the East, the star and the gifts for the child."}, "es": {"virtude": "Buscar a Dios", "medalha": "la Estrella Guía", "medalhaCompleta": "Medalla de la Estrella Guía", "descricao": "Los magos de Oriente, la estrella y los regalos para el niño."}},
  "familia-templo": {"pt": {"virtude": "Entrega a Deus", "medalha": "Luz", "descricao": "Maria e José levam o menino ao Templo, onde Simeão e Ana o esperavam."}, "en": {"virtude": "Offering to God", "medalha": "Light", "medalhaCompleta": "Medal of Light", "descricao": "Mary and Joseph take the child to the Temple, where Simeon and Anna were waiting."}, "es": {"virtude": "Entrega a Dios", "medalha": "la Luz", "medalhaCompleta": "Medalla de la Luz", "descricao": "María y José llevan al niño al Templo, donde lo esperaban Simeón y Ana."}},
  "familia-egito": {"pt": {"virtude": "Confiança em Deus", "medalha": "Caminho", "descricao": "A noite da partida, a vida de refugiados e a volta para casa."}, "en": {"virtude": "Trust in God", "medalha": "Road", "medalhaCompleta": "Medal of Road", "descricao": "The night departure, life as refugees and the way home."}, "es": {"virtude": "Confianza en Dios", "medalha": "el Camino", "medalhaCompleta": "Medalla de el Camino", "descricao": "La salida de noche, la vida de refugiados y el regreso a casa."}},
  "familia-nazare": {"pt": {"virtude": "Humildade", "medalha": "Oficina", "descricao": "Os anos escondidos: casa, trabalho e oração numa cidade pequena."}, "en": {"virtude": "Humility", "medalha": "Workshop", "medalhaCompleta": "Medal of Workshop", "descricao": "The hidden years: home, work and prayer in a small town."}, "es": {"virtude": "Humildad", "medalha": "el Taller", "medalhaCompleta": "Medalla de el Taller", "descricao": "Los años ocultos: casa, trabajo y oración en un pueblo pequeño."}},
  "familia-jerusalem": {"pt": {"virtude": "Perseverança", "medalha": "Chave", "descricao": "Três dias de busca e o reencontro na casa do Pai."}, "en": {"virtude": "Perseverance", "medalha": "Key", "medalhaCompleta": "Medal of Key", "descricao": "Three days of searching and the finding in the Father's house."}, "es": {"virtude": "Perseverancia", "medalha": "la Llave", "medalhaCompleta": "Medalla de la Llave", "descricao": "Tres días de búsqueda y el reencuentro en la casa del Padre."}},
  "familia-em-casa": {"pt": {"virtude": "Amor", "medalha": "Lar", "descricao": "Rezar, perdoar e cuidar uns dos outros dentro de casa."}, "en": {"virtude": "Love", "medalha": "Home", "medalhaCompleta": "Medal of Home", "descricao": "Praying, forgiving and caring for one another at home."}, "es": {"virtude": "Amor", "medalha": "el Hogar", "medalhaCompleta": "Medalla de el Hogar", "descricao": "Rezar, perdonar y cuidarse unos a otros en casa."}},
  "jesus-quem": {"pt": {"virtude": "Fé em Jesus", "medalha": "Fé", "descricao": "Os nomes de Jesus e o que ele disse sobre si mesmo."}, "en": {"virtude": "Faith in Jesus", "medalha": "Faith", "medalhaCompleta": "Medal of Faith", "descricao": "The names of Jesus and what he said about himself."}, "es": {"virtude": "Fe en Jesús", "medalha": "la Fe", "medalhaCompleta": "Medalla de la Fe", "descricao": "Los nombres de Jesús y lo que él dijo de sí mismo."}},
  "jesus-batismo": {"pt": {"virtude": "Obediência ao Pai", "medalha": "Jordão", "descricao": "Do rio Jordão ao deserto: o começo da missão de Jesus."}, "en": {"virtude": "Obedience to the Father", "medalha": "Jordan", "medalhaCompleta": "Medal of Jordan", "descricao": "From the Jordan to the desert: the start of Jesus' mission."}, "es": {"virtude": "Obediencia al Padre", "medalha": "el Jordán", "medalhaCompleta": "Medalla de el Jordán", "descricao": "Del Jordán al desierto: el comienzo de la misión de Jesús."}},
  "jesus-apostolos": {"pt": {"virtude": "Amizade com Cristo", "medalha": "Rede", "descricao": "Os Doze Apóstolos: quem eram e para que foram chamados."}, "en": {"virtude": "Friendship with Christ", "medalha": "Net", "medalhaCompleta": "Medal of Net", "descricao": "The Twelve Apostles: who they were and why they were called."}, "es": {"virtude": "Amistad con Cristo", "medalha": "la Red", "medalhaCompleta": "Medalla de la Red", "descricao": "Los Doce Apóstoles: quiénes eran y para qué fueron llamados."}},
  "jesus-sermao": {"pt": {"virtude": "Coração puro", "medalha": "Montanha", "descricao": "As bem-aventuranças e o jeito de viver que Jesus ensinou."}, "en": {"virtude": "A pure heart", "medalha": "Mountain", "medalhaCompleta": "Medal of Mountain", "descricao": "The Beatitudes and the way of life Jesus taught."}, "es": {"virtude": "Corazón limpio", "medalha": "la Montaña", "medalhaCompleta": "Medalla de la Montaña", "descricao": "Las bienaventuranzas y la forma de vivir que Jesús enseñó."}},
  "jesus-parabolas": {"pt": {"virtude": "Ouvir com o coração", "medalha": "Semente", "descricao": "As histórias que Jesus contava para falar do Reino de Deus."}, "en": {"virtude": "Listening with the heart", "medalha": "Seed", "medalhaCompleta": "Medal of Seed", "descricao": "The stories Jesus told to speak of God's Kingdom."}, "es": {"virtude": "Escuchar con el corazón", "medalha": "la Semilla", "medalhaCompleta": "Medalla de la Semilla", "descricao": "Las historias que contaba Jesús para hablar del Reino de Dios."}},
  "jesus-milagres": {"pt": {"virtude": "Confiança", "medalha": "Caná", "descricao": "Os sinais que Jesus fez para curar, alimentar e dar vida."}, "en": {"virtude": "Trust", "medalha": "Cana", "medalhaCompleta": "Medal of Cana", "descricao": "The signs Jesus worked to heal, feed and give life."}, "es": {"virtude": "Confianza", "medalha": "Caná", "medalhaCompleta": "Medalla de Caná", "descricao": "Los signos que Jesús hizo para curar, alimentar y dar vida."}},
  "jesus-oracao": {"pt": {"virtude": "Vida de oração", "medalha": "Oração", "descricao": "O Pai-Nosso e o jeito como Jesus falava com o Pai."}, "en": {"virtude": "A life of prayer", "medalha": "Prayer", "medalhaCompleta": "Medal of Prayer", "descricao": "The Our Father and the way Jesus spoke to the Father."}, "es": {"virtude": "Vida de oración", "medalha": "la Oración", "medalhaCompleta": "Medalla de la Oración", "descricao": "El Padrenuestro y la forma en que Jesús hablaba con el Padre."}},
  "jesus-eucaristia": {"pt": {"virtude": "Amor que se doa", "medalha": "Pão da Vida", "descricao": "De Ramos a Emaús: como Jesus quis ficar conosco no pão."}, "en": {"virtude": "Self-giving love", "medalha": "Bread of Life", "medalhaCompleta": "Medal of Bread of Life", "descricao": "From Palm Sunday to Emmaus: how Jesus chose to stay with us in the bread."}, "es": {"virtude": "Amor que se entrega", "medalha": "el Pan de Vida", "medalhaCompleta": "Medalla de el Pan de Vida", "descricao": "De Ramos a Emaús: cómo quiso Jesús quedarse con nosotros en el pan."}},
  "jesus-paixao": {"pt": {"virtude": "Amor até o fim", "medalha": "Cruz", "descricao": "Do Getsêmani ao sepulcro: o amor que foi até o fim."}, "en": {"virtude": "Love to the end", "medalha": "Cross", "medalhaCompleta": "Medal of Cross", "descricao": "From Gethsemane to the tomb: love that went to the end."}, "es": {"virtude": "Amor hasta el extremo", "medalha": "la Cruz", "medalhaCompleta": "Medalla de la Cruz", "descricao": "De Getsemaní al sepulcro: el amor que llegó hasta el extremo."}},
  "jesus-ressurreicao": {"pt": {"virtude": "Esperança", "medalha": "Aurora", "descricao": "O túmulo vazio, as aparições e a promessa de ficar conosco."}, "en": {"virtude": "Hope", "medalha": "Dawn", "medalhaCompleta": "Medal of Dawn", "descricao": "The empty tomb, the appearances and the promise to stay with us."}, "es": {"virtude": "Esperanza", "medalha": "la Aurora", "medalhaCompleta": "Medalla de la Aurora", "descricao": "El sepulcro vacío, las apariciones y la promesa de quedarse con nosotros."}},
};

function escaparHtmlDaTrilha(texto) {
  return String(texto == null ? '' : texto).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

const CODIGOS_DO_IDIOMA_NO_BANCO = { pt: ['pt-BR', 'pt'], en: ['en-US', 'en'], es: ['es', 'es-ES'] };

function valorNoIdioma(campo) {
  const codigos = CODIGOS_DO_IDIOMA_NO_BANCO[idiomaDasTrilhas()].concat(CODIGOS_DO_IDIOMA_NO_BANCO.pt);
  const achado = codigos.find((codigo) => campo[codigo] != null && campo[codigo] !== '');
  return achado ? campo[achado] : Object.values(campo)[0];
}

function textoNoIdioma(campo) {
  if (campo == null) return '';
  if (typeof campo === 'string') return campo;
  return valorNoIdioma(campo) || '';
}

function listaNoIdioma(campo) {
  if (!campo) return [];
  if (Array.isArray(campo)) return campo;
  return valorNoIdioma(campo) || [];
}

function nomeDoSantoNoIdioma(santo) {
  return typeof textoDoSanto === 'function' ? textoDoSanto(santo).nome : santo.nome;
}

function converterTrilhaDoServidor(trilhaDoBanco) {
  const tarefas = (trilhaDoBanco.tasks || []).slice().sort((a, b) => a.sort - b.sort);
  const licoes = [];
  tarefas.forEach((tarefa) => {
    (tarefa.lessons || []).slice().sort((a, b) => a.sort - b.sort).forEach((licao) => {
      licoes.push({ slug: licao.id, id: licao.id, chaveDoBau: licao.slug, titulo: escaparHtmlDaTrilha(textoNoIdioma(licao.title)) });
    });
  });
  const slugDoSanto = trilhaDoBanco.saint_slug;
  const santo = typeof santosData !== 'undefined' ? santosData.find((s) => s.id === slugDoSanto) : null;
  const doSite = trilhasLocais().find((t) => t.santoId === slugDoSanto);
  const extras = TRILHAS_EXTRAS_DO_APP[slugDoSanto] || {};
  const extra = extras[idiomaDasTrilhas()] || extras.pt || {};
  const tituloDaTarefa = tarefas[0] ? textoNoIdioma(tarefas[0].title) : '';
  const nome = santo ? nomeDoSantoNoIdioma(santo)
    : doSite ? doSite.santo
      : (tituloDaTarefa.replace(/^(A vida de|The life of|La vida de)\s+/i, '') || slugDoSanto);
  return {
    slug: slugDoSanto,
    santo: escaparHtmlDaTrilha(nome),
    titulo: escaparHtmlDaTrilha(nome),
    descricao: doSite ? doSite.descricao : escaparHtmlDaTrilha(extra.descricao || tituloDaTarefa),
    medalha: doSite ? doSite.medalha : (extra.medalha || tt('santidade')),
    virtude: doSite ? doSite.virtude : (extra.virtude || tt('santidade')),
    medalhaCompleta: doSite ? doSite.medalhaCompleta : (extra.medalhaCompleta || null),
    santoId: santo ? santo.id : null,
    cor: trilhaDoBanco.color,
    servidor: true,
    licoes,
  };
}

function trilhasDoServidorNoIdioma() {
  if (!dadosDasTrilhasDoServidor) return null;
  const idioma = idiomaDasTrilhas();
  if (!trilhasDoServidor || idiomaDasTrilhasDoServidor !== idioma) {
    trilhasDoServidor = dadosDasTrilhasDoServidor.map(converterTrilhaDoServidor).filter((t) => t.licoes.length > 0);
    idiomaDasTrilhasDoServidor = idioma;
  }
  return trilhasDoServidor;
}

async function carregarConteudoDoServidor(forcar) {
  if (dadosDasTrilhasDoServidor && !forcar) return trilhasDoServidorNoIdioma();
  const { data, error } = await supabaseCliente
    .from('trails')
    .select('id, saint_slug, sort, color, tasks(id, sort, title, lessons(id, slug, sort, title))')
    .eq('published', true)
    .order('sort', { ascending: true });
  if (error) throw error;
  dadosDasTrilhasDoServidor = data || [];
  trilhasDoServidor = null;
  return trilhasDoServidorNoIdioma();
}

function trilhasEmUso() {
  return modoConta() && dadosDasTrilhasDoServidor ? trilhasDoServidorNoIdioma() : trilhasLocais();
}

function avisarMascote(evento, dados) {
  if (typeof mascoteReage !== 'function') return null;
  try {
    return mascoteReage(evento, dados);
  } catch (erro) {
    console.error('Lumina Sancti — falha no mascote:', erro);
    return null;
  }
}

function icone(nome, classeExtra) {
  return `<svg class="icone${classeExtra ? ' ' + classeExtra : ''}" viewBox="0 0 24 24" aria-hidden="true"><use href="#icone-${nome}"></use></svg>`;
}

const SANTIDADE_MAXIMA = 15;
const MINUTOS_PARA_RENOVAR_SANTIDADE = 30;
const FE_BASE_LICAO = 10;
const FE_POR_ACERTO_DE_PRIMEIRA = 5;
const FE_REVISAO = 10;
const CHAVE_PROGRESSO_TRILHAS = 'lumina-sancti-trilhas-v1';

function perfilEhInfantil() {
  return false;
}

function estadoInicialTrilhas() {
  return {
    fe: 0,
    santidade: SANTIDADE_MAXIMA,
    santidadeMarcadaEm: Date.now(),
    ofensiva: 0,
    ultimoAcesso: null,
    licoes: {},
    insignias: {},
  };
}

let estadoEmMemoriaDaConta = null;

function modoConta() {
  return !!estadoEmMemoriaDaConta;
}

function carregarProgressoTrilhas() {
  if (modoConta()) return estadoEmMemoriaDaConta;
  try {
    const salvo = localStorage.getItem(CHAVE_PROGRESSO_TRILHAS);
    if (!salvo) return estadoInicialTrilhas();
    return Object.assign(estadoInicialTrilhas(), JSON.parse(salvo));
  } catch (e) {
    return estadoInicialTrilhas();
  }
}

function salvarProgressoTrilhas(estado) {
  if (modoConta()) {
    estadoEmMemoriaDaConta = estado;
    return;
  }
  try {
    localStorage.setItem(CHAVE_PROGRESSO_TRILHAS, JSON.stringify(estado));
  } catch (e) {
  }
}

function dataLocalISO(data) {
  const d = data || new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

function registrarAcessoTrilhas(estado, agora) {
  const hoje = agora || new Date();
  const chaveHoje = dataLocalISO(hoje);
  if (estado.ultimoAcesso === chaveHoje) return false;
  const ontem = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - 1);
  estado.ofensiva = (estado.ultimoAcesso === dataLocalISO(ontem)) ? estado.ofensiva + 1 : 1;
  estado.ultimoAcesso = chaveHoje;
  return true;
}

function renovarSantidade(estado, agoraMs) {
  const agora = agoraMs || Date.now();
  const passo = MINUTOS_PARA_RENOVAR_SANTIDADE * 60 * 1000;
  if (estado.santidade >= SANTIDADE_MAXIMA) {
    estado.santidade = SANTIDADE_MAXIMA;
    estado.santidadeMarcadaEm = agora;
    return;
  }
  const ganhos = Math.floor((agora - estado.santidadeMarcadaEm) / passo);
  if (ganhos > 0) {
    estado.santidade = Math.min(SANTIDADE_MAXIMA, estado.santidade + ganhos);
    estado.santidadeMarcadaEm = estado.santidade >= SANTIDADE_MAXIMA
      ? agora
      : estado.santidadeMarcadaEm + ganhos * passo;
  }
}

function minutosParaProximaSantidade(estado, agoraMs) {
  const agora = agoraMs || Date.now();
  const passo = MINUTOS_PARA_RENOVAR_SANTIDADE * 60 * 1000;
  const restante = passo - ((agora - estado.santidadeMarcadaEm) % passo);
  return Math.max(1, Math.ceil(restante / 60000));
}

function perderSantidade(estado, agoraMs) {
  if (estado.santidade >= SANTIDADE_MAXIMA) estado.santidadeMarcadaEm = agoraMs || Date.now();
  estado.santidade = Math.max(0, estado.santidade - 1);
}

function trilhasTodasLiberadas() {
  return typeof contaComTrilhasLiberadas === 'function' && contaComTrilhasLiberadas();
}

function licaoDesbloqueada(trilha, indice, estado) {
  if (indice === 0 || trilhasTodasLiberadas()) return true;
  return !!estado.licoes[trilha.licoes[indice - 1].slug];
}

function trilhaConcluida(trilha, estado) {
  return trilha.licoes.every((licao) => !!estado.licoes[licao.slug]);
}

let temporizadorAvisoTrilhas = null;

function mostrarAvisoTrilhas(texto) {
  let aviso = document.getElementById('lumina-toast');
  if (!aviso) {
    aviso = document.createElement('div');
    aviso.id = 'lumina-toast';
    aviso.className = 'lumina-toast';
    aviso.setAttribute('role', 'status');
    document.body.appendChild(aviso);
  }
  aviso.textContent = texto;
  aviso.classList.add('mostrar');
  clearTimeout(temporizadorAvisoTrilhas);
  temporizadorAvisoTrilhas = setTimeout(() => aviso.classList.remove('mostrar'), 3500);
}

let contextoSomDaLicao = null;

function somDaLicao(tipo) {
  try {
    const Classe = window.AudioContext || window.webkitAudioContext;
    if (!Classe) return;
    if (!contextoSomDaLicao) contextoSomDaLicao = new Classe();
    const ctx = contextoSomDaLicao;
    const inicio = ctx.currentTime;
    const notas = tipo === 'certo' ? [880, 1318.5]
      : tipo === 'fim' ? [784, 988, 1175, 1568]
      : [233, 196];
    notas.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const ganho = ctx.createGain();
      osc.type = tipo === 'errado' ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      const t = inicio + i * 0.09;
      ganho.gain.setValueAtTime(0, t);
      ganho.gain.linearRampToValueAtTime(0.08, t + 0.02);
      ganho.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      osc.connect(ganho);
      ganho.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  } catch (e) {
  }
}

function abrirTrilhas(slugParaMostrar) {
  if (typeof prepararTrilhasDaConta === 'function' && prepararTrilhasDaConta(slugParaMostrar)) return;
  exibirTrilhas(slugParaMostrar);
}

function exibirTrilhas(slugParaMostrar) {
  if (typeof closeSidebar === 'function') closeSidebar();
  mudarDeView('view-trilhas');
  renderizarTrilhas();
  if (typeof atualizarCaixasDoDia === 'function') atualizarCaixasDoDia();
  if (slugParaMostrar) {
    abrirBlocoDaTrilha(slugParaMostrar);
    setTimeout(() => {
      const bloco = document.getElementById(`trilha-${slugParaMostrar}`);
      if (bloco && bloco.scrollIntoView) bloco.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 400);
  } else {
    setTimeout(irParaOndeParou, 450);
  }
}

function irParaOndeParou() {
  const estado = carregarProgressoTrilhas();
  let ultima = null;
  Object.entries(estado.licoes || {}).forEach(([slug, dado]) => {
    if (dado && dado.concluidaEm && (!ultima || dado.concluidaEm > ultima.quando)) ultima = { slug, quando: dado.concluidaEm };
  });
  let alvo = null;
  if (ultima) {
    const trilha = trilhasEmUso().find((t) => t.licoes.some((l) => l.slug === ultima.slug));
    const bloco = trilha && document.getElementById(`trilha-${trilha.slug}`);
    if (bloco && !bloco.classList.contains('recolhida')) alvo = bloco.querySelector('.no-licao.atual') || bloco.querySelector(`.no-licao[data-indice="${trilha.licoes.findIndex((l) => l.slug === ultima.slug)}"]`);
  }
  if (!alvo) alvo = document.querySelector('#view-trilhas .no-licao.atual:not(.sem-pulso)');
  if (alvo && alvo.scrollIntoView) alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

const SETA_DA_TRILHA = '<svg class="trilha-abrir-seta" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

function abrirBlocoDaTrilha(slug, abrir = true) {
  const bloco = document.getElementById(`trilha-${slug}`);
  if (!bloco) return;
  bloco.classList.toggle('recolhida', !abrir);
  const botao = bloco.querySelector('.trilha-abrir');
  if (botao) {
    botao.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    const texto = botao.querySelector('span');
    if (texto) texto.textContent = tt(abrir ? 'esconder_missoes' : 'ver_missoes');
  }
  if (abrir) desenharLinhaDaTrilha(bloco.querySelector('.trilha-caminho'));
}

function desenharLinhaDaTrilha(caminho) {
  if (!caminho || !caminho.getBoundingClientRect || !caminho.offsetWidth) return;
  const antiga = caminho.querySelector('.trilha-linha');
  if (antiga) antiga.remove();
  const base = caminho.getBoundingClientRect();
  const alvos = Array.from(caminho.querySelectorAll('.no-circulo, .no-bau-figura, .no-medalha, .no-desafio-figura'));
  const pontos = alvos.map((el) => {
    const caixa = el.getBoundingClientRect();
    return { x: caixa.left + caixa.width / 2 - base.left, y: caixa.top + caixa.height / 2 - base.top };
  });
  if (pontos.length < 2) return;
  const trecho = (lista) => lista.reduce((rota, ponto, i) => {
    if (i === 0) return `M${ponto.x.toFixed(1)} ${ponto.y.toFixed(1)}`;
    const anterior = lista[i - 1];
    const meio = (anterior.y + ponto.y) / 2;
    return `${rota} C${anterior.x.toFixed(1)} ${meio.toFixed(1)}, ${ponto.x.toFixed(1)} ${meio.toFixed(1)}, ${ponto.x.toFixed(1)} ${ponto.y.toFixed(1)}`;
  }, '');
  const feitas = caminho.querySelectorAll('.no-licao.concluida').length;
  let ultimoFeito = -1;
  alvos.forEach((el, i) => { if (el.closest('.no-licao.concluida, .no-bau.pronto, .no-bau.aberto')) ultimoFeito = i; });
  const feito = pontos.slice(0, Math.min(pontos.length, ultimoFeito + 2));
  caminho.insertAdjacentHTML('afterbegin', `<svg class="trilha-linha" width="${base.width}" height="${base.height}" aria-hidden="true"><path class="trilha-linha-falta" d="${trecho(pontos)}"/>${feitas > 0 ? `<path class="trilha-linha-feita" d="${trecho(feito)}"/>` : ''}</svg>`);
}

function desenharLinhasDasTrilhas() {
  document.querySelectorAll('#lista-trilhas .trilha-bloco:not(.recolhida) .trilha-caminho').forEach(desenharLinhaDaTrilha);
}

let observadorDasTrilhas = null;
let larguraDasTrilhas = 0;

function vigiarLinhasDasTrilhas(lista) {
  if (observadorDasTrilhas || typeof ResizeObserver !== 'function') return;
  observadorDasTrilhas = new ResizeObserver(() => {
    if (lista.offsetWidth === larguraDasTrilhas) return;
    larguraDasTrilhas = lista.offsetWidth;
    desenharLinhasDasTrilhas();
  });
  observadorDasTrilhas.observe(lista);
}

function htmlDoContinuar(trilhas, estado, ativa) {
  const totalDeMissoes = trilhas.reduce((soma, trilha) => soma + trilha.licoes.length, 0);
  const feitas = trilhas.reduce((soma, trilha) => soma + trilha.licoes.filter((licao) => !!estado.licoes[licao.slug]).length, 0);
  const medalhas = trilhas.filter((trilha) => trilhaConcluida(trilha, estado)).length;
  const porcento = Math.round((feitas / Math.max(1, totalDeMissoes)) * 100);
  const resumo = `<div class="continuar-resumo"><span class="continuar-barra"><span style="width:${porcento}%"></span></span><small>${tt('resumo_trilhas', { feitas, total: totalDeMissoes, medalhas, totalMedalhas: trilhas.length })}</small></div>`;
  if (!ativa) {
    return `<div class="continuar-cartao tudo-feito"><div class="continuar-textos"><strong>${tt('tudo_feito_titulo')}</strong><span>${tt('tudo_feito_sub')}</span></div>${resumo}</div>`;
  }
  const indice = ativa.licoes.findIndex((licao) => !estado.licoes[licao.slug]);
  const licao = ativa.licoes[indice];
  return `
    <div class="continuar-cartao" style="${variaveisDeCorDaTrilha(ativa)}">
      <div class="continuar-linha">
        <div class="continuar-foto" id="continuar-foto"><svg class="card-img-placeholder" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><use href="#icon-aureola"></use></svg></div>
        <div class="continuar-textos">
          <small>${tt('continuar_titulo')}</small>
          <strong>${licao.titulo}</strong>
          <span>${tt('continuar_sub', { santo: ativa.santo, n: indice + 1, total: ativa.licoes.length })}</span>
        </div>
      </div>
      <button type="button" class="continuar-botao" id="continuar-missao" data-trilha="${ativa.slug}" data-indice="${indice}">${tt('continuar_botao')}${icone('seta-direita')}</button>
      ${resumo}
    </div>`;
}

const ONDA_DA_TRILHA = [0, 46, 74, 46, 0, -46, -74, -46];
const DESAFIO_DO_MEIO = 4;

const CURSOS_DAS_TRILHAS = [['santos', 'estrela', 'Santos'], ['igreja', 'igreja', 'Igreja'], ['familia', 'inicio', 'Sagrada Família'], ['jesus', 'cruz', 'Jesus']];
const CHAVE_DO_CURSO_DAS_TRILHAS = 'lumina_curso_trilhas';

function cursoDaTrilha(trilha) {
  const slug = String((trilha && trilha.slug) || '');
  if (slug === 'historia-igreja' || slug.startsWith('igreja-')) return 'igreja';
  if (slug === 'sagrada-familia' || slug.startsWith('familia-')) return 'familia';
  if (slug.startsWith('jesus-')) return 'jesus';
  return 'santos';
}

function cursoEscolhido(todas) {
  let id = '';
  try { id = localStorage.getItem(CHAVE_DO_CURSO_DAS_TRILHAS) || ''; } catch (erro) { id = ''; }
  return todas.some((t) => cursoDaTrilha(t) === id) ? id : 'santos';
}

function trilhasDoCurso() {
  const todas = trilhasEmUso();
  if (!document.body.classList.contains('tema-app')) return todas;
  const curso = cursoEscolhido(todas);
  return todas.filter((t) => cursoDaTrilha(t) === curso);
}

function montarCursosDasTrilhas() {
  const stats = document.getElementById('trilhas-stats');
  if (!stats || !document.body.classList.contains('tema-app')) return;
  let barra = document.getElementById('trilhas-cursos');
  if (!barra) {
    barra = document.createElement('nav');
    barra.id = 'trilhas-cursos';
    stats.insertAdjacentElement('beforebegin', barra);
    barra.addEventListener('click', (evento) => {
      const botao = evento.target.closest('[data-curso]');
      if (!botao || botao.disabled) return;
      try { localStorage.setItem(CHAVE_DO_CURSO_DAS_TRILHAS, botao.dataset.curso); } catch (erro) { return; }
      renderizarTrilhas();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  const todas = trilhasEmUso();
  const atual = cursoEscolhido(todas);
  barra.innerHTML = CURSOS_DAS_TRILHAS.map(([id, desenho, nome]) => {
    const tem = todas.some((t) => cursoDaTrilha(t) === id);
    return `<button type="button" data-curso="${id}" aria-pressed="${id === atual}"${tem ? '' : ' disabled'}>${icone(desenho)}<span>${tr(nome)}</span>${tem ? '' : `<small>${tr('Em breve')}</small>`}</button>`;
  }).join('');
}

const ATALHOS_DAS_TRILHAS = [['desafios', 'check', 'Desafios'], ['medalhas', 'medalha', 'Medalhas'], ['itens', 'estrela', 'Itens'], ['liga', 'trofeu', 'Liga'], ['baus', 'escudo', 'Baús']];
let vigiaDaMissaoDaVez = null;

function montarAtalhosDasTrilhas() {
  const tela = document.getElementById('view-trilhas');
  const stats = document.getElementById('trilhas-stats');
  if (!tela || !stats || !document.body.classList.contains('tema-app')) return;
  let barra = document.getElementById('trilhas-atalhos');
  if (!barra) {
    barra = document.createElement('nav');
    barra.id = 'trilhas-atalhos';
    stats.insertAdjacentElement('afterend', barra);
    barra.addEventListener('click', (evento) => {
      const botao = evento.target.closest('[data-atalho]');
      if (!botao) return;
      tela.dataset.atalho = tela.dataset.atalho === botao.dataset.atalho ? '' : botao.dataset.atalho;
      barra.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.atalho === tela.dataset.atalho ? 'true' : 'false'));
    });
  }
  barra.innerHTML = ATALHOS_DAS_TRILHAS.map(([id, desenho, nome]) => `<button type="button" data-atalho="${id}" aria-pressed="${tela.dataset.atalho === id ? 'true' : 'false'}">${icone(desenho)}<span>${tr(nome)}</span></button>`).join('');
}

function vigiarMissaoDaVez() {
  if (!document.body.classList.contains('tema-app') || typeof IntersectionObserver !== 'function') return;
  const tela = document.getElementById('view-trilhas');
  const alvo = tela && tela.querySelector('.trilha-bloco:not(.recolhida) .no-licao.atual:not(.sem-pulso)');
  let botao = document.getElementById('trilhas-na-vez');
  if (!botao && tela) {
    botao = document.createElement('button');
    botao.type = 'button';
    botao.id = 'trilhas-na-vez';
    botao.innerHTML = icone('seta-cima');
    botao.hidden = true;
    tela.appendChild(botao);
    botao.addEventListener('click', () => {
      const vez = tela.querySelector('.trilha-bloco:not(.recolhida) .no-licao.atual:not(.sem-pulso)');
      if (vez) vez.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
  if (vigiaDaMissaoDaVez) vigiaDaMissaoDaVez.disconnect();
  if (!botao) return;
  botao.hidden = true;
  if (!alvo) return;
  botao.setAttribute('aria-label', tr('Ir para a missão da vez'));
  vigiaDaMissaoDaVez = new IntersectionObserver(([entrada]) => {
    botao.hidden = entrada.isIntersecting;
    botao.classList.toggle('para-baixo', entrada.boundingClientRect.top > 0);
  });
  vigiaDaMissaoDaVez.observe(alvo);
}

function htmlDoDesafio(trilha, ate, x, estado) {
  if (!trilha.santoId || typeof abrirQuizDaLumina !== 'function' || !document.body.classList.contains('tema-app')) return '';
  const aberto = trilha.licoes.slice(0, ate + 1).every((l) => !!estado.licoes[l.slug]);
  return `
        <div class="no-wrapper no-wrapper-desafio" style="--x:${x}">
          <button type="button" class="no-desafio ${aberto ? 'aberto' : 'bloqueado'}" data-santo="${trilha.santoId}">
            <span class="no-desafio-figura">${icone('lampada', 'icone-no')}</span>
            <span class="no-rotulo">${tr('Desafio')}</span>
          </button>
        </div>`;
}

function renderizarTrilhas() {
  const lista = document.getElementById('lista-trilhas');
  const painel = document.getElementById('trilhas-stats');
  if (!lista || !painel) return;

  const estado = carregarProgressoTrilhas();
  renovarSantidade(estado);
  if (!modoConta()) registrarAcessoTrilhas(estado);
  salvarProgressoTrilhas(estado);

  renderizarPlacarDasTrilhas(estado);
  montarAtalhosDasTrilhas();
  montarCursosDasTrilhas();
  carregarFeDaRevisao();
  const trilhas = trilhasDoCurso();

  const deslocamentos = ['desloc-0', 'desloc-d', 'desloc-0', 'desloc-e'];
  const trilhaAtiva = trilhas.find((trilha, posicao) => {
    const anterior = posicao > 0 ? trilhas[posicao - 1] : null;
    return !trilhaConcluida(trilha, estado) && (!anterior || trilhaConcluida(anterior, estado) || trilhasTodasLiberadas());
  }) || null;
  let ultimaFeita = null;
  Object.entries(estado.licoes || {}).forEach(([slug, dado]) => {
    if (dado && dado.concluidaEm && (!ultimaFeita || dado.concluidaEm > ultimaFeita.quando)) ultimaFeita = { slug, quando: dado.concluidaEm };
  });
  const trilhaRecente = ultimaFeita ? trilhas.find((trilha) => trilha.licoes.some((licao) => licao.slug === ultimaFeita.slug)) : null;
  const trilhaAberta = (trilha) => trilha === trilhaAtiva || trilha === trilhaRecente;
  const lugarDoContinuar = document.getElementById('trilhas-continuar');
  if (lugarDoContinuar) lugarDoContinuar.innerHTML = htmlDoContinuar(trilhas, estado, trilhaAtiva);

  lista.innerHTML = trilhas.map((trilha, posicao) => {
    const concluida = trilhaConcluida(trilha, estado);
    const anterior = posicao > 0 ? trilhas[posicao - 1] : null;
    const liberada = !anterior || trilhaConcluida(anterior, estado) || trilhasTodasLiberadas();

    if (!liberada) {
      return `
      <section class="trilha-bloco trilha-trancada" id="trilha-${trilha.slug}" style="${variaveisDeCorDaTrilha(trilha)}">
        <div class="trilha-banner">
          <div class="trilha-foto" id="trilha-foto-${trilha.slug}"><svg class="card-img-placeholder" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><use href="#icon-aureola"></use></svg></div>
          <div class="trilha-info">
            <span class="trilha-virtude">${tt('virtude', { v: trilha.virtude })}</span>
            ${trilhaSecreta(trilha) ? `<span class="trilha-secreta-selo">${tr('Trilha secreta')}</span>` : ''}
            <h3>${trilha.titulo}</h3>
            <p class="trilha-aviso-trancada">${icone('cadeado')} ${cursoDaTrilha(trilha) === 'santos' ? tt('conclua_trilha', { santo: anterior.santo }) : tr('Conclua a trilha anterior para abrir esta.')}</p>
          </div>
        </div>
      </section>`;
    }

    const feitasDaTrilha = trilha.licoes.filter((licao) => !!estado.licoes[licao.slug]).length;
    const porcentoDaTrilha = Math.round((feitasDaTrilha / Math.max(1, trilha.licoes.length)) * 100);
    const proximaDaTrilha = trilha.licoes.findIndex((licao) => !estado.licoes[licao.slug]);
    const nos = trilha.licoes.map((licao, i) => {
      const feita = !!estado.licoes[licao.slug];
      const liberada = licaoDesbloqueada(trilha, i, estado);
      const classe = feita ? (missaoRevisada(trilha.slug, licao.slug) ? 'concluida revisada' : 'concluida') : (liberada ? (i === proximaDaTrilha ? 'atual' : 'atual sem-pulso') : 'bloqueada');
      const noApp = document.body.classList.contains('tema-app');
      const simbolo = noApp ? icone('estrela', 'icone-no') : (feita ? icone('check', 'icone-no') : (liberada ? icone('estrela', 'icone-no') : icone('cadeado', 'icone-no')));
      const x = ONDA_DA_TRILHA[i % ONDA_DA_TRILHA.length];
      const estrelas = feita ? Math.min(3, Number(estado.licoes[licao.slug].estrelas) || 0) : 0;
      const rotuloAcessivel = tt('missao_rotulo', { n: i + 1, titulo: licao.titulo })
        + (feita ? tt('missao_refazer') : (liberada ? '' : tt('missao_bloqueada')));
      return `
        <div class="no-wrapper ${deslocamentos[i % deslocamentos.length]}${x > 0 ? ' lumi-esquerda' : ''}" style="--i:${i};--x:${x}">
          <button class="no-licao ${classe}" data-trilha="${trilha.slug}" data-indice="${i}" aria-label="${rotuloAcessivel}">
            ${classe === 'atual' ? `<span class="no-balao">${tt('comecar_balao')}</span>${typeof htmlDoPersonagem === 'function' ? `<span class="no-lumi" aria-hidden="true">${htmlDoPersonagem('lumi')}</span>` : ''}` : ''}
            <span class="no-circulo">${simbolo}</span>
            ${estrelas ? `<span class="no-estrelas" aria-hidden="true">${'<i class="cheia"></i>'.repeat(estrelas)}${'<i></i>'.repeat(3 - estrelas)}</span>` : ''}
            <span class="no-rotulo">${licao.titulo}</span>
          </button>
        </div>${typeof htmlDoNoDeBau === 'function' ? htmlDoNoDeBau(trilha, i, estado) : ''}${i === DESAFIO_DO_MEIO && trilha.licoes.length > DESAFIO_DO_MEIO + 2 ? htmlDoDesafio(trilha, i, x > 0 ? -40 : 40, estado) : ''}`;
    }).join('');

    const posicaoInsignia = deslocamentos[trilha.licoes.length % deslocamentos.length];
    const noInsignia = `
      <div class="no-wrapper ${posicaoInsignia}">
        <button type="button" class="no-insignia ${concluida ? 'conquistada' : ''}" data-medalha="${trilha.slug}">
          <span class="no-medalha">
            ${concluida ? '<span class="medalha-raios" aria-hidden="true"></span>' : ''}
            ${desenhoDaMedalha(trilha, concluida)}
            ${concluida ? '' : `<span class="no-medalha-cadeado">${icone('cadeado')}</span>`}
          </span>
          <span class="no-rotulo">${concluida ? nomeDaMedalha(trilha) : tt('insignia_da_trilha')}</span>
        </button>
      </div>`;

    return `
      <section class="trilha-bloco${trilhaAberta(trilha) ? '' : ' recolhida'}" id="trilha-${trilha.slug}" style="${variaveisDeCorDaTrilha(trilha)}">
        <div class="trilha-banner ${concluida ? 'concluida' : ''}">
          <div class="trilha-foto" id="trilha-foto-${trilha.slug}"><svg class="card-img-placeholder" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><use href="#icon-aureola"></use></svg></div>
          <div class="trilha-info">
            <span class="trilha-virtude">${tt('virtude', { v: trilha.virtude })}</span>
            ${trilhaSecreta(trilha) ? `<span class="trilha-secreta-selo">${tr('Trilha secreta')}</span>` : ''}
            <h3>${trilha.titulo}</h3>
            <p>${trilha.descricao}</p>
            ${trilha.santoId ? `<button class="trilha-ler" data-santo="${trilha.santoId}">${tt('ler_historia')}</button>` : ''}
          </div>
          <div class="trilha-progresso" aria-label="${tt('missoes_feitas', { feitas: feitasDaTrilha, total: trilha.licoes.length })}">
            <span class="trilha-progresso-barra"><span style="width:${porcentoDaTrilha}%"></span></span>
            <small>${tt('missoes_feitas', { feitas: feitasDaTrilha, total: trilha.licoes.length })}</small>
          </div>
          <button type="button" class="trilha-abrir" data-bloco="${trilha.slug}" aria-expanded="${trilhaAberta(trilha) ? 'true' : 'false'}"><span>${tt(trilhaAberta(trilha) ? 'esconder_missoes' : 'ver_missoes')}</span>${SETA_DA_TRILHA}</button>
        </div>
        <div class="trilha-caminho">${nos}${htmlDoDesafio(trilha, trilha.licoes.length - 1, 0, estado)}${noInsignia}</div>
      </section>`;
  }).join('');

  lista.querySelectorAll('.no-licao').forEach((botao) => {
    botao.addEventListener('click', (evento) => {
      if (botao.classList.contains('concluida')) {
        evento.stopPropagation();
        abrirBalaoDeRevisao(botao);
        return;
      }
      fecharBalaoDeRevisao();
      abrirNoDaTrilha(botao.dataset.trilha, Number(botao.dataset.indice));
    });
  });
  vigiarMissaoDaVez();
  lista.querySelectorAll('.no-desafio').forEach((botao) => {
    botao.addEventListener('click', () => {
      if (botao.classList.contains('bloqueado')) mostrarAvisoTrilhas(tt('conclua_missao'));
      else abrirQuizDaLumina({ santoId: botao.dataset.santo });
    });
  });
  lista.querySelectorAll('.trilha-ler').forEach((botao) => {
    botao.addEventListener('click', () => showDetail(botao.dataset.santo));
  });
  lista.querySelectorAll('.no-bau[data-bau-licao]').forEach((botao) => {
    botao.addEventListener('click', () => { if (typeof tocarNoBauDaTrilha === 'function') tocarNoBauDaTrilha(botao); });
  });
  if (typeof desenharBausEsperando === 'function') desenharBausEsperando(trilhasEmUso(), estado);
  if (typeof carregarBausDaTrilha === 'function') carregarBausDaTrilha();
  lista.querySelectorAll('.trilha-abrir').forEach((botao) => {
    botao.addEventListener('click', () => {
      abrirBlocoDaTrilha(botao.dataset.bloco, botao.getAttribute('aria-expanded') !== 'true');
    });
  });
  const botaoDeContinuar = document.getElementById('continuar-missao');
  if (botaoDeContinuar) {
    botaoDeContinuar.addEventListener('click', () => abrirNoDaTrilha(botaoDeContinuar.dataset.trilha, Number(botaoDeContinuar.dataset.indice)));
  }
  lista.querySelectorAll('.no-insignia[data-medalha]').forEach((botao) => {
    botao.addEventListener('click', () => abrirInsignias(botao.dataset.medalha));
  });
  renderizarVitrineDeMedalhas(trilhas, estado);

  trilhas.forEach((trilha) => {
    const santo = santoParaFotoDaTrilha(trilha);
    if (!santo || typeof buscarImagemSanto !== 'function') return;
    buscarImagemSanto(santo).then((url) => {
      const alvo = document.getElementById(`trilha-foto-${trilha.slug}`);
      if (url && alvo) alvo.innerHTML = `<img src="${url}" alt="${trilha.santo}" loading="lazy">`;
      const fotoDoContinuar = trilha === trilhaAtiva ? document.getElementById('continuar-foto') : null;
      if (url && fotoDoContinuar) fotoDoContinuar.innerHTML = `<img src="${url}" alt="" loading="lazy">`;
    });
  });
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(desenharLinhasDasTrilhas);
    setTimeout(desenharLinhasDasTrilhas, 900);
  }
  vigiarLinhasDasTrilhas(lista);

  if (typeof renderizarFaixaDaConta === 'function') renderizarFaixaDaConta();

  avisarMascote('mapa', { santidade: estado.santidade });
}

function estrelaDaFe(classeExtra) {
  return `<span class="fe-estrela${classeExtra ? ` ${classeExtra}` : ''}" aria-hidden="true">${icone('estrela')}<i class="fe-brilho"></i><i class="fe-brilho"></i><i class="fe-brilho"></i></span>`;
}

function renderizarPlacarDasTrilhas(estado) {
  const painel = document.getElementById('trilhas-stats');
  if (!painel) return;
  const infantil = perfilEhInfantil();
  const infinita = infantil || (typeof contaComSantidadeInfinita === 'function' && contaComSantidadeInfinita());
  const santidadeTexto = infinita ? '∞' : `${estado.santidade}/${SANTIDADE_MAXIMA}`;
  const porcento = infinita ? 100 : Math.round((Math.max(0, estado.santidade) / SANTIDADE_MAXIMA) * 100);
  painel.innerHTML = `
    <div class="stat stat-fe"><span class="stat-icone">${estrelaDaFe()}</span><span class="stat-valor">${estado.fe}</span><small>${tt('fe')}</small></div>
    <div class="stat stat-ofensiva${estado.ofensiva > 0 ? ' acesa' : ''}"><span class="stat-icone">${icone('chama')}</span><span class="stat-valor">${estado.ofensiva}</span><small>${tt('ofensiva')}</small></div>
    <div class="stat stat-santidade${porcento <= 20 ? ' baixa' : ''}"><span class="stat-icone">${icone('pomba')}</span><span class="stat-valor">${santidadeTexto}</span><small>${tt('santidade')}</small><span class="stat-barra" aria-hidden="true"><span style="width:${porcento}%"></span></span></div>
  `;
  if (typeof colocarLigaNasTrilhas === 'function') colocarLigaNasTrilhas(estado.fe);
  if (typeof desenharGemas === 'function') desenharGemas();
}

let feDaRevisaoNaConta = FE_REVISAO;
let feDaRevisaoPedida = false;

function carregarFeDaRevisao() {
  if (feDaRevisaoPedida || !modoConta() || typeof supabaseCliente === 'undefined' || !supabaseCliente) return;
  feDaRevisaoPedida = true;
  supabaseCliente.from('app_config').select('value').eq('key', 'faith_repeat_reward').maybeSingle().then(({ data }) => {
    if (!data || data.value === null || data.value === undefined) return;
    const valor = Number(data.value);
    if (Number.isFinite(valor) && valor >= 0) feDaRevisaoNaConta = valor;
  }).catch(() => { feDaRevisaoPedida = false; });
}

function fecharBalaoDeRevisao() {
  document.querySelectorAll('.no-revisar').forEach((balao) => {
    const dono = balao.closest('.no-wrapper');
    if (dono) dono.classList.remove('com-revisar');
    balao.remove();
  });
  document.removeEventListener('click', fecharBalaoAoClicarFora, true);
  document.removeEventListener('keydown', fecharBalaoComEsc);
}

function fecharBalaoAoClicarFora(evento) {
  if (evento.target.closest('.no-revisar') || evento.target.closest('.no-licao.concluida')) return;
  fecharBalaoDeRevisao();
}

function fecharBalaoComEsc(evento) {
  if (evento.key === 'Escape') fecharBalaoDeRevisao();
}

function chaveDasRevisoes() {
  const perfil = typeof membroAtivo !== 'undefined' && membroAtivo && membroAtivo.id ? membroAtivo.id : 'aparelho';
  return `lumina-sancti-revisoes-${perfil}`;
}

function missoesRevisadas() {
  try { return JSON.parse(localStorage.getItem(chaveDasRevisoes()) || '{}') || {}; } catch (e) { return {}; }
}

function missaoRevisada(trilhaSlug, licaoSlug) {
  return !!missoesRevisadas()[`${trilhaSlug}:${licaoSlug}`];
}

function marcarMissaoRevisada(trilhaSlug, licaoSlug) {
  const revisadas = missoesRevisadas();
  revisadas[`${trilhaSlug}:${licaoSlug}`] = new Date().toISOString();
  try { localStorage.setItem(chaveDasRevisoes(), JSON.stringify(revisadas)); } catch (e) {
  }
}

function abrirBalaoDeRevisao(botao) {
  const lugar = botao.closest('.no-wrapper');
  if (!lugar) return;
  const jaAberto = lugar.querySelector('.no-revisar');
  fecharBalaoDeRevisao();
  if (jaAberto) return;
  const trilha = trilhasEmUso().find((t) => t.slug === botao.dataset.trilha);
  const indice = Number(botao.dataset.indice);
  if (!trilha || !trilha.licoes[indice]) return;
  const fe = modoConta() && trilha.servidor ? feDaRevisaoNaConta : FE_REVISAO;
  const jaRevisada = missaoRevisada(trilha.slug, trilha.licoes[indice].slug);
  const balao = document.createElement('div');
  balao.className = jaRevisada ? 'no-revisar no-revisar-feita' : 'no-revisar';
  balao.setAttribute('role', 'dialog');
  balao.innerHTML = jaRevisada ? `
    <span class="no-revisar-selo">${icone('estrela')} ${tr('Missão revisada')}</span>
    <strong class="no-revisar-titulo">${tt('revisar_titulo', { n: indice + 1, titulo: trilha.licoes[indice].titulo })}</strong>` : `
    <span class="no-revisar-selo">${icone('check')} ${tt('revisar_feita')}</span>
    <strong class="no-revisar-titulo">${tt('revisar_titulo', { n: indice + 1, titulo: trilha.licoes[indice].titulo })}</strong>
    <button type="button" class="no-revisar-botao">
      <span>${tt('revisar_botao')}</span>
      <span class="no-revisar-fe">${estrelaDaFe('pequena')} ${tt('revisar_fe', { n: fe })}</span>
    </button>`;
  lugar.classList.add('com-revisar');
  lugar.appendChild(balao);
  if (!jaRevisada) balao.querySelector('.no-revisar-botao').addEventListener('click', (evento) => {
    evento.stopPropagation();
    fecharBalaoDeRevisao();
    abrirNoDaTrilha(trilha.slug, indice);
  });
  setTimeout(() => {
    document.addEventListener('click', fecharBalaoAoClicarFora, true);
    document.addEventListener('keydown', fecharBalaoComEsc);
  }, 0);
  const caixa = balao.getBoundingClientRect();
  const largura = document.documentElement.clientWidth;
  const meio = (caixa.left + caixa.right) / 2;
  const metade = balao.offsetWidth / 2;
  let desvio = 0;
  if (meio + metade > largura - 12) desvio = largura - 12 - (meio + metade);
  if (meio - metade + desvio < 12) desvio = 12 - (meio - metade);
  if (desvio) balao.style.setProperty('--desvio', `${Math.round(desvio)}px`);
  if (caixa.bottom > window.innerHeight - 12 && balao.scrollIntoView) balao.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function abrirNoDaTrilha(slugTrilha, indice) {
  const todasAsTrilhas = trilhasEmUso();
  const pedida = todasAsTrilhas.find((t) => t.slug === slugTrilha);
  const listaDeTrilhas = todasAsTrilhas.filter((t) => cursoDaTrilha(t) === cursoDaTrilha(pedida));
  const posicaoDaTrilha = listaDeTrilhas.findIndex((t) => t.slug === slugTrilha);
  const trilha = listaDeTrilhas[posicaoDaTrilha];
  if (!trilha || !trilha.licoes[indice]) return;
  const anteriorDaLista = posicaoDaTrilha > 0 ? listaDeTrilhas[posicaoDaTrilha - 1] : null;
  if (anteriorDaLista && !trilhaConcluida(anteriorDaLista, carregarProgressoTrilhas())) {
    mostrarAvisoTrilhas(tt('conclua_trilha', { santo: anteriorDaLista.santo }));
    return;
  }

  const estado = carregarProgressoTrilhas();
  renovarSantidade(estado);
  salvarProgressoTrilhas(estado);

  if (!licaoDesbloqueada(trilha, indice, estado)) {
    mostrarAvisoTrilhas(tt('conclua_missao'));
    return;
  }
  if (!perfilEhInfantil() && estado.santidade <= 0) {
    mostrarAvisoTrilhas(tt('santidade_renovando', { min: minutosParaProximaSantidade(estado), santo: trilha.santo }));
    return;
  }
  const perguntasDaMissao = trilha.licoes[indice].conteudo ? trilha.licoes[indice].conteudo.length : 0;
  if (!perfilEhInfantil() && !(modoConta() && trilha.servidor) && perguntasDaMissao > estado.santidade) {
    mostrarAvisoTrilhas(tt('santidade_pouca', { n: perguntasDaMissao, tem: estado.santidade, min: minutosParaProximaSantidade(estado) }));
    return;
  }
  if (modoConta() && trilha.servidor) {
    iniciarLicaoDoServidor(trilha, indice);
    return;
  }
  const idioma = idiomaDasTrilhas();
  if (perfilDeCrianca() && !conteudoKidsPronto(idioma)) {
    carregarAtividadesKids().then(() => {
      const pronta = trilhasLocais().find((t) => t.slug === trilha.slug) || trilha;
      iniciarLicao(pronta, indice);
    });
    return;
  }
  iniciarLicao(trilha, indice);
}

let licaoAtual = null;

function embaralhar(lista) {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function perguntaAtual() {
  return licaoAtual.licao.conteudo[licaoAtual.fila[0]];
}

function iniciarLicao(trilha, indice) {
  const licao = trilha.licoes[indice];
  licaoAtual = {
    trilha,
    indice,
    licao,
    fila: licao.conteudo.map((_, i) => i),
    total: licao.conteudo.length,
    corretas: 0,
    primeiraTentativa: {},
    selecao: null,
    montagem: null,
    verificada: false,
    acertouAtual: false,
    santidadeAcabou: false,
    finalizada: false,
  };
  if (typeof guardarComoEstavaAntesDaMissao === 'function') guardarComoEstavaAntesDaMissao();
  mudarDeView('view-licao');
  renderizarCabecalhoDaMissao(trilha, indice, licao);
  avisarMascote('licao');
  renderizarPerguntaAtual();
}

function renderizarCabecalhoDaMissao(trilha, indice, licao) {
  const cabecalho = document.getElementById('licao-santo');
  if (!cabecalho) return;
  cabecalho.innerHTML = `
    <span class="licao-santo-foto" id="licao-santo-foto"><svg class="card-img-placeholder" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><use href="#icon-aureola"></use></svg></span>
    <span class="licao-santo-textos">
      <strong>${trilha.santo}</strong>
      <small>${tt('missao_de', { n: indice + 1, total: trilha.licoes.length, titulo: licao.titulo })}</small>
    </span>`;
  const santo = santoParaFotoDaTrilha(trilha);
  if (santo && typeof buscarImagemSanto === 'function') {
    buscarImagemSanto(santo).then((url) => {
      const alvo = document.getElementById('licao-santo-foto');
      if (url && alvo) alvo.innerHTML = `<img src="${url}" alt="${trilha.santo}">`;
    });
  }
}

function mostrarGastoDeSantidade() {
  const lugar = document.querySelector('.licao-santidade');
  if (!lugar || perfilEhInfantil() || (typeof contaComSantidadeInfinita === 'function' && contaComSantidadeInfinita())) return;
  lugar.classList.remove('gastou');
  void lugar.offsetWidth;
  lugar.classList.add('gastou');
  const menos = document.createElement('span');
  menos.className = 'licao-santidade-menos';
  menos.textContent = '-1';
  lugar.appendChild(menos);
  setTimeout(() => menos.remove(), 1200);
}

function atualizarTopoDaLicao() {
  const barra = document.getElementById('licao-barra-preenchida');
  const santidadeEl = document.getElementById('licao-santidade');
  if (barra && licaoAtual) {
    const feitas = licaoAtual.servidor
      ? licaoAtual.servidor.respondidas + (licaoAtual.verificada ? 1 : 0)
      : licaoAtual.corretas + (licaoAtual.verificada && licaoAtual.acertouAtual ? 1 : 0);
    barra.style.width = `${Math.round((feitas / licaoAtual.total) * 100)}%`;
  }
  if (santidadeEl) {
    if (perfilEhInfantil() || (typeof contaComSantidadeInfinita === 'function' && contaComSantidadeInfinita())) {
      santidadeEl.textContent = '∞';
    } else {
      const estado = carregarProgressoTrilhas();
      renovarSantidade(estado);
      santidadeEl.textContent = `${estado.santidade}`;
    }
  }
}

function prepararRodapeDaLicao(textoBotao, habilitado, classeExtra) {
  const feedback = document.getElementById('licao-feedback');
  const botao = document.getElementById('licao-botao');
  if (feedback) { feedback.className = 'licao-feedback'; feedback.innerHTML = ''; }
  if (botao) {
    botao.className = `licao-botao${classeExtra ? ' ' + classeExtra : ''}`;
    botao.textContent = textoBotao;
    botao.disabled = !habilitado;
  }
}

function cenaDaPergunta(enunciado) {
  const amigo = typeof htmlDoAmigoEm === 'function' && licaoAtual && licaoAtual.licao ? htmlDoAmigoEm(amigoDaMissao(licaoAtual.licao.slug), 'fala') : '';
  if (!amigo) return `<h2 class="licao-enunciado">${enunciado}</h2>`;
  setTimeout(() => {
    const falando = document.querySelector('#licao-corpo .licao-cena-amigo .personagem[data-estado="fala"]');
    if (falando) falando.dataset.estado = 'parada';
  }, 2000);
  return `<div class="licao-cena"><div class="licao-cena-amigo" aria-hidden="true">${amigo}</div><h2 class="licao-enunciado">${enunciado}</h2></div>`;
}

function cenaDoFimDaMissao(chave, perfeita) {
  if (typeof htmlDoAmigoEm !== 'function') return `<div class="licao-fim-icone">${icone('estrela')}</div>`;
  const lumi = typeof desenhoDaLumi === 'function' ? `<div class="licao-fim-amigo licao-fim-lumi"><span class="lumi personagem personagem-lumi" data-estado="concluiu" data-rosto="feliz" data-bracos="cima">${desenhoDaLumi()}</span></div>` : '';
  return `<div class="licao-fim-cena" aria-hidden="true"><div class="licao-fim-amigo">${htmlDoAmigoEm(amigoDaMissao(chave), perfeita ? 'vitoria' : 'feliz')}</div>${lumi}</div>`;
}

function amigoDaCenaReage(estado, depois, espera) {
  const amigo = document.querySelector('#licao-corpo .licao-cena-amigo .personagem');
  if (!amigo) return;
  clearTimeout(amigo.temporizador);
  amigo.dataset.estado = 'parada';
  void amigo.getBoundingClientRect();
  amigo.dataset.estado = estado;
  if (depois) amigo.temporizador = setTimeout(() => { if (amigo.isConnected) amigo.dataset.estado = depois; }, espera);
}

function renderizarPerguntaAtual() {
  const corpo = document.getElementById('licao-corpo');
  if (!corpo || !licaoAtual) return;

  licaoAtual.selecao = null;
  licaoAtual.verificada = false;
  licaoAtual.acertouAtual = false;
  prepararRodapeDaLicao(tt('verificar'), false);
  atualizarTopoDaLicao();

  const p = perguntaAtual();

  if (p.tipo === 'multipla') {
    const opcoes = embaralhar(p.opcoes.map((texto, i) => ({ texto, correta: i === p.correta, original: i })));
    licaoAtual.montagem = { opcoes };
    corpo.innerHTML = `
      <p class="licao-tipo">${tt('escolha_certa')}</p>
      ${cenaDaPergunta(p.enunciado)}
      <div class="licao-opcoes">
        ${opcoes.map((o, i) => `<button class="licao-opcao" data-opcao="${i}">${o.texto}</button>`).join('')}
      </div>`;
    avisarMascote('pergunta', { tipo: p.tipo, enunciado: p.enunciado, opcoes: opcoes.map((o) => o.texto) });
  } else if (p.tipo === 'vf') {
    licaoAtual.montagem = {};
    corpo.innerHTML = `
      <p class="licao-tipo">${tt('vf_titulo')}</p>
      ${cenaDaPergunta(p.enunciado)}
      <div class="licao-opcoes licao-vf">
        <button class="licao-opcao" data-vf="true">${tt('verdadeiro')}</button>
        <button class="licao-opcao" data-vf="false">${tt('falso')}</button>
      </div>`;
    avisarMascote('pergunta', { tipo: p.tipo, enunciado: p.enunciado });
  } else {
    let ordem = embaralhar(p.blocos.map((_, i) => i));
    if (ordem.length > 1 && ordem.every((v, i) => v === i)) ordem = ordem.slice(1).concat(ordem[0]);
    licaoAtual.montagem = { ordem };
    licaoAtual.selecao = [];
    corpo.innerHTML = `
      <p class="licao-tipo">${tt('monte_frase')}</p>
      ${cenaDaPergunta(p.enunciado)}
      <div class="ordenar-resposta" id="ordenar-resposta"></div>
      <div class="ordenar-banco" id="ordenar-banco"></div>`;
    renderizarOrdenar();
    avisarMascote('pergunta', { tipo: p.tipo, enunciado: p.enunciado, opcoes: ordem.map((i) => p.blocos[i]) });
    return;
  }

  corpo.querySelectorAll('.licao-opcao').forEach((botao) => {
    botao.addEventListener('click', () => {
      if (licaoAtual.verificada) return;
      corpo.querySelectorAll('.licao-opcao').forEach((b) => b.classList.remove('selecionada'));
      botao.classList.add('selecionada');
      if (botao.dataset.opcao !== undefined) selecionarResposta(Number(botao.dataset.opcao));
      else selecionarResposta(botao.dataset.vf === 'true');
    });
  });
}

function selecionarResposta(valor) {
  if (!licaoAtual || licaoAtual.verificada) return;
  licaoAtual.selecao = valor;
  const botao = document.getElementById('licao-botao');
  if (botao) botao.disabled = false;
}

function renderizarOrdenar() {
  const p = perguntaAtual();
  const resposta = document.getElementById('ordenar-resposta');
  const banco = document.getElementById('ordenar-banco');
  if (!resposta || !banco) return;
  const escolhidos = licaoAtual.selecao;

  resposta.innerHTML = escolhidos
    .map((original, pos) => `<button class="ordenar-bloco" data-pos="${pos}">${p.blocos[original]}</button>`)
    .join('');
  banco.innerHTML = licaoAtual.montagem.ordem
    .map((original) => {
      const usado = escolhidos.includes(original);
      return `<button class="ordenar-bloco${usado ? ' usado' : ''}" data-original="${original}"${usado ? ' disabled' : ''}>${p.blocos[original]}</button>`;
    })
    .join('');

  resposta.querySelectorAll('.ordenar-bloco').forEach((b) => {
    b.addEventListener('click', () => removerBlocoOrdenar(Number(b.dataset.pos)));
  });
  banco.querySelectorAll('.ordenar-bloco').forEach((b) => {
    b.addEventListener('click', () => adicionarBlocoOrdenar(Number(b.dataset.original)));
  });

  const botao = document.getElementById('licao-botao');
  if (botao) botao.disabled = escolhidos.length !== p.blocos.length;
}

function adicionarBlocoOrdenar(original) {
  if (!licaoAtual || licaoAtual.verificada || licaoAtual.selecao.includes(original)) return;
  licaoAtual.selecao.push(original);
  renderizarOrdenar();
}

function removerBlocoOrdenar(pos) {
  if (!licaoAtual || licaoAtual.verificada) return;
  licaoAtual.selecao.splice(pos, 1);
  renderizarOrdenar();
}

function respostaEstaCerta() {
  const p = perguntaAtual();
  if (p.tipo === 'multipla') return !!licaoAtual.montagem.opcoes[licaoAtual.selecao].correta;
  if (p.tipo === 'vf') return licaoAtual.selecao === p.correta;
  return licaoAtual.selecao.length === p.blocos.length && licaoAtual.selecao.every((v, i) => v === i);
}

function textoDaRespostaCerta(p) {
  if (p.tipo === 'multipla') return p.opcoes[p.correta];
  if (p.tipo === 'vf') return p.correta ? tt('verdadeiro') : tt('falso');
  if (p.ordemCerta) return p.ordemCerta.map((i) => p.blocos[i]).join(' ');
  return p.blocos.join(' ');
}

function marcarRespostasNaTela(certo) {
  const corpo = document.getElementById('licao-corpo');
  if (!corpo) return;
  const p = perguntaAtual();
  if (p.tipo === 'ordenar') {
    const resposta = document.getElementById('ordenar-resposta');
    if (resposta) resposta.classList.add(certo ? 'certa' : 'errada');
    return;
  }
  corpo.querySelectorAll('.licao-opcao').forEach((botao) => {
    const ehCerta = p.tipo === 'multipla'
      ? licaoAtual.montagem.opcoes[Number(botao.dataset.opcao)].correta
      : (botao.dataset.vf === 'true') === p.correta;
    if (ehCerta) botao.classList.add('certa');
    else if (botao.classList.contains('selecionada')) botao.classList.add('errada');
    botao.disabled = true;
  });
}

function verificarRespostaAtual() {
  if (!licaoAtual || licaoAtual.verificada) return;
  const p = perguntaAtual();
  if (licaoAtual.selecao === null) return;
  if (p.tipo === 'ordenar' && licaoAtual.selecao.length !== p.blocos.length) return;

  if (licaoAtual.servidor) {
    verificarRespostaNoServidor();
    return;
  }

  const certo = respostaEstaCerta();
  licaoAtual.gastouSantidade = false;

  if (!certo || !perfilEhInfantil()) {
    const estado = carregarProgressoTrilhas();
    renovarSantidade(estado);
    perderSantidade(estado);
    salvarProgressoTrilhas(estado);
    const restam = licaoAtual.fila.length - (certo ? 1 : 0);
    licaoAtual.santidadeAcabou = estado.santidade <= 0 && restam > 0;
    licaoAtual.gastouSantidade = true;
  }
  mostrarResultadoDaResposta(certo);
}

function mostrarResultadoDaResposta(certo) {
  const p = perguntaAtual();
  const indice = licaoAtual.fila[0];
  licaoAtual.verificada = true;
  licaoAtual.acertouAtual = certo;
  if (licaoAtual.primeiraTentativa[indice] === undefined) licaoAtual.primeiraTentativa[indice] = certo;

  atualizarTopoDaLicao();
  if (licaoAtual.gastouSantidade) mostrarGastoDeSantidade();
  marcarRespostasNaTela(certo);

  const fraseDaLumi = avisarMascote('resposta', {
    certo,
    explicacao: p.explicacao,
    respostaCerta: certo ? null : textoDaRespostaCerta(p),
    semRepetir: !!licaoAtual.servidor,
  });

  const feedback = document.getElementById('licao-feedback');
  const botao = document.getElementById('licao-botao');
  if (feedback) {
    const elogios = tt('elogios');
    feedback.className = `licao-feedback mostrar ${certo ? 'certo' : 'errado'}`;
    feedback.innerHTML = certo
      ? `<strong>${fraseDaLumi || elogios[Math.floor(Math.random() * elogios.length)]}</strong><p>${p.explicacao}</p>`
      : `<strong>${fraseDaLumi || tt('quase')}</strong><p><b>${tt('resposta_certa')}</b> ${textoDaRespostaCerta(p)}</p><p>${p.explicacao}</p>`;
    amigoDaCenaReage(certo ? 'feliz' : 'ops', certo ? null : 'triste', 1100);
  }
  if (botao) {
    botao.className = `licao-botao ${certo ? 'certo' : 'errado'}`;
    botao.textContent = tt('continuar');
    botao.disabled = false;
  }
  somDaLicao(certo ? 'certo' : 'errado');
}

function continuarLicao() {
  if (!licaoAtual) return;
  if (licaoAtual.santidadeAcabou) {
    mostrarFimSemSantidade();
    return;
  }
  if (licaoAtual.servidor) {
    if (licaoAtual.acertouAtual) licaoAtual.corretas += 1;
    licaoAtual.servidor.respondidas += 1;
    licaoAtual.fila.shift();
    if (licaoAtual.fila.length === 0) finalizarLicaoNoServidor();
    else renderizarPerguntaAtual();
    return;
  }
  if (licaoAtual.acertouAtual) {
    licaoAtual.fila.shift();
    licaoAtual.corretas += 1;
  } else {
    licaoAtual.fila.push(licaoAtual.fila.shift());
  }
  if (licaoAtual.fila.length === 0) {
    finalizarLicao();
    return;
  }
  renderizarPerguntaAtual();
}

function finalizarLicao() {
  const { trilha, licao, total } = licaoAtual;
  const acertosDePrimeira = Object.values(licaoAtual.primeiraTentativa).filter(Boolean).length;
  const vaiVoar = typeof vooDaLumiPodeTocar === 'function' && vooDaLumiPodeTocar();
  const folgaDoVoo = vaiVoar ? DURACAO_DO_VOO_DA_LUMI : 0;

  const estado = carregarProgressoTrilhas();
  const anterior = estado.licoes[licao.slug];
  if (anterior) marcarMissaoRevisada(trilha.slug, licao.slug);
  const trilhaJaConcluida = trilhaConcluida(trilha, estado);
  if (trilha.santoId && typeof ganharCarta === 'function') setTimeout(() => { if (!trilhaJaConcluida && trilhaConcluida(trilha, carregarProgressoTrilhas())) ganharCarta(trilha.santoId); }, 1500 + folgaDoVoo);
  const feGanha = anterior ? FE_REVISAO : FE_BASE_LICAO + FE_POR_ACERTO_DE_PRIMEIRA * acertosDePrimeira;
  estado.fe += feGanha;
  estado.licoes[licao.slug] = {
    concluidaEm: new Date().toISOString(),
    melhorAcertos: Math.max(anterior ? anterior.melhorAcertos : 0, acertosDePrimeira),
    total,
  };

  let insigniaNova = false;
  if (trilhaConcluida(trilha, estado) && !estado.insignias[trilha.slug]) {
    estado.insignias[trilha.slug] = new Date().toISOString();
    insigniaNova = true;
  }
  const hojeDaMissao = dataLocalISO(new Date());
  if (typeof marcarMissaoDeHojeNoWidget === 'function') marcarMissaoDeHojeNoWidget();
  if (typeof contarMissaoParaAvaliar === 'function') contarMissaoParaAvaliar();
  const ofensivaSubiu = estado.diaDaUltimaMissao !== hojeDaMissao;
  estado.diaDaUltimaMissao = hojeDaMissao;
  const perfeita = acertosDePrimeira === total && !anterior;
  salvarProgressoTrilhas(estado);

  licaoAtual.finalizada = true;
  licaoAtual.corretas = total;
  atualizarTopoDaLicao();

  const mostrarFimDaMissao = () => {
  const corpo = document.getElementById('licao-corpo');
  if (corpo) {
    corpo.innerHTML = `
      <div class="licao-fim">
        ${insigniaNova ? medalhaGrandeAnimada(trilha) : (typeof cenaDoFimDaMissao === 'function' ? cenaDoFimDaMissao(licao.slug, perfeita) : `<div class="licao-fim-icone">${icone('estrela')}</div>`)}
        <h2>${tt('missao_concluida')}</h2>
        <p class="licao-fim-sub">${licao.titulo} · ${trilha.titulo}</p>
        <div class="licao-fim-dados">
          <div class="licao-fim-dado licao-fim-fe">${estrelaDaFe('fe-grande')}<strong id="licao-fe-ganha">+${feGanha}</strong><span>${tt('de_fe')}</span></div>
          <div class="licao-fim-dado"><strong>${acertosDePrimeira}/${total}</strong><span>${tt('de_primeira')}</span></div>
        </div>
        ${insigniaNova ? `
        <div class="insignia-conquistada">
          <h3>${tt('insignia_de', { santo: trilha.santo })}</h3>
          <p>${tt('ganhou_medalha', { medalha: nomeDaMedalha(trilha) })}</p>
          ${typeof todasAsTrilhasConcluidas === 'function' && todasAsTrilhasConcluidas() ? `<div class="certificado-botoes-fim"><button type="button" class="certificado-botao todas" data-certificado-todas>${tr('Ver meu certificado')}</button></div>` : ''}
        </div>` : ''}
      </div>`;
  }
  avisarMascote('concluiu', { medalha: insigniaNova });
  prepararRodapeDaLicao(tt('continuar'), true);
  if (licaoAtual) licaoAtual.passosDoFim = typeof montarPassosDoFim === 'function' ? montarPassosDoFim({ ofensivaSubiu, ofensivaAntes: Math.max(0, (Number(estado.ofensiva) || 0) - 1), ofensivaDepois: Number(estado.ofensiva) || 0 }) : [];
  };
  if (vaiVoar) {
    tocarVooDaLumi({
      titulo: tt('missao_concluida'),
      texto: `+${feGanha} ${tt('de_fe')}`,
      aoEstourar: () => somDaLicao('fim'),
      aoRevelar: () => {
        mostrarFimDaMissao();
        animarChegadaDoFimDaMissao(feGanha);
      },
    });
  } else {
    somDaLicao('fim');
    mostrarFimDaMissao();
  }
  if (perfeita && !perfilEhInfantil() && typeof oferecerCompartilharMissaoPerfeita === 'function') {
    setTimeout(() => oferecerCompartilharMissaoPerfeita({ trilha, licao, chave: null }), 1600 + folgaDoVoo);
  }
}

function mostrarFimSemSantidade() {
  const { trilha } = licaoAtual;
  const estado = carregarProgressoTrilhas();
  renovarSantidade(estado);
  licaoAtual.finalizada = true;

  const corpo = document.getElementById('licao-corpo');
  if (corpo) {
    corpo.innerHTML = `
      <div class="licao-fim">
        <div class="licao-fim-icone">${icone('pomba')}</div>
        <h2>${tt('santidade_acabou')}</h2>
        <p class="licao-fim-sub">${tt('santidade_renova', { intervalo: MINUTOS_PARA_RENOVAR_SANTIDADE, min: minutosParaProximaSantidade(estado) })}</p>
        ${trilha.santoId ? `<button class="btn-ask-ai" id="licao-ler-historia">${tt('ler_enquanto', { santo: trilha.santo })}</button>` : ''}
      </div>`;
    const lerHistoria = document.getElementById('licao-ler-historia');
    if (lerHistoria) {
      lerHistoria.addEventListener('click', () => {
        licaoAtual = null;
        avisarMascote('saiu');
        showDetail(trilha.santoId);
      });
    }
  }
  avisarMascote('semSantidade');
  prepararRodapeDaLicao(tt('voltar_trilhas'), true);
}

function fecharJanelaDeSairDaLicao() {
  const modal = document.getElementById('sair-licao-modal');
  if (modal) modal.classList.remove('active');
  document.removeEventListener('keydown', escParaContinuarNaLicao);
}

function escParaContinuarNaLicao(evento) {
  if (evento.key === 'Escape') fecharJanelaDeSairDaLicao();
}

function perguntarSeSaiDaLicao() {
  let modal = document.getElementById('sair-licao-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'sair-licao-modal';
    modal.className = 'search-modal';
    modal.innerHTML = `
      <div class="search-modal-content sair-licao" role="dialog" aria-modal="true" aria-labelledby="sair-licao-titulo">
        <div class="sair-licao-lumi"></div>
        <h2 id="sair-licao-titulo"></h2>
        <p class="sair-licao-texto"></p>
        <div class="sair-licao-botoes">
          <button type="button" class="licao-botao" id="sair-licao-continuar"></button>
          <button type="button" class="sair-licao-sair" id="sair-licao-sair"></button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelector('#sair-licao-continuar').addEventListener('click', fecharJanelaDeSairDaLicao);
    modal.querySelector('#sair-licao-sair').addEventListener('click', () => {
      fecharJanelaDeSairDaLicao();
      sairDaLicao(false);
    });
    modal.addEventListener('click', (evento) => { if (evento.target === modal) fecharJanelaDeSairDaLicao(); });
  }
  const lugarDaLumi = modal.querySelector('.sair-licao-lumi');
  lugarDaLumi.innerHTML = typeof desenhoDaLumi === 'function'
    ? `<div class="lumi" data-estado="triste" data-rosto="triste" data-bracos="baixo">${desenhoDaLumi()}</div>`
    : '';
  modal.querySelector('#sair-licao-titulo').textContent = tt('sair_titulo');
  modal.querySelector('.sair-licao-texto').textContent = tt('sair_texto');
  modal.querySelector('#sair-licao-continuar').textContent = tt('sair_continuar');
  modal.querySelector('#sair-licao-sair').textContent = tt('sair_sair');
  modal.classList.add('active');
  document.addEventListener('keydown', escParaContinuarNaLicao);
  setTimeout(() => {
    const continuar = modal.querySelector('#sair-licao-continuar');
    if (continuar) continuar.focus();
  }, 60);
}

function sairDaLicao(perguntarAntes) {
  if (perguntarAntes && licaoAtual && !licaoAtual.finalizada) {
    perguntarSeSaiDaLicao();
    return;
  }
  avisarMascote('saiu');
  const slug = licaoAtual ? licaoAtual.trilha.slug : null;
  const concluiu = !!(licaoAtual && licaoAtual.finalizada && licaoAtual.passosDoFim);
  licaoAtual = null;
  abrirTrilhas(slug);
  if (concluiu && typeof talvezConvidarParaOPlano === 'function') setTimeout(talvezConvidarParaOPlano, 700);
}

function aoClicarBotaoDaLicao() {
  if (!licaoAtual) return;
  if (licaoAtual.servidor && licaoAtual.servidor.enviando) return;
  if (licaoAtual.lendoHistoria) {
    licaoAtual.lendoHistoria = false;
    renderizarPerguntaAtual();
    return;
  }
  if (licaoAtual.finalizada) {
    if (typeof avancarFimDaMissao !== 'function') { sairDaLicao(false); return; }
    avancarFimDaMissao().then((mostrou) => { if (!mostrou && licaoAtual) sairDaLicao(false); });
  }
  else if (!licaoAtual.verificada) verificarRespostaAtual();
  else continuarLicao();
}

function abrirInsignias(slugParaAbrir) {
  const estado = carregarProgressoTrilhas();
  const trilhas = trilhasEmUso();
  const conquistadas = trilhas.filter((t) => trilhaConcluida(t, estado));

  let modal = document.getElementById('insignias-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'insignias-modal';
    modal.className = 'insignias-modal';
    modal.innerHTML = '<div class="insignias-caixa"><button class="insignias-fechar">&times;</button><div class="insignias-lista"><h2></h2><p class="insignias-resumo"></p><div class="insignias-grade"></div></div><div class="insignia-detalhe" hidden></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('insignias-fechar')) modal.classList.remove('aberto');
    });
  }

  const listaDeMedalhas = modal.querySelector('.insignias-lista');
  const detalhe = modal.querySelector('.insignia-detalhe');
  const mostrarLista = () => {
    detalhe.hidden = true;
    detalhe.innerHTML = '';
    listaDeMedalhas.hidden = false;
  };

  modal.querySelector('.insignias-fechar').setAttribute('aria-label', tt('fechar'));
  modal.querySelector('h2').textContent = tt('insignias_titulo');
  modal.querySelector('.insignias-resumo').textContent =
    tt('insignias_resumo', { feitas: conquistadas.length, total: trilhas.length });
  const grade = modal.querySelector('.insignias-grade');
  grade.innerHTML = trilhas.map((trilha) => {
    const tem = trilhaConcluida(trilha, estado);
    const feitas = trilha.licoes.filter((l) => estado.licoes[l.slug]).length;
    return `
      <button type="button" class="insignia-item ${tem ? 'conquistada' : ''}" data-medalha="${trilha.slug}" style="${variaveisDeCorDaTrilha(trilha)}">
        <span class="insignia-medalha">${desenhoDaMedalha(trilha, tem)}</span>
        <strong>${tem ? nomeDaMedalha(trilha) : trilha.medalha}</strong>
        <span class="insignia-santo">${trilha.santo}</span>
        <span class="insignia-progresso">${tem ? tt('conquistada') : tt('missoes_feitas', { feitas, total: trilha.licoes.length })}</span>
      </button>`;
  }).join('');
  grade.querySelectorAll('[data-medalha]').forEach((botao) => {
    botao.addEventListener('click', () => {
      const trilha = trilhas.find((item) => item.slug === botao.dataset.medalha);
      if (trilha) mostrarDetalheDaMedalha(modal, trilha, estado, mostrarLista);
    });
  });

  const alvo = slugParaAbrir ? trilhas.find((item) => item.slug === slugParaAbrir) : null;
  if (alvo) mostrarDetalheDaMedalha(modal, alvo, estado, mostrarLista);
  else mostrarLista();
  modal.classList.add('aberto');
}

function mostrarDetalheDaMedalha(modal, trilha, estado, voltar) {
  const detalhe = modal.querySelector('.insignia-detalhe');
  const listaDeMedalhas = modal.querySelector('.insignias-lista');
  const tem = trilhaConcluida(trilha, estado);
  const total = trilha.licoes.length;
  const feitas = trilha.licoes.filter((l) => estado.licoes[l.slug]).length;
  const porcento = Math.round((feitas / Math.max(1, total)) * 100);
  const quando = tem && estado.insignias ? dataDaMedalha(estado.insignias[trilha.slug]) : '';
  const significado = typeof significadoDaMedalha === 'function' ? significadoDaMedalha(trilha, idiomaDasTrilhas()) : '';
  detalhe.innerHTML = `
    <button type="button" class="insignia-voltar">${icone('voltar-seta')}<span>${tt('voltar_medalhas')}</span></button>
    <div class="insignia-detalhe-corpo${tem ? ' conquistada' : ''}" style="${variaveisDeCorDaTrilha(trilha)}">
      ${tem ? medalhaGrandeAnimada(trilha) : `<div class="medalha-palco">${desenhoDaMedalha(trilha, false, 'medalha-grande')}</div>`}
      <h3>${tem ? nomeDaMedalha(trilha) : tt('medalha_de', { m: trilha.medalha })}</h3>
      <p class="insignia-detalhe-santo">${trilha.santo}</p>
      ${significado ? `<div class="insignia-detalhe-significado"><strong>${tt('medalha_significado')}</strong><p>${significado}</p></div>` : ''}
      ${tem
        ? `<p class="insignia-detalhe-status">${icone('check')}<span>${quando ? tt('medalha_conquistada_em', { data: quando }) : tt('conquistada')}</span></p>`
        : `<div class="insignia-detalhe-progresso"><span class="trilha-progresso-barra"><span style="width:${porcento}%"></span></span><small>${tt('missoes_feitas', { feitas, total })}</small><p>${tt('medalha_como_ganhar', { total, santo: trilha.santo })}</p></div>`}
      <button type="button" class="licao-botao insignia-ir">${tt('ir_para_trilha')}</button>
    </div>`;
  listaDeMedalhas.hidden = true;
  detalhe.hidden = false;
  const caixa = modal.querySelector('.insignias-caixa');
  if (caixa) caixa.scrollTop = 0;
  detalhe.querySelector('.insignia-voltar').addEventListener('click', voltar);
  detalhe.querySelector('.insignia-ir').addEventListener('click', () => {
    modal.classList.remove('aberto');
    abrirTrilhas(trilha.slug);
  });
}

function converterPerguntaDoServidor(q) {
  const base = { idServidor: q.id, enunciado: escaparHtmlDaTrilha(textoNoIdioma(q.prompt)), explicacao: '' };
  const opcoes = listaNoIdioma(q.options).map(escaparHtmlDaTrilha);
  if (q.qtype === 'single') return Object.assign(base, { tipo: 'multipla', opcoes, correta: null });
  if (q.qtype === 'truefalse') return Object.assign(base, { tipo: 'vf', correta: null });
  return Object.assign(base, { tipo: 'ordenar', blocos: opcoes, ordemCerta: null });
}

function mensagemDeErroDaLicao(erro) {
  const texto = String((erro && erro.message) || '');
  if (texto.includes('account_suspended')) return 'Sua conta está suspensa. Enquanto isso, as trilhas ficam paradas, mas nada do seu progresso é apagado.';
  if (texto.includes('profile_suspended')) return 'Este perfil está suspenso. Enquanto isso, as trilhas ficam paradas para ele, mas nada do progresso é apagado. Os outros perfis da conta continuam normais.';
  if (texto.includes('santidade_insuficiente')) {
    const estado = estadoEmMemoriaDaConta || carregarProgressoTrilhas();
    const min = estado && Number.isFinite(estado.santidadeMarcadaEm) ? minutosParaProximaSantidade(estado) : MINUTOS_PARA_RENOVAR_SANTIDADE;
    return tt('santidade_pouca', { n: Number((erro && erro.details) || 0) || 3, tem: estado ? estado.santidade : 0, min });
  }
  if (texto.includes('no_santidade')) return tt('erro_sem_santidade');
  if (texto.includes('perfil_trancado')) {
    const membro = typeof obterMembroAtivo === 'function' ? obterMembroAtivo() : null;
    return membro && membro.tipo === 'crianca'
      ? 'Este perfil está descansando por enquanto. Chame um adulto da sua casa.'
      : 'Este perfil está guardado, porque o plano da conta libera menos perfis. Veja os planos para usá-lo de novo.';
  }
  if (texto.includes('lesson_locked')) return tt('conclua_missao');
  if (texto.includes('lesson_empty')) return tt('erro_sem_perguntas');
  return tt('erro_abrir');
}

async function iniciarLicaoDoServidor(trilha, indice) {
  const resumo = trilha.licoes[indice];
  const membro = typeof obterMembroAtivo === 'function' ? obterMembroAtivo() : null;
  if (!membro || !resumo) return;

  let dados;
  try {
    const { data, error } = await supabaseCliente.rpc('start_lesson', { _pid: membro.id, _lid: resumo.id });
    if (error) throw error;
    dados = data;
  } catch (erro) {
    mostrarAvisoTrilhas(mensagemDeErroDaLicao(erro));
    return;
  }

  const conteudo = (dados.questions || []).map(converterPerguntaDoServidor);
  if (conteudo.length === 0) {
    mostrarAvisoTrilhas(tt('erro_sem_perguntas'));
    return;
  }
  const licao = { slug: resumo.slug, id: resumo.id, titulo: resumo.titulo, conteudo };
  licaoAtual = {
    trilha,
    indice,
    licao,
    fila: conteudo.map((_, i) => i),
    total: conteudo.length,
    corretas: 0,
    primeiraTentativa: {},
    selecao: null,
    montagem: null,
    verificada: false,
    acertouAtual: false,
    santidadeAcabou: false,
    finalizada: false,
    lendoHistoria: false,
    servidor: { tentativa: dados.attempt_id, respondidas: 0, enviando: false },
  };
  if (typeof guardarComoEstavaAntesDaMissao === 'function') guardarComoEstavaAntesDaMissao();
  if (typeof dados.santidade === 'number' && estadoEmMemoriaDaConta) estadoEmMemoriaDaConta.santidade = dados.santidade;

  mudarDeView('view-licao');
  renderizarCabecalhoDaMissao(trilha, indice, licao);
  if (dados.revisao) {
    licaoAtual.revisao = true;
    const subtitulo = document.querySelector('.licao-santo-textos small');
    if (subtitulo) subtitulo.textContent = tt('revisao_de', { n: indice + 1, titulo: licao.titulo });
  }
  avisarMascote('licao');
  const historia = textoNoIdioma(dados.story);
  if (historia) mostrarHistoriaDaLicao(historia);
  else renderizarPerguntaAtual();
}

function mostrarHistoriaDaLicao(texto) {
  const corpo = document.getElementById('licao-corpo');
  if (!corpo || !licaoAtual) return;
  licaoAtual.lendoHistoria = true;
  atualizarTopoDaLicao();
  corpo.innerHTML = `
    <p class="licao-tipo">${tt('leia_antes')}</p>
    <div class="licao-historia">${escaparHtmlDaTrilha(texto)}</div>`;
  prepararRodapeDaLicao(tt('comecar'), true);
  avisarMascote('historia', { texto });
}

async function verificarRespostaNoServidor() {
  const p = perguntaAtual();
  const servidor = licaoAtual.servidor;
  if (servidor.enviando) return;

  let resposta;
  if (p.tipo === 'multipla') resposta = { index: licaoAtual.montagem.opcoes[licaoAtual.selecao].original };
  else if (p.tipo === 'vf') resposta = { value: licaoAtual.selecao === true };
  else resposta = { order: licaoAtual.selecao.slice() };

  servidor.enviando = true;
  const botao = document.getElementById('licao-botao');
  if (botao) { botao.disabled = true; botao.textContent = tt('verificando'); }

  let resultado;
  try {
    const { data, error } = await supabaseCliente.rpc('submit_answer', {
      _attempt: servidor.tentativa,
      _qid: p.idServidor,
      _answer: resposta,
    });
    if (error) throw error;
    resultado = data;
  } catch (erro) {
    servidor.enviando = false;
    if (botao) { botao.disabled = false; botao.textContent = tt('verificar'); }
    mostrarAvisoTrilhas(tt('erro_conferir'));
    return;
  }
  servidor.enviando = false;

  const chave = resultado.answer || {};
  if (p.tipo === 'multipla') {
    p.correta = chave.index;
    licaoAtual.montagem.opcoes.forEach((o) => { o.correta = o.original === chave.index; });
  } else if (p.tipo === 'vf') {
    p.correta = chave.value === true;
  } else {
    p.ordemCerta = Array.isArray(chave.order) ? chave.order : null;
  }
  p.explicacao = escaparHtmlDaTrilha(textoNoIdioma(resultado.explanation));

  if (typeof resultado.santidade === 'number' && estadoEmMemoriaDaConta) {
    const estado = estadoEmMemoriaDaConta;
    if (estado.santidade >= SANTIDADE_MAXIMA && resultado.santidade < SANTIDADE_MAXIMA) estado.santidadeMarcadaEm = Date.now();
    estado.santidade = resultado.santidade;
  }
  licaoAtual.santidadeAcabou = !!resultado.failed;
  licaoAtual.gastouSantidade = resultado.gastou === undefined ? !resultado.correct : !!resultado.gastou;
  mostrarResultadoDaResposta(!!resultado.correct);
}

function estrelasDaMissao(quantas) {
  return [1, 2, 3].map((n) => icone('estrela', n <= quantas ? 'estrela-acesa' : 'estrela-apagada')).join('');
}

async function finalizarLicaoNoServidor() {
  const { trilha, licao, total } = licaoAtual;
  const vaiVoar = typeof vooDaLumiPodeTocar === 'function' && vooDaLumiPodeTocar();
  const folgaDoVoo = vaiVoar ? DURACAO_DO_VOO_DA_LUMI : 0;
  licaoAtual.finalizada = true;
  if (licaoAtual.revisao) marcarMissaoRevisada(trilha.slug, licao.slug);
  licaoAtual.servidor.respondidas = total;
  atualizarTopoDaLicao();
  prepararRodapeDaLicao(tt('salvando'), false);
  const corpo = document.getElementById('licao-corpo');

  let r;
  try {
    const { data, error } = await supabaseCliente.rpc('finish_lesson', { _attempt: licaoAtual.servidor.tentativa });
    if (error) throw error;
    r = data;
  } catch (erro) {
    if (corpo) corpo.innerHTML = `<div class="licao-fim"><h2>${tt('erro_salvar_titulo')}</h2><p class="licao-fim-sub">${tt('erro_salvar_texto')}</p></div>`;
    prepararRodapeDaLicao(tt('voltar_trilhas'), true);
    return;
  }
  if (r.status === 'failed') {
    mostrarFimSemSantidade();
    return;
  }

  const estado = estadoEmMemoriaDaConta;
  const jaTinhaInsignia = estado ? trilhaConcluida(trilha, estado) : true;
  const jaFeita = !!(estado && estado.licoes[licao.slug]);
  const perfeita = Number(r.total) > 0 && Number(r.correct) === Number(r.total) && !jaFeita;
  if (estado) {
    estado.fe = r.faith_total;
    estado.ofensiva = r.streak;
    if (typeof r.santidade === 'number') estado.santidade = r.santidade;
    estado.licoes[licao.slug] = { concluidaEm: new Date().toISOString(), estrelas: r.stars };
  }
  const insigniaNova = !!estado && !jaTinhaInsignia && trilhaConcluida(trilha, estado);
  if (insigniaNova) estado.insignias[trilha.slug] = new Date().toISOString();
  if (insigniaNova && trilha.santoId && typeof ganharCarta === 'function') setTimeout(() => ganharCarta(trilha.santoId), 1500 + folgaDoVoo);
  const membro = typeof obterMembroAtivo === 'function' ? obterMembroAtivo() : null;
  const antesDaMissao = membro ? { fe: membro.fe, ofensiva: membro.ofensiva } : {};
  const ofensivaSubiu = !!membro && Number(r.streak) > Number(antesDaMissao.ofensiva || 0);
  if (membro) Object.assign(membro, { fe: r.faith_total, ofensiva: r.streak, santidade: r.santidade });
  if (typeof marcarMissaoDeHojeNoWidget === 'function') marcarMissaoDeHojeNoWidget();
  if (typeof contarMissaoParaAvaliar === 'function') contarMissaoParaAvaliar();

  const mostrarFimDaMissao = () => {
  if (corpo) {
    corpo.innerHTML = `
      <div class="licao-fim">
        ${insigniaNova ? medalhaGrandeAnimada(trilha) : (typeof cenaDoFimDaMissao === 'function' ? cenaDoFimDaMissao(licao.slug, Number(r.stars) >= 3) : `<div class="licao-fim-icone">${icone('estrela')}</div>`)}
        <h2>${tt('missao_concluida')}</h2>
        <p class="licao-fim-sub">${licao.titulo} · ${trilha.titulo}</p>
        <div class="licao-estrelas" aria-label="${tt('estrelas', { n: r.stars })}">${estrelasDaMissao(r.stars)}</div>
        <div class="licao-fim-dados">
          <div class="licao-fim-dado licao-fim-fe">${estrelaDaFe('fe-grande')}<strong id="licao-fe-ganha">+${r.faith_awarded}</strong><span>${tt('de_fe')}</span></div>
          <div class="licao-fim-dado"><strong>${r.correct}/${r.total}</strong><span>${tt('acertos')}</span></div>
        </div>
        ${r.fe_dobro && typeof svgDoFrasco === 'function' ? `<p class="licao-fim-bonus">${svgDoFrasco('fe_dobro', 22)}${tr('Fé em dobro!')}</p>` : ''}
        ${Number(r.protecao_usada) > 0 && typeof svgDoFrasco === 'function' ? `<p class="licao-fim-bonus">${svgDoFrasco('protecao', 22)}${tr('Seu frasco guardou a ofensiva!')}</p>` : ''}
        ${insigniaNova ? `
        <div class="insignia-conquistada">
          <h3>${tt('insignia_de', { santo: trilha.santo })}</h3>
          <p>${tt('ganhou_medalha', { medalha: nomeDaMedalha(trilha) })}</p>
          ${typeof todasAsTrilhasConcluidas === 'function' && todasAsTrilhasConcluidas() ? `<div class="certificado-botoes-fim"><button type="button" class="certificado-botao todas" data-certificado-todas>${tr('Ver meu certificado')}</button></div>` : ''}
        </div>` : ''}
      </div>`;
  }
  avisarMascote('concluiu', { medalha: insigniaNova });
  if (r.bau_ofensiva && typeof mostrarAvisoTrilhas === 'function') setTimeout(() => mostrarAvisoTrilhas(tr('Você ganhou um baú pela ofensiva de {n} dias!', { n: r.streak })), 1800);
  prepararRodapeDaLicao(tt('continuar'), true);
  if (licaoAtual) licaoAtual.passosDoFim = typeof montarPassosDoFim === 'function' ? montarPassosDoFim({ ofensivaSubiu, ofensivaAntes: Number(antesDaMissao.ofensiva) || 0, ofensivaDepois: Number(r.streak) || 0 }) : [];
  };
  if (vaiVoar) {
    tocarVooDaLumi({
      titulo: tt('missao_concluida'),
      texto: `+${r.faith_awarded} ${tt('de_fe')}`,
      aoEstourar: () => somDaLicao('fim'),
      aoRevelar: () => {
        mostrarFimDaMissao();
        animarChegadaDoFimDaMissao(Number(r.faith_awarded) || 0);
      },
    });
  } else {
    somDaLicao('fim');
    mostrarFimDaMissao();
  }
  if (membro && membro.tipo === 'adulto') {
    (async () => {
      const mostrouMarco = typeof verificarNovoMarco === 'function'
        ? await verificarNovoMarco({ resultado: r, antes: antesDaMissao, insigniaNova, trilha })
        : false;
      if (mostrouMarco) return;
      if (perfeita && typeof oferecerCompartilharMissaoPerfeita === 'function') {
        setTimeout(() => oferecerCompartilharMissaoPerfeita({ trilha, licao, chave: licao.id ? `missao-${licao.id}` : null }), 1100);
        return;
      }
      if (Number(r.streak) >= 2 && typeof oferecerLembreteDaOfensiva === 'function') oferecerLembreteDaOfensiva();
    })();
  }
}

function iniciarTrilhas() {
  const botaoInsignias = document.getElementById('trilhas-abrir-insignias');
  if (botaoInsignias) botaoInsignias.addEventListener('click', abrirInsignias);
  const atalho = document.getElementById('nav-trilhas');
  if (atalho) atalho.addEventListener('click', () => abrirTrilhas());

  const voltar = document.getElementById('btn-back-trilhas');
  if (voltar) voltar.addEventListener('click', () => mudarDeView('view-home'));

  const fechar = document.getElementById('licao-fechar');
  if (fechar) fechar.addEventListener('click', () => sairDaLicao(true));

  const botao = document.getElementById('licao-botao');
  if (botao) botao.addEventListener('click', aoClicarBotaoDaLicao);
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof rodarComSeguranca === 'function') rodarComSeguranca('trilhas dos santos', iniciarTrilhas);
  else iniciarTrilhas();
});
