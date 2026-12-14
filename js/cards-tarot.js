(function () {
  "use strict";
  const majors = [
    ["O Louco","0","ar espontâneo","Urano","começo, liberdade, confiança","Uma travessia começa sem mapa completo. A curiosidade abre caminhos e a experiência ensinará o que ainda não pode ser previsto.","A pressa ou o receio de compromisso pode transformar liberdade em descuido. Faça uma pausa e reconheça os riscos reais antes de saltar.","No amor, favorece vínculos leves e autênticos; no trabalho, experimentação e iniciativa. Seu conselho é dar o primeiro passo com presença, sem abandonar o discernimento.","talvez"],
    ["O Mago","I","ar e fogo","Mercúrio","iniciativa, habilidade, foco","Recursos, palavras e intenção estão disponíveis para transformar uma ideia em ação. Escolha um objetivo e use com cuidado o que já sabe fazer.","Dispersão, promessas sem execução ou uso pouco transparente da própria influência pedem revisão. Reúna os recursos antes de tentar convencer os outros.","No amor, conversa franca e presença; no trabalho, iniciativa bem articulada. Alinhe intenção, palavra e gesto para que sua habilidade produza algo concreto.","sim"],
    ["A Sacerdotisa","II","água","Lua","intuição, silêncio, mistério","Nem toda resposta amadurece em voz alta. Observe os sinais sutis, estude o contexto e permita que a intuição dialogue com os fatos.","Silenciar necessidades ou tratar uma impressão como certeza pode confundir. Procure informação confiável e dê nome ao que está sentindo.","No amor, acolha a intimidade e os limites; no trabalho, pesquise antes de revelar planos. O silêncio pode ser fértil quando não substitui uma conversa necessária.","talvez"],
    ["A Imperatriz","III","terra","Vênus","criação, cuidado, abundância","Uma ideia pode florescer quando recebe tempo, beleza e cuidado. Nutra o corpo, as relações e os projetos sem exigir resultados imediatos.","Excesso de zelo, dependência do conforto ou energia criativa bloqueada pedem equilíbrio. Cuidar também significa estabelecer limites e permitir autonomia.","No amor, afeto generoso; no trabalho, crescimento por colaboração e qualidade. Invista no que deseja ver florescer, sem confundir abundância com excesso.","sim"],
    ["O Imperador","IV","fogo","Áries","estrutura, autoridade, proteção","Organização e limites claros oferecem um chão seguro para agir. Assuma responsabilidade e transforme intenção em plano sustentável.","Rigidez, controle ou resistência a rever uma regra podem estreitar as possibilidades. Diferencie liderança protetora de imposição.","No amor, confiança exige respeito mútuo; no trabalho, favorece estratégia e responsabilidade. Construa uma estrutura firme que ainda permita escuta e adaptação.","sim"],
    ["O Hierofante","V","terra","Touro","tradição, ensino, valores","Aprendizado, mentoria ou uma prática compartilhada podem oferecer orientação. Investigue quais valores sustentam sua escolha e quais merecem ser renovados.","Uma regra herdada talvez já não sirva; obediência automática pode apagar sua voz. Examine a tradição sem desprezar a experiência pessoal.","No amor, acordos e valores comuns; no trabalho, estudo, orientação e instituições. Aprenda com quem veio antes sem entregar a outra pessoa sua autonomia.","talvez"],
    ["Os Enamorados","VI","ar","Gêmeos","escolha, vínculo, coerência","Uma decisão importante pede coerência entre desejo, valores e compromisso. A conexão cresce quando há escolha consciente e conversa honesta.","Indecisão, incompatibilidade de valores ou busca de aprovação podem dificultar a escolha. Não prometa o que não deseja sustentar.","No amor, reciprocidade e diálogo; no trabalho, alianças e decisões alinhadas. Escolha aquilo que pode defender com honestidade diante de si e dos outros.","sim"],
    ["O Carro","VII","água","Câncer","direção, disciplina, movimento","Forças diferentes podem avançar juntas quando há direção e disciplina. Tome as rédeas do que está ao seu alcance e mantenha o rumo.","A pressa, a disputa interna ou o desejo de controlar tudo pode desviar o percurso. Reavalie o destino antes de acelerar.","No amor, iniciativa com respeito ao ritmo de ambos; no trabalho, foco e avanço planejado. A vitória mais sólida concilia vontade com atenção ao caminho.","sim"],
    ["A Força","VIII","fogo","Leão","coragem, compaixão, domínio próprio","Coragem paciente e gentileza podem lidar com uma situação intensa sem violência. Confie na firmeza que nasce da autoconsciência.","Esgotamento, reação impulsiva ou vergonha da própria vulnerabilidade pedem cuidado. Não confunda força com suportar tudo em silêncio.","No amor, coragem para conversar com delicadeza; no trabalho, perseverança sem coerção. Regule a intensidade antes de agir.","sim"],
    ["O Eremita","IX","terra","Virgem","introspecção, prudência, busca","Recolhimento e estudo podem revelar a próxima etapa. Procure uma orientação sábia sem esperar que alguém decida por você.","Isolamento prolongado ou excesso de análise pode impedir o encontro com a vida. Peça ajuda e transforme a reflexão em um pequeno passo.","No amor, espaço individual favorece clareza; no trabalho, pesquisa cuidadosa. Afaste o ruído por um momento, mas mantenha uma ponte com quem pode apoiar.","talvez"],
    ["A Roda da Fortuna","X","fogo e água","Júpiter","ciclo, mudança, oportunidade","Uma fase está mudando e nem tudo depende de controle pessoal. Perceba tendências, aproveite oportunidades responsáveis e prepare-se para adaptar o plano.","Resistir ao ciclo ou atribuir cada resultado ao acaso reduz sua margem de ação. Identifique o que pode ser ajustado e o que precisa ser aceito.","No amor, a relação atravessa um novo ciclo; no trabalho, mudanças podem abrir alternativas. Responda com flexibilidade e preserve aquilo que é essencial.","talvez"],
    ["A Justiça","XI","ar","Libra","equilíbrio, responsabilidade, verdade","Fatos, consequências e compromissos precisam ser considerados com imparcialidade. Uma escolha clara pode restaurar equilíbrio, ainda que exija responsabilidade.","Uma avaliação enviesada, uma decisão adiada ou a dureza consigo mesmo pede correção. Busque evidências e escute as partes envolvidas.","No amor, honestidade e acordos justos; no trabalho, decisões documentadas e responsabilidades claras. Seja tão rigoroso com os fatos quanto compassivo com as pessoas.","sim"],
    ["O Enforcado","XII","água","Netuno","pausa, perspectiva, entrega","Uma pausa voluntária permite olhar a situação por outro ângulo. Soltar uma expectativa antiga pode abrir espaço para compreensão nova.","Esperar indefinidamente ou sacrificar-se sem propósito não é entrega sábia. Defina o que está escolhendo pausar e por quanto tempo.","No amor, mude a perspectiva antes de concluir; no trabalho, uma revisão pode ser mais útil que insistir. A pausa deve servir à consciência, não ao apagamento de si.","talvez"],
    ["A Morte","XIII","água","Escorpião","fim, transformação, renovação","Uma etapa chegou à conclusão e sua transformação pede espaço. Reconhecer uma perda ou encerramento permite investir energia no que pode nascer depois.","Apego ao que terminou pode prolongar o sofrimento, enquanto mudanças precipitadas podem ignorar o luto. Faça a transição com respeito pelo tempo necessário.","No amor, uma forma de se relacionar muda; no trabalho, encerre ciclos e planeje a passagem. Deixe partir o que não pode continuar igual.","talvez"],
    ["A Temperança","XIV","fogo e água","Sagitário","moderação, integração, cura","Elementos diferentes podem encontrar uma medida habitável. Misture perspectivas com paciência e procure um ritmo que possa ser mantido.","Desequilíbrio, impaciência ou tentativa de agradar a todos pode diluir suas necessidades. Ajuste gradualmente e observe o efeito de cada mudança.","No amor, diálogo e reparação cuidadosa; no trabalho, cooperação e constância. Prefira uma combinação sustentável a uma solução extrema.","sim"],
    ["O Diabo","XV","terra","Capricórnio","apego, desejo, consciência","Desejo, poder e hábito merecem ser vistos sem vergonha e sem ingenuidade. Nomear um vínculo limitante devolve opções de escolha.","Culpa, negação ou dependência podem manter um ciclo que já custa caro. Procure apoio seguro e transforme consciência em limites concretos.","No amor, observe acordos, ciúme e reciprocidade; no trabalho, examine incentivos e limites. Reconhecer uma corrente é o primeiro passo para decidir o que fazer com ela.","não"],
    ["A Torre","XVI","fogo","Marte","ruptura, revelação, reconstrução","Uma estrutura instável pode ser revelada por uma mudança abrupta. Proteja o que é essencial e use a verdade para reconstruir sobre bases melhores.","A negação dos sinais ou a tentativa de controlar cada consequência aumenta a tensão. Reduza danos, procure apoio e não confunda uma ruptura com seu valor pessoal.","No amor, uma verdade pede conversa e reconstrução; no trabalho, revise planos frágeis. Estabilize o presente antes de decidir o formato do futuro.","não"],
    ["A Estrela","XVII","ar e água","Aquário","esperança, serenidade, inspiração","Depois do desgaste, um horizonte de esperança e autenticidade começa a aparecer. Pequenos gestos de cuidado ajudam a recuperar confiança.","Desânimo, comparação ou exposição excessiva podem apagar a própria fonte de inspiração. Recupere energia longe da cobrança por resultados imediatos.","No amor, confiança cresce com sinceridade; no trabalho, retome uma visão que faça sentido. Permita-se esperança acompanhada de ações simples e possíveis.","sim"],
    ["A Lua","XVIII","água","Peixes","imaginação, incerteza, sonho","A situação ainda contém zonas pouco claras; sonhos e emoções revelam perguntas, não necessariamente fatos. Avance com atenção e confirme impressões.","Medo ou suposição pode ser confundido com evidência, mas evitar toda emoção também mantém a névoa. Procure dados, descanso e uma conversa segura.","No amor, pergunte em vez de presumir; no trabalho, verifique detalhes antes de concluir. Dê espaço à imaginação sem entregá-la o governo da realidade.","talvez"],
    ["O Sol","XIX","fogo","Sol","clareza, vitalidade, alegria","Clareza, vitalidade e reconhecimento podem aquecer a situação. Compartilhe a alegria e perceba o que está funcionando de maneira concreta.","Cansaço, necessidade de aprovação ou otimismo forçado pode esconder algo que precisa de cuidado. Celebre sem exigir que tudo esteja perfeito.","No amor, presença e generosidade; no trabalho, visibilidade e confiança. Reconheça o progresso sem transformar sucesso em obrigação de felicidade constante.","sim"],
    ["O Julgamento","XX","fogo","Plutão","chamado, avaliação, renovação","Uma revisão honesta do passado pode mostrar o que está pronto para ser retomado ou encerrado. Escute o chamado sem apagar as consequências de escolhas anteriores.","Autocrítica implacável, culpa ou resistência a aprender pode prender você numa versão antiga de si. Distinga responsabilidade de condenação permanente.","No amor, conversas de reparação ou decisões claras; no trabalho, reavalie um propósito. Responda ao que aprendeu com um compromisso possível no presente.","sim"],
    ["O Mundo","XXI","terra","Saturno","conclusão, integração, plenitude","Um ciclo alcança integração e merece ser reconhecido. Reúna o que aprendeu, celebre o esforço e considere qual horizonte se abre agora.","Uma conclusão adiada ou a sensação de que nada jamais basta pode impedir o fechamento. Identifique o que realmente falta e reconheça o que já foi realizado.","No amor, maturidade e entendimento compartilhado; no trabalho, conclusão e reconhecimento. Termine com presença antes de iniciar outra jornada.","sim"]
  ];

  const suitData = {
    "Paus": {
      element: "Fogo", astrology: "Áries, Leão e Sagitário",
      frame: "A energia de Paus coloca o tema no campo da vontade, da criação e da iniciativa.",
      reverseFrame: "Em Paus, a dificuldade pode aparecer como impulso disperso, impaciência ou energia criativa em baixa.",
      love: "No amor, observe a iniciativa, a atração e a capacidade de manter viva uma intenção compartilhada.",
      work: "No trabalho e nas finanças, favorece criação e ação empreendedora; dê forma prática ao entusiasmo.",
      spirit: "Espiritualmente, cultive uma chama própria sem confundir inspiração com urgência."
    },
    "Copas": {
      element: "Água", astrology: "Câncer, Escorpião e Peixes",
      frame: "A energia de Copas coloca o tema no campo dos sentimentos, da imaginação e dos vínculos.",
      reverseFrame: "Em Copas, a dificuldade pode aparecer como emoção represada, idealização ou limites afetivos pouco claros.",
      love: "No amor, observe a disponibilidade emocional, a ternura e a reciprocidade dos vínculos.",
      work: "No trabalho e nas finanças, considere satisfação, colaboração e o valor das relações humanas.",
      spirit: "Espiritualmente, escute a sensibilidade e cuide para não tomar uma emoção passageira por destino."
    },
    "Espadas": {
      element: "Ar", astrology: "Gêmeos, Libra e Aquário",
      frame: "A energia de Espadas coloca o tema no campo do pensamento, da linguagem e da busca pela verdade.",
      reverseFrame: "Em Espadas, a dificuldade pode surgir como pensamento rígido, conflito evitado ou palavra usada sem cuidado.",
      love: "No amor, conversas honestas e escuta podem esclarecer desacordos sem transformar diferença em ataque.",
      work: "No trabalho e nas finanças, examine contratos, decisões e informações com método e clareza.",
      spirit: "Espiritualmente, observe suas narrativas mentais e teste interpretações contra os fatos."
    },
    "Ouros": {
      element: "Terra", astrology: "Touro, Virgem e Capricórnio",
      frame: "A energia de Ouros coloca o tema no campo do corpo, dos recursos, do trabalho e da continuidade.",
      reverseFrame: "Em Ouros, a dificuldade pode aparecer como insegurança material, apego ao controle ou esforço sem retorno sustentável.",
      love: "No amor, valorize presença consistente, cuidado cotidiano e acordos que respeitem as necessidades de ambos.",
      work: "No trabalho e nas finanças, privilegie planejamento, recursos disponíveis e passos que possam ser mantidos.",
      spirit: "Espiritualmente, encontre sentido no cuidado com o corpo, o tempo e o mundo material."
    }
  };

  const ranks = [
    ["Ás","semente e possibilidade","Uma oportunidade inaugural pede espaço e uma intenção simples.","Uma possibilidade não aproveitada ou uma hesitação pede que você reconheça o que deseja.","sim"],
    ["Dois","escolha e equilíbrio","Duas forças pedem diálogo, coordenação e uma escolha consciente.","A indecisão ou o desequilíbrio entre prioridades dificulta uma resposta inteira.","talvez"],
    ["Três","crescimento e colaboração","O primeiro desenvolvimento ganha forma por esforço compartilhado e aprendizado.","A colaboração pode falhar por falta de comunicação ou por crescimento apressado.","sim"],
    ["Quatro","estabilidade e estrutura","Uma base se consolida; reconhecer o que funciona cria espaço para descansar e planejar.","Uma estrutura pode estar rígida, ou a segurança pode depender de manutenção negligenciada.","sim"],
    ["Cinco","tensão e adaptação","Uma dificuldade testa recursos e convoca adaptação, honestidade e ajuda mútua.","A resistência ao conflito ou a insistência numa disputa pode prolongar um desgaste evitável.","não"],
    ["Seis","troca e transição","Uma passagem ou troca justa favorece movimento, apoio e recuperação de equilíbrio.","A reciprocidade pode estar desigual, ou uma transição precisa ser aceita com mais clareza.","sim"],
    ["Sete","avaliação e perseverança","O progresso exige avaliar prioridades, sustentar limites e escolher onde investir energia.","Dispersão, impaciência ou defesa excessiva pode desviar o esforço do que importa.","talvez"],
    ["Oito","prática e movimento","Dedicação e repetição consciente transformam intenção em habilidade e avanço perceptível.","Excesso de trabalho, atraso ou falta de atenção a detalhes pede um ritmo mais cuidadoso.","sim"],
    ["Nove","maturidade e resiliência","Experiência acumulada oferece resistência e a chance de apreciar o que foi conquistado.","Cansaço, isolamento ou vigilância constante pode custar mais do que a proteção que oferece.","sim"],
    ["Dez","culminação e responsabilidade","Um ciclo chega a um ponto de conclusão; distribua responsabilidades e colha o aprendizado.","Um fardo acumulado ou uma conclusão evitada pede redistribuição e encerramento consciente.","talvez"],
    ["Pajem","curiosidade e aprendizado","Uma atitude estudiosa e aberta favorece notícias, experimentação e aprendizado inicial.","Inexperiência, distração ou mensagem imatura pede checagem e mais prática antes de agir.","sim"],
    ["Cavaleiro","movimento e determinação","A busca ativa por um propósito pode acelerar mudanças quando há direção e consideração.","Pressa, insistência ou falta de compromisso pode transformar movimento em instabilidade.","talvez"],
    ["Rainha","presença e domínio interior","Maturidade receptiva permite compreender nuances, nutrir recursos e agir com autonomia.","Insegurança, controle ou cuidado excessivo pode obscurecer as próprias necessidades.","sim"],
    ["Rei","responsabilidade e domínio","Experiência e visão ampla ajudam a liderar, decidir e sustentar consequências.","Autoridade rígida ou excesso de confiança pede escuta, prestação de contas e flexibilidade.","sim"]
  ];

  function makeMinor(suit, rank) {
    const s = suitData[suit];
    const r = rank;
    const court = ["Pajem","Cavaleiro","Rainha","Rei"].indexOf(r[0]) >= 0;
    const name = r[0] + " de " + suit;
    const upright = r[2] + " " + s.frame + (court ? " Como figura da corte, descreve uma postura que pode ser assumida ou uma pessoa cuja influência merece ser percebida." : "");
    const reversed = r[3] + " " + s.reverseFrame + (court ? " Reveja se essa postura está madura e se a pessoa envolvida respeita os limites alheios." : "");
    const polar = r[4];
    return {
      id: "tarot-" + suit.toLowerCase() + "-" + r[0].toLowerCase().replace(/ /g, "-"),
      name: name, deck: "tarot", group: "minor", suit: suit, rank: r[0],
      number: r[0], element: s.element, astrology: s.astrology,
      keywords: r[1] + ", " + s.element.toLowerCase() + ", " + (court ? "figura da corte" : "ciclo"),
      upright: upright, reversed: reversed, love: s.love, work: s.work,
      spirit: s.spirit, polarity: polar
    };
  }

  const majorCards = majors.map(function (m, i) {
    const contexts = m[7].split("; no trabalho, ");
    const workAndAdvice = contexts[1] || "observe recursos, limites e prioridades com atenção.";
    const sentenceEnd = workAndAdvice.indexOf(". ");
    const workGuidance = sentenceEnd < 0 ? workAndAdvice : workAndAdvice.slice(0, sentenceEnd + 1);
    const spiritualGuidance = sentenceEnd < 0 ? "Reflita sobre como este arquétipo aparece em suas escolhas." : workAndAdvice.slice(sentenceEnd + 2);
    return {
      id: "major-" + i, name: m[0], deck: "tarot", group: "major", suit: "Arcanos Maiores",
      number: m[1], element: m[2], astrology: m[3], keywords: m[4],
      upright: m[5], reversed: m[6], love: contexts[0],
      work: "No trabalho e nas finanças, " + workGuidance,
      spirit: spiritualGuidance, polarity: m[8]
    };
  });
  const suits = ["Paus","Copas","Espadas","Ouros"];
  const minorCards = [];
  suits.forEach(function (suit) {
    ranks.forEach(function (rank) { minorCards.push(makeMinor(suit, rank)); });
  });
  window.TAROT_CARDS = majorCards.concat(minorCards);
})();
