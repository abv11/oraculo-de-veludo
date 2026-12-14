(function () {
  "use strict";
  const tarot = window.TAROT_CARDS || [];
  const playing = window.PLAYING_CARDS || [];
  const allCards = tarot.concat(playing);
  const spreads = {
    daily: {
      name: "Carta do Dia", description: "Uma carta para refletir sobre a energia e o conselho mais úteis para o momento.",
      positions: ["Conselho para o momento"]
    },
    yesno: {
      name: "Sim ou Não", description: "Três cartas oferecem um veredito simbólico: a maioria indica Sim, Não ou Talvez, com razões para ponderar.",
      positions: ["O que favorece", "O que desafia", "Tendência"]
    },
    timeline: {
      name: "Passado, Presente e Futuro", description: "Uma linha do tempo para observar influências anteriores, o momento atual e tendências possíveis.",
      positions: ["Passado", "Presente", "Futuro possível"]
    },
    advice: {
      name: "Situação, Obstáculo e Conselho", description: "Um diagnóstico prático para nomear o contexto, reconhecer a dificuldade e encontrar uma atitude útil.",
      positions: ["Situação", "Obstáculo", "Conselho"]
    },
    elements: {
      name: "Cruz Simples / Quatro Elementos", description: "Cinco cartas exploram a questão central por meio da ação, emoção, pensamento e realidade material.",
      positions: ["A Questão — Centro", "Fogo — Ação", "Água — Emoção", "Ar — Mente", "Terra — Matéria"]
    },
    horseshoe: {
      name: "Ferradura dos Caminhos", description: "Sete posições revelam contexto, influências ocultas, desafios, ambiente, conselho e resultado provável.",
      positions: ["Passado", "Presente", "Influências ocultas", "Obstáculos", "Ambiente", "Conselho", "Resultado possível"]
    },
    aphrodite: {
      name: "Templo de Afrodite", description: "Uma leitura relacional: pensamentos, sentimentos e ações de cada pessoa, além da tendência do vínculo.",
      positions: ["Pensamentos — Pessoa A", "Sentimentos — Pessoa A", "Ações — Pessoa A", "Pensamentos — Pessoa B", "Sentimentos — Pessoa B", "Ações — Pessoa B", "Futuro possível da relação"]
    },
    celtic: {
      name: "Cruz Celta Clássica", description: "Dez cartas para uma investigação ampla da questão, seus fatores internos, externos e tendências.",
      positions: ["Situação presente", "Desafio imediato", "Base da questão", "Passado recente", "Possibilidade consciente", "Futuro próximo", "Sua postura", "Ambiente", "Esperanças e receios", "Resultado possível"]
    }
  };
  const filters = [
    ["all","Todos"],["major","Arcanos Maiores"],["Paus","Paus"],["Copas","Copas"],
    ["Espadas","Espadas"],["Ouros","Ouros"],["playing","Baralho Comum"]
  ];
  const state = { activeFilter: "all", currentReading: null, sound: false, audio: null, toastTimer: null };
  const $ = function (selector, root) { return (root || document).querySelector(selector); };
  const $$ = function (selector, root) { return Array.from((root || document).querySelectorAll(selector)); };

  function showToast(message) {
    const node = $("#toast");
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { node.classList.remove("show"); }, 2800);
  }
  function readStored(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      showToast("Não foi possível ler os dados salvos neste navegador.");
      return fallback;
    }
  }
  function writeStored(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      showToast("O navegador não conseguiu salvar. Verifique o espaço disponível e as permissões.");
      return false;
    }
  }
  function getDeck() {
    const selection = $("#deck-select").value;
    if (selection === "major") return tarot.filter(function (card) { return card.group === "major"; });
    if (selection === "playing") return playing.slice();
    return tarot.slice();
  }
  function shuffle(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temporary = result[i];
      result[i] = result[j];
      result[j] = temporary;
    }
    return result;
  }
  function orientation(card) {
    return { card: card, reversed: $("#reversals-toggle").checked && Math.random() < 0.5 };
  }
  function cardFace(card, isBack, reversed) {
    const art = isBack ? window.CardArt.back() : window.CardArt.front(card);
    const rotation = !isBack && reversed ? ' style="transform:rotate(180deg)"' : "";
    return '<span class="card-face ' + (isBack ? "card-back" : "card-front") + '"' + rotation + '>' + art + "</span>";
  }
  function cardControl(card, revealed, reversed, className) {
    return '<button class="card-flipper ' + (revealed ? "revealed " : "") + (className || "") + '" type="button" aria-label="' +
      (revealed ? escapeHtml(card.name + (reversed ? ", invertida" : "")) : "Carta virada para baixo") + '">' +
      '<span class="card-inner">' + cardFace(card, true, false) + cardFace(card, false, reversed) + "</span></button>";
  }
  function escapeHtml(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function chosenSpread() { return spreads[$("#spread-select").value] || spreads.daily; }
  function startReading(manual) {
    const spread = chosenSpread();
    const deck = shuffle(getDeck());
    if (deck.length < spread.positions.length) {
      showToast("Este baralho não contém cartas suficientes para essa tiragem.");
      return;
    }
    state.currentReading = {
      spreadKey: $("#spread-select").value,
      spreadName: spread.name,
      question: $("#question").value.trim(),
      manual: manual,
      deck: deck,
      cards: manual ? [] : deck.slice(0, spread.positions.length).map(function (card) {
        return { card: card, reversed: $("#reversals-toggle").checked && Math.random() < 0.5, revealed: false };
      }),
      total: spread.positions.length,
      created: new Date().toISOString()
    };
    $("#reading-actions").classList.remove("hidden");
    $("#reading-results").classList.add("hidden");
    $("#reading-results").innerHTML = "";
    $("#reveal-all").classList.toggle("hidden", manual);
    $("#draw-status").textContent = manual ? "Escolha " + spread.positions.length + " cartas no leque." : "Clique em cada carta para revelar.";
    if (manual) renderManualFan(); else renderSlots();
    playPaper();
  }
  function renderSlots() {
    const reading = state.currentReading;
    const spread = spreads[reading.spreadKey];
    const board = document.createElement("div");
    board.className = "spread-board" + (reading.spreadKey === "celtic" ? " celtic" : "");
    reading.cards.forEach(function (item, index) {
      const slot = document.createElement("div");
      slot.className = "reading-slot";
      if (reading.spreadKey === "celtic") {
        const layout = [
          "grid-column:2;grid-row:2;",
          "grid-column:2;grid-row:2;z-index:2;",
          "grid-column:2;grid-row:3;",
          "grid-column:1;grid-row:2;",
          "grid-column:2;grid-row:1;",
          "grid-column:3;grid-row:2;",
          "grid-column:5;grid-row:1;",
          "grid-column:5;grid-row:2;",
          "grid-column:5;grid-row:3;",
          "grid-column:5;grid-row:4;"
        ];
        slot.style.cssText = layout[index];
        if (index === 1) slot.classList.add("crossing-card");
      }
      const revealed = !!item.revealed;
      slot.innerHTML = '<p class="position-label">' + escapeHtml(spread.positions[index]) + '</p>' +
        cardControl(item.card, revealed, item.reversed, "slot-card") +
        (revealed ? '<p class="card-title">' + escapeHtml(item.card.name) + (item.reversed ? " · Invertida" : "") + "</p>" : "");
      $(".card-flipper", slot).addEventListener("click", function () {
        if (!item.revealed) {
          item.revealed = true;
          playPaper();
          renderSlots();
          if (reading.cards.every(function (entry) { return entry.revealed; })) showInterpretation();
        }
      });
      board.appendChild(slot);
    });
    const table = $("#table-top");
    table.innerHTML = "";
    table.appendChild(board);
  }
  function renderManualFan() {
    const reading = state.currentReading;
    const pickedIds = reading.cards.map(function (entry) { return entry.card.id; });
    const fan = document.createElement("div");
    fan.className = "manual-fan";
    reading.deck.forEach(function (card, index) {
      const item = document.createElement("div");
      item.className = "fan-card" + (pickedIds.indexOf(card.id) >= 0 ? " picked" : "");
      item.style.setProperty("--fan-index", String(index));
      item.innerHTML = cardControl(card, false, false, "fan-back");
      const button = $(".card-flipper", item);
      button.disabled = pickedIds.indexOf(card.id) >= 0 || reading.cards.length >= reading.total;
      button.addEventListener("click", function () {
        if (button.disabled) return;
        reading.cards.push({ card: card, reversed: $("#reversals-toggle").checked && Math.random() < 0.5, revealed: true });
        playPaper();
        if (reading.cards.length === reading.total) {
          renderSlots();
          $("#draw-status").textContent = "Sua escolha está completa.";
          showInterpretation();
        } else {
          renderManualFan();
          $("#draw-status").textContent = "Você escolheu " + reading.cards.length + " de " + reading.total + " cartas.";
        }
      });
      fan.appendChild(item);
    });
    const table = $("#table-top");
    table.innerHTML = "";
    table.appendChild(fan);
  }
  function revealAll() {
    const reading = state.currentReading;
    if (!reading) return;
    reading.cards.forEach(function (item) { item.revealed = true; });
    renderSlots();
    showInterpretation();
    playPaper();
  }
  function polarityResult(cards) {
    let score = 0;
    cards.forEach(function (item) {
      const base = item.card.polarity === "sim" ? 1 : (item.card.polarity === "não" ? -1 : 0);
      score += item.reversed ? -base : base;
    });
    if (score > 0) return "A tendência é Sim: predominam cartas de abertura e apoio nesta leitura.";
    if (score < 0) return "A tendência é Não: predominam cartas de cautela, encerramento ou dificuldade.";
    return "A resposta é Talvez / Depende: as cartas mostram forças equilibradas ou circunstâncias que ainda precisam se esclarecer.";
  }
  function interpretationText(item) {
    return item.reversed ? item.card.reversed : item.card.upright;
  }
  function contextualInterpretation(item, position) {
    return "Na posição «" + position + "», a carta chama atenção para " + item.card.keywords.split(",")[0] + ". " + interpretationText(item);
  }
  function synthesisText(reading) {
    const themes = reading.cards.map(function (item) { return item.card.name + " (" + (item.reversed ? "invertida" : "normal") + ")"; });
    const keywords = reading.cards.map(function (item) { return item.card.keywords.split(",")[0]; });
    return "A sequência reúne " + themes.join(", ") + ". Os temas de " + keywords.join(", ") +
      " podem ser lidos em conjunto como um convite a observar a situação com contexto, reconhecer os recursos disponíveis e escolher um próximo passo coerente com seus valores. " +
      "Considere quais imagens despertam uma reação concreta e quais perguntas ainda precisam de informação ou conversa para encontrar resposta.";
  }
  function showInterpretation() {
    const reading = state.currentReading;
    if (!reading || reading.cards.length !== reading.total) return;
    const spread = spreads[reading.spreadKey];
    const container = $("#reading-results");
    let html = '<h2>Leitura e interpretação</h2>';
    if (reading.question) html += '<p><strong>Sua intenção:</strong> ' + escapeHtml(reading.question) + "</p>";
    reading.cards.forEach(function (item, index) {
      html += '<article class="interpretation"><h3>Posição ' + (index + 1) + ": " + escapeHtml(spread.positions[index]) + " — " + escapeHtml(item.card.name) + "</h3>" +
        '<p class="status">' + (item.reversed ? "Invertida" : "Normal") + " · " + escapeHtml(item.card.keywords) + "</p><p>" +
        escapeHtml(contextualInterpretation(item, spread.positions[index])) + "</p></article>";
    });
    if (reading.spreadKey === "yesno") html += '<div class="summary-box"><h2>Veredito simbólico</h2><p>' + escapeHtml(polarityResult(reading.cards)) + "</p></div>";
    html += '<div class="summary-box"><h2>Síntese geral da leitura</h2><p>' +
      escapeHtml(synthesisText(reading)) +
      "</p></div><div class=\"result-buttons\"><button class=\"outline-button\" id=\"copy-reading\" type=\"button\">Copiar leitura</button><button class=\"gold-button\" id=\"save-reading\" type=\"button\">Salvar no histórico</button></div>";
    container.innerHTML = html;
    container.classList.remove("hidden");
    $("#copy-reading").addEventListener("click", copyReading);
    $("#save-reading").addEventListener("click", saveReading);
  }
  function readingAsText() {
    const reading = state.currentReading;
    if (!reading) return "";
    const spread = spreads[reading.spreadKey];
    const lines = ["O Oráculo de Veludo — " + reading.spreadName];
    if (reading.question) lines.push("Pergunta: " + reading.question);
    reading.cards.forEach(function (item, index) {
      lines.push((index + 1) + ". " + spread.positions[index] + " — " + item.card.name + (item.reversed ? " (invertida)" : " (normal)"));
      lines.push(contextualInterpretation(item, spread.positions[index]));
    });
    if (reading.spreadKey === "yesno") lines.push(polarityResult(reading.cards));
    lines.push("Síntese: " + synthesisText(reading));
    return lines.join("\n");
  }
  function copyReading() {
    const text = readingAsText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast("Leitura copiada."); }).catch(function () { copyFallback(text); });
    } else copyFallback(text);
  }
  function copyFallback(text) {
    const field = document.createElement("textarea");
    field.value = text;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    showToast(copied ? "Leitura copiada." : "Não foi possível copiar. Selecione e copie o texto manualmente.");
  }
  function saveReading() {
    const reading = state.currentReading;
    if (!reading) return;
    const history = readStored("velvet-oracle-journal", []);
    history.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      date: new Date().toISOString(),
      question: reading.question,
      spreadName: reading.spreadName,
      spreadKey: reading.spreadKey,
      cards: reading.cards.map(function (item) {
        return { name: item.card.name, reversed: item.reversed, keywords: item.card.keywords, interpretation: interpretationText(item) };
      }),
      text: readingAsText(),
      reflection: ""
    });
    if (writeStored("velvet-oracle-journal", history)) {
      showToast("Leitura salva no seu diário.");
      renderJournal();
    }
  }
  function playPaper() {
    if (!state.sound) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!state.audio) state.audio = new AudioContext();
      const context = state.audio;
      if (context.state === "suspended") context.resume();
      const buffer = context.createBuffer(1, Math.floor(context.sampleRate * 0.16), context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      source.buffer = buffer;
      filter.type = "lowpass";
      filter.frequency.value = 1400;
      gain.gain.value = 0.045;
      source.connect(filter);
      filter.connect(gain);
      gain.connect(context.destination);
      source.start();
    } catch (error) {
      showToast("O áudio não está disponível neste navegador.");
      state.sound = false;
      $("#sound-toggle").textContent = "Som: mudo";
      $("#sound-toggle").setAttribute("aria-pressed", "false");
    }
  }
  function renderSpreadOptions() {
    const select = $("#spread-select");
    select.innerHTML = Object.keys(spreads).map(function (key) {
      return '<option value="' + key + '">' + escapeHtml(spreads[key].name) + " (" + spreads[key].positions.length + ")</option>";
    }).join("");
    updateSpreadDescription();
  }
  function updateSpreadDescription() {
    $("#spread-description").textContent = chosenSpread().description;
  }
  function renderFilters() {
    $("#grimoire-filters").innerHTML = filters.map(function (filter) {
      return '<button type="button" class="filter-chip ' + (state.activeFilter === filter[0] ? "active" : "") +
        '" data-filter="' + filter[0] + '" aria-pressed="' + (state.activeFilter === filter[0]) + '">' + filter[1] + "</button>";
    }).join("");
    $$(".filter-chip").forEach(function (button) {
      button.addEventListener("click", function () {
        state.activeFilter = button.dataset.filter;
        renderFilters();
        renderLibrary();
      });
    });
  }
  function matchesFilter(card, filter) {
    if (filter === "all") return true;
    if (filter === "major") return card.group === "major";
    if (filter === "playing") return card.deck === "playing";
    return card.suit === filter;
  }
  function renderLibrary() {
    const query = $("#card-search").value.trim().toLocaleLowerCase("pt-BR");
    const list = allCards.filter(function (card) {
      const text = [card.name, card.keywords, card.upright, card.suit, card.element, card.astrology].join(" ").toLocaleLowerCase("pt-BR");
      return matchesFilter(card, state.activeFilter) && (!query || text.indexOf(query) >= 0);
    });
    $("#result-count").textContent = list.length + (list.length === 1 ? " carta" : " cartas");
    $("#card-library").innerHTML = list.map(function (card, index) {
      return '<article class="library-card" data-card-id="' + escapeHtml(card.id) + '">' +
        cardControl(card, false, false, "library-art") + '<span class="library-card-name">' + escapeHtml(card.name) +
        '</span><span class="library-card-meta">' + escapeHtml(card.group === "major" ? "Arcano Maior" : card.deck === "playing" ? "Baralho comum" : card.suit) + "</span></article>";
    }).join("");
    $$(".library-card").forEach(function (button) {
      button.addEventListener("click", function () {
        const card = allCards.find(function (item) { return item.id === button.dataset.cardId; });
        if (card) openCardDialog(card);
      });
    });
  }
  function openCardDialog(card) {
    const body = $("#dialog-content");
    body.innerHTML = '<div class="dialog-card"><div class="dialog-art">' +
      cardControl(card, true, false, "dialog-art-card") +
      '<p class="subtitle">' + escapeHtml(card.element) + " · " + escapeHtml(card.astrology) + '</p></div><div class="dialog-text">' +
      '<h2 id="dialog-title">' + escapeHtml(card.name) + '</h2><p class="subtitle">' + escapeHtml(card.keywords) + '</p>' +
      '<h3>Significado na posição normal</h3><p>' + escapeHtml(card.upright) + '</p>' +
      '<h3>Significado na posição invertida</h3><p>' + escapeHtml(card.reversed) + '</p>' +
      '<h3>No amor</h3><p>' + escapeHtml(card.love) + '</p>' +
      '<h3>No trabalho e nas finanças</h3><p>' + escapeHtml(card.work) + '</p>' +
      '<h3>Conselho espiritual</h3><p>' + escapeHtml(card.spirit) + '</p></div></div>';
    $("#card-dialog").showModal();
  }
  function renderJournal() {
    const history = readStored("velvet-oracle-journal", []);
    const container = $("#journal-list");
    if (!history.length) {
      container.innerHTML = '<div class="journal-empty"><span class="eyebrow">❧ Ainda não há registros ❧</span><p>Quando uma leitura ressoar, escolha “Salvar no histórico” na mesa para guardá-la aqui.</p></div>';
      return;
    }
    container.innerHTML = history.map(function (entry) {
      const date = new Date(entry.date);
      const formatted = Number.isNaN(date.getTime()) ? "Data não disponível" : date.toLocaleString("pt-BR", { dateStyle: "long", timeStyle: "short" });
      return '<article class="journal-entry" data-entry-id="' + escapeHtml(entry.id) + '"><header><div><h2>' + escapeHtml(entry.spreadName) +
        '</h2><p class="journal-date">' + escapeHtml(formatted) + '</p></div><button class="delete-entry" type="button">Apagar</button></header>' +
        (entry.question ? "<p><strong>Intenção:</strong> " + escapeHtml(entry.question) + "</p>" : "") +
        '<p class="journal-cards"><strong>Cartas:</strong> ' + entry.cards.map(function (card) { return escapeHtml(card.name + (card.reversed ? " (invertida)" : "")); }).join(" · ") +
        '</p><details><summary>Ver leitura completa</summary><pre>' + escapeHtml(entry.text) + '</pre></details><label class="field-label">Reflexões pessoais</label>' +
        '<textarea class="journal-reflection" data-id="' + escapeHtml(entry.id) + '" placeholder="O que esta leitura despertou? O que deseja observar nos próximos dias?">' + escapeHtml(entry.reflection || "") +
        "</textarea></article>";
    }).join("");
    $$(".journal-reflection").forEach(function (textarea) {
      textarea.addEventListener("input", function () {
        const entries = readStored("velvet-oracle-journal", []);
        const entry = entries.find(function (item) { return item.id === textarea.dataset.id; });
        if (entry) {
          entry.reflection = textarea.value;
          writeStored("velvet-oracle-journal", entries);
        }
      });
    });
    $$(".delete-entry").forEach(function (button) {
      button.addEventListener("click", function () {
        const id = button.closest(".journal-entry").dataset.entryId;
        const remaining = readStored("velvet-oracle-journal", []).filter(function (entry) { return entry.id !== id; });
        if (writeStored("velvet-oracle-journal", remaining)) renderJournal();
      });
    });
  }
  function setup() {
    renderSpreadOptions();
    renderFilters();
    renderLibrary();
    renderJournal();
    $$(".nav-tab").forEach(function (button) {
      button.addEventListener("click", function () {
        $$(".nav-tab").forEach(function (tab) { tab.classList.toggle("active", tab === button); tab.setAttribute("aria-selected", String(tab === button)); });
        $$(".view").forEach(function (view) { view.classList.toggle("active", view.id === "view-" + button.dataset.view); });
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    $("#spread-select").addEventListener("change", updateSpreadDescription);
    $("#draw-auto").addEventListener("click", function () { startReading(false); });
    $("#draw-manual").addEventListener("click", function () { startReading(true); });
    $("#reveal-all").addEventListener("click", revealAll);
    $("#card-search").addEventListener("input", renderLibrary);
    $("#candle-toggle").addEventListener("click", function () {
      const enabled = document.body.classList.toggle("candlelight");
      $("#candle-toggle").setAttribute("aria-pressed", String(enabled));
    });
    $("#sound-toggle").addEventListener("click", function () {
      state.sound = !state.sound;
      $("#sound-toggle").textContent = state.sound ? "Som: ativo" : "Som: mudo";
      $("#sound-toggle").setAttribute("aria-pressed", String(state.sound));
      if (state.sound) playPaper();
    });
    $("#dialog-close").addEventListener("click", function () { $("#card-dialog").close(); });
    $("#card-dialog").addEventListener("click", function (event) {
      if (event.target === $("#card-dialog")) $("#card-dialog").close();
    });
    $("#deck-select").addEventListener("change", function () {
      if (state.currentReading) {
        state.currentReading = null;
        $("#reading-actions").classList.add("hidden");
        $("#reading-results").classList.add("hidden");
        $("#table-top").innerHTML = '<div class="table-placeholder"><span>✦</span><p>Escolha uma tiragem para abrir a mesa</p><span>✦</span></div>';
      }
    });
  }
  document.addEventListener("DOMContentLoaded", setup);
})();
