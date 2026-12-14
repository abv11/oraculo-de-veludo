(function () {
  "use strict";
  const suitGlyph = { "Paus": "♣", "Copas": "♥", "Espadas": "♠", "Ouros": "♦", "Arcanos Maiores": "✦" };
  const majorGlyphs = ["☼","☿","☾","♀","♜","✥","⚯","➤","∞","⌕","◉","⚖","◒","⌁","⚗","♄","ϟ","✧","☽","☼","♧","◎"];
  const palette = ["#6e2923","#314a3c","#4a3755","#80602b","#31505b","#75432b","#4d4b32"];
  const astroMarks = {
    "Áries":"♈","Touro":"♉","Gêmeos":"♊","Câncer":"♋","Leão":"♌","Virgem":"♍",
    "Libra":"♎","Escorpião":"♏","Sagitário":"♐","Capricórnio":"♑","Aquário":"♒",
    "Peixes":"♓","Urano":"♅","Mercúrio":"☿","Lua":"☽","Vênus":"♀","Júpiter":"♃",
    "Marte":"♂","Netuno":"♆","Plutão":"♇","Sol":"☉","Saturno":"♄"
  };
  function hash(value) {
    let result = 0;
    for (let i = 0; i < value.length; i += 1) result = (result * 31 + value.charCodeAt(i)) | 0;
    return Math.abs(result);
  }
  function escapeXml(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  }
  function displayNumber(card) {
    if (card.group === "major") return card.number;
    const numerals = {
      "Ás": "I", "Dois": "II", "Três": "III", "Quatro": "IV", "Cinco": "V",
      "Seis": "VI", "Sete": "VII", "Oito": "VIII", "Nove": "IX", "Dez": "X",
      "Pajem": "P", "Valete": "V", "Cavaleiro": "C", "Rainha": "D", "Rei": "R"
    };
    return numerals[card.rank] || card.number;
  }
  function back() {
    let stars = "";
    for (let i = 0; i < 12; i += 1) {
      const angle = (Math.PI * 2 * i) / 12;
      const x = 150 + Math.cos(angle) * 112;
      const y = 225 + Math.sin(angle) * 112;
      stars += '<path d="M' + x.toFixed(1) + " " + (y - 5).toFixed(1) + " L" + x.toFixed(1) + " " + (y + 5).toFixed(1) + " M" + (x - 5).toFixed(1) + " " + y.toFixed(1) + " L" + (x + 5).toFixed(1) + " " + y.toFixed(1) + '" stroke="#d4b35e" stroke-width="1"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450" role="img" aria-label="Verso ornamental de carta">' +
      '<defs><pattern id="back-hatch" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0" stroke="#d5b969" stroke-opacity=".12" stroke-width="1"/></pattern></defs>' +
      '<rect width="300" height="450" fill="#281619"/><rect x="10" y="10" width="280" height="430" rx="3" fill="url(#back-hatch)" stroke="#c59b43" stroke-width="2"/>' +
      '<rect x="19" y="19" width="262" height="412" fill="none" stroke="#d8bd76" stroke-width="1"/>' +
      '<path d="M150 40L260 225 150 410 40 225z M150 65L235 225 150 385 65 225z M40 225H260 M150 40V410" fill="none" stroke="#c59b43" stroke-width="1.2"/>' +
      '<circle cx="150" cy="225" r="77" fill="#241115" stroke="#d5b45e" stroke-width="2"/><circle cx="150" cy="225" r="63" fill="none" stroke="#d5b45e" stroke-width="1"/>' +
      '<path d="M150 158L163 212 217 225 163 238 150 292 137 238 83 225 137 212z" fill="#c59b43" fill-opacity=".12" stroke="#e0c779" stroke-width="1.5"/>' +
      '<circle cx="150" cy="225" r="25" fill="none" stroke="#e0c779" stroke-width="1.2"/><circle cx="150" cy="225" r="7" fill="#d2ad54"/>' +
      stars + '<path d="M24 24l16 16M276 24l-16 16M24 426l16-16M276 426l-16-16" stroke="#e0c779" stroke-width="2"/>' +
      '<text x="150" y="365" fill="#e0c779" text-anchor="middle" font-family="Cinzel,serif" font-size="12" letter-spacing="3">ORACULUM</text></svg>';
  }
  function front(card) {
    const seed = hash(card.id);
    const color = palette[seed % palette.length];
    const glyph = card.group === "major" ? majorGlyphs[seed % majorGlyphs.length] : (suitGlyph[card.suit] || "✦");
    const title = escapeXml(card.name);
    const index = card.group === "major" ? Number(card.number === "0" ? 0 : card.number.replace(/[IVXLCDM]/g, function (x) { return ({I:1,V:5,X:10,L:50,C:100,D:500,M:1000})[x]; })) : seed % 22;
    const stars = [];
    for (let i = 0; i < 9; i += 1) {
      const x = 55 + ((seed * (i + 11) + i * 41) % 190);
      const y = 110 + ((seed * (i + 5) + i * 67) % 225);
      stars.push('<path d="M' + x + " " + (y - 4) + "v8m-4-4h8\" stroke=\"#805d28\" stroke-width=\"1\" opacity=\".55\"/>");
    }
    const suitMark = card.suit === "Arcanos Maiores" ? '<circle cx="150" cy="226" r="72" fill="none" stroke="#c59b43" stroke-width="2"/><path d="M150 143L169 207 233 226 169 245 150 309 131 245 67 226 131 207z" fill="none" stroke="#c59b43" stroke-width="2"/>' :
      '<path d="M150 158 C132 183 101 204 101 233a49 49 0 0 0 98 0c0-29-31-50-49-75z" fill="' + color + '" fill-opacity=".12" stroke="' + color + '" stroke-width="2"/>';
    const element = card.element.toLowerCase();
    const elementalMark = element.indexOf("fogo") >= 0 ? '<path d="M86 343l9-18 9 18z"/>' :
      element.indexOf("água") >= 0 ? '<path d="M86 326l9 18 9-18z"/>' :
      element.indexOf("terra") >= 0 ? '<path d="M86 326l9 18 9-18zM89 334h12"/>' :
      element.indexOf("ar") >= 0 ? '<path d="M86 343l9-18 9 18zM89 337h12"/>' : "";
    const astroKey = Object.keys(astroMarks).find(function (name) { return card.astrology.indexOf(name) >= 0; });
    const astroMark = astroKey ? astroMarks[astroKey] : "✦";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450" role="img" aria-label="' + title + '">' +
      '<defs><pattern id="paper-grain" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="4" r=".7" fill="#765e39" opacity=".14"/><circle cx="10" cy="11" r=".5" fill="#765e39" opacity=".12"/></pattern></defs>' +
      '<rect width="300" height="450" fill="#f2e6cf"/><rect width="300" height="450" fill="url(#paper-grain)"/>' +
      '<rect x="9" y="9" width="282" height="432" fill="none" stroke="#33271a" stroke-width="2"/><rect x="16" y="16" width="268" height="418" fill="none" stroke="#a57c35" stroke-width="1"/>' +
      '<path d="M22 51V22h29M249 22h29v29M22 399v29h29M249 428h29v-29" fill="none" stroke="#33271a" stroke-width="3"/>' +
      '<path d="M27 27l9 9-9 9-9-9zM273 27l9 9-9 9-9-9zM27 405l9 9-9 9-9-9zM273 405l9 9-9 9-9-9z" fill="#c59b43"/>' +
      '<text x="150" y="42" text-anchor="middle" fill="#2b1d12" font-family="Cinzel,serif" font-size="14" letter-spacing="2">' + escapeXml(displayNumber(card)) + '</text>' +
      '<path d="M42 67H258" stroke="#8c6b36" stroke-width="1"/>' +
      stars.join("") +
      '<path d="M150 91V352 M61 226H239" stroke="#a27e40" stroke-width="1" opacity=".35"/>' +
      suitMark +
      '<text x="150" y="246" text-anchor="middle" fill="' + color + '" stroke="#f2e6cf" stroke-width="2" paint-order="stroke" font-size="' + (glyph.length > 1 ? 76 : 92) + '" font-family="Georgia,serif">' + escapeXml(glyph) + '</text>' +
      '<circle cx="150" cy="226" r="' + (53 + index % 20) + '" fill="none" stroke="' + color + '" stroke-width="1" opacity=".45"/>' +
      '<path d="M112 300l38-19 38 19-38 19z M125 320h50v24h-50z" fill="none" stroke="#805d28" stroke-width="1.4"/>' +
      '<g fill="none" stroke="#805d28" stroke-width="1.5">' + elementalMark + '</g>' +
      '<text x="150" y="337" text-anchor="middle" fill="#2b1d12" font-size="10" font-family="Cinzel,serif" letter-spacing="1">' + escapeXml(card.element.toUpperCase()) + '</text>' +
      '<text x="211" y="339" text-anchor="middle" fill="#805d28" font-size="19" font-family="Georgia,serif">' + escapeXml(astroMark) + '</text>' +
      '<path d="M35 365H265" stroke="#8c6b36" stroke-width="1"/>' +
      '<text x="150" y="389" text-anchor="middle" fill="#2b1d12" font-family="Cinzel,serif" font-size="' + (card.name.length > 20 ? 11 : 14) + '" letter-spacing=".6">' + title + '</text>' +
      '<text x="150" y="414" text-anchor="middle" fill="#725932" font-family="Georgia,serif" font-size="12">✦ ❧ ✦</text>' +
      '</svg>';
  }
  window.CardArt = { front: front, back: back };
})();
