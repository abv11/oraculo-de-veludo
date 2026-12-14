(function () {
  "use strict";
  const suits = {
    "Paus": {
      element: "Fogo", astrology: "Áries, Leão e Sagitário",
      theme: "iniciativa, empreendimento, trabalho ativo e vontade",
      domain: "seus projetos e sua energia para colocá-los em movimento",
      reverse: "impulsividade, atraso ou falta de combustível para manter a iniciativa",
      love: "No amor, observe a iniciativa, a atração e a disposição para construir algo em conjunto.",
      work: "No trabalho e nas finanças, planeje o uso de energia e recursos antes de iniciar uma nova empreitada.",
      spirit: "O Fogo convida a reconhecer o desejo e escolher uma ação que possa ser sustentada."
    },
    "Copas": {
      element: "Água", astrology: "Câncer, Escorpião e Peixes",
      theme: "afetos, vínculos, receptividade e bem-estar emocional",
      domain: "suas relações, sua intimidade e aquilo que nutre o coração",
      reverse: "sentimentos guardados, expectativas idealizadas ou troca emocional desigual",
      love: "No amor, observe a confiança, a reciprocidade e a maneira como cada pessoa expressa cuidado.",
      work: "No trabalho e nas finanças, considere a satisfação emocional sem perder de vista acordos concretos.",
      spirit: "A Água pede escuta sensível e limites claros para acolher sem se abandonar."
    },
    "Espadas": {
      element: "Ar", astrology: "Gêmeos, Libra e Aquário",
      theme: "pensamento, comunicação, decisão e resolução de tensões",
      domain: "suas ideias, conversas importantes e a maneira como lida com um conflito",
      reverse: "confusão, palavra precipitada ou pensamento que gira sem produzir clareza",
      love: "No amor, fale com honestidade e escute sem transformar uma diferença em acusação.",
      work: "No trabalho e nas finanças, confira informações, prazos e acordos antes de decidir.",
      spirit: "O Ar convida a nomear uma crença e distinguir evidência de interpretação."
    },
    "Ouros": {
      element: "Terra", astrology: "Touro, Virgem e Capricórnio",
      theme: "recursos, trabalho, corpo e segurança cotidiana",
      domain: "sua rotina, seus recursos materiais e o que pode crescer com constância",
      reverse: "insegurança, recurso mal administrado ou apego que impede uma mudança necessária",
      love: "No amor, valorize presença consistente, cuidado cotidiano e compromissos realistas.",
      work: "No trabalho e nas finanças, organize recursos, avalie prioridades e avance passo a passo.",
      spirit: "A Terra recorda que presença e cuidado se praticam também nas tarefas simples."
    }
  };
  const ranks = [
    ["Ás","o início de uma oportunidade concreta"],
    ["Dois","uma escolha que exige conciliar duas prioridades"],
    ["Três","uma cooperação que pode fortalecer o progresso"],
    ["Quatro","uma base que oferece segurança e pede manutenção"],
    ["Cinco","uma dificuldade que revela a necessidade de adaptação"],
    ["Seis","uma transição ou troca que busca maior equilíbrio"],
    ["Sete","uma avaliação paciente do esforço já investido"],
    ["Oito","uma fase de prática, dedicação e habilidade crescente"],
    ["Nove","a maturidade para proteger e apreciar o que foi conquistado"],
    ["Dez","a conclusão de um ciclo e a responsabilidade pelo que ele deixa"],
    ["Valete","uma mensagem, curiosidade ou aprendizagem ainda em formação"],
    ["Rainha","uma postura madura, receptiva e capaz de compreender nuances"],
    ["Rei","uma postura experiente que organiza e responde pelas decisões"]
  ];
  const polarity = {
    "Ás":"sim","Dois":"talvez","Três":"sim","Quatro":"sim","Cinco":"não",
    "Seis":"sim","Sete":"talvez","Oito":"sim","Nove":"sim","Dez":"talvez",
    "Valete":"sim","Rainha":"sim","Rei":"sim"
  };
  const cards = [];
  Object.keys(suits).forEach(function (suit) {
    ranks.forEach(function (rank, index) {
      const info = suits[suit];
      const rankName = rank[0];
      const phrase = rank[1];
      const court = index > 9;
      const upright = "Esta carta indica " + phrase + " no campo de " + info.theme + ". " +
        "A situação pede atenção a " + info.domain + "; observe onde a imagem de " + rankName +
        " se manifesta nas escolhas presentes." +
        (court ? " Como figura da corte, pode representar uma pessoa ou uma atitude que você está aprendendo a expressar." : "");
      const reversed = "O mesmo tema pode encontrar demora ou descompasso: " + info.reverse +
        ". Examine " + info.domain + " com calma e diferencie uma dificuldade temporária de um padrão que precisa mudar." +
        (court ? " Se representar uma pessoa, avalie ações concretas e preserve limites respeitosos." : "");
      cards.push({
        id: "playing-" + suit.toLowerCase() + "-" + rankName.toLowerCase(),
        name: rankName + " de " + suit, deck: "playing", group: "playing",
        suit: suit, rank: rankName, number: rankName, element: info.element,
        astrology: info.astrology,
        keywords: phrase + ", " + info.element.toLowerCase() + ", " + info.theme,
        upright: upright, reversed: reversed, love: info.love, work: info.work,
        spirit: info.spirit, polarity: polarity[rankName]
      });
    });
  });
  window.PLAYING_CARDS = cards;
})();
