const state = {
  shirt: "#fffaf0",
  ink: "#141414",
  print: "#ff4f9b",
  shadow: "#30d9c8",
  style: "stacked",
  symbol: "aura",
  size: 100,
  y: 51,
  rotate: true,
};

const modernLoveTerms = [
  { main: "SITUATIONSHIP", accent: "undefined", sub: "more than friends", symbol: "situationship", shirt: "#fffaf0", ink: "#141414", print: "#ff4f9b", shadow: "#30d9c8", style: "poster", note: "Grey area connection" },
  { main: "BEIGE FLAG", accent: "quirk alert", sub: "pause but proceed", symbol: "beige-flag", shirt: "#e8d8b8", ink: "#141414", print: "#8a6b3f", shadow: "#fffaf0", style: "badge", note: "Odd but not a dealbreaker" },
  { main: "PINK FLAG", accent: "soft warning", sub: "watch with care", symbol: "pink-flag", shirt: "#ffd6e7", ink: "#141414", print: "#ff4f9b", shadow: "#fffaf0", style: "badge", note: "Minor concern" },
  { main: "DELULU", accent: "manifesting", sub: "unlikely but vivid", symbol: "delulu", shirt: "#d8c3ff", ink: "#141414", print: "#6d4dff", shadow: "#ff4f9b", style: "stacked", note: "Romantic fantasy mode" },
  { main: "TEXTPECTATIONS", accent: "reply anxiety", sub: "seen at 2:04", symbol: "textpectations", shirt: "#111111", ink: "#fffaf0", print: "#d8ff4f", shadow: "#30d9c8", style: "poster", note: "Waiting on the text" },
  { main: "DRY TEXTING", accent: "k.", sub: "low battery energy", symbol: "dry-texting", shirt: "#d5d7d1", ink: "#141414", print: "#2b3038", shadow: "#fffaf0", style: "poster", note: "Flat replies" },
  { main: "LOVE BOMBING", accent: "too much", sub: "attention overload", symbol: "love-bombing", shirt: "#c7113f", ink: "#fffaf0", print: "#fffaf0", shadow: "#ffb3c7", style: "stacked", note: "Overwhelming affection" },
  { main: "CANNONBALLING", accent: "deep end", sub: "no testing waters", symbol: "cannonballing", shirt: "#30d9c8", ink: "#141414", print: "#141414", shadow: "#fffaf0", style: "stacked", note: "Diving in fast" },
  { main: "GHOSTING", accent: "vanished", sub: "no explanation", symbol: "ghosting", shirt: "#2b3038", ink: "#fffaf0", print: "#fffaf0", shadow: "#6d4dff", style: "badge", note: "Sudden silence" },
  { main: "BREADCRUMBING", accent: "tiny signals", sub: "just enough", symbol: "breadcrumbing", shirt: "#f4e36c", ink: "#141414", print: "#8a4b24", shadow: "#fffaf0", style: "poster", note: "Sporadic attention" },
  { main: "ORBITING", accent: "story viewed", sub: "near but not here", symbol: "orbiting", shirt: "#172e59", ink: "#fffaf0", print: "#d8ff4f", shadow: "#30d9c8", style: "badge", note: "Watching from the edge" },
  { main: "FIZZLED", accent: "spark gone", sub: "slow fade", symbol: "fizzled", shirt: "#fffaf0", ink: "#141414", print: "#30d9c8", shadow: "#d5d7d1", style: "stacked", note: "Energy tapered off" },
  { main: "CUFFING SEASON", accent: "cold months", sub: "comfort contract", symbol: "cuffing-season", shirt: "#465e34", ink: "#fffaf0", print: "#fffaf0", shadow: "#d8ff4f", style: "poster", note: "Winter pairing" },
  { main: "BENCHING", accent: "backup spot", sub: "not in play", symbol: "benching", shirt: "#c7b083", ink: "#141414", print: "#465e34", shadow: "#fffaf0", style: "poster", note: "Kept on standby" },
  { main: "TEXTATIONSHIP", accent: "dm only", sub: "all chat no plans", symbol: "textationship", shirt: "#d8c3ff", ink: "#141414", print: "#141414", shadow: "#30d9c8", style: "stacked", note: "Text-only bond" },
  { main: "SWEATPANTS THEORY", accent: "soft fit", sub: "guard down", symbol: "sweatpants-theory", shirt: "#d5d7d1", ink: "#141414", print: "#465e34", shadow: "#fffaf0", style: "badge", note: "Comfort as chemistry" },
  { main: "AFFORDATING", accent: "budget cute", sub: "low cost high care", symbol: "affordating", shirt: "#e6ff3d", ink: "#141414", print: "#141414", shadow: "#ff4f9b", style: "poster", note: "Creative low-cost dating" },
  { main: "CATFISHING", accent: "fake profile", sub: "mask online", symbol: "catfishing", shirt: "#111111", ink: "#fffaf0", print: "#ff4f9b", shadow: "#30d9c8", style: "badge", note: "False identity" },
  { main: "FRIENDZONE", accent: "platonic line", sub: "one-way crush", symbol: "friendzone", shirt: "#fffaf0", ink: "#141414", print: "#6d4dff", shadow: "#d8ff4f", style: "poster", note: "Romance blocked" },
  { main: "CUSHIONING", accent: "soft backup", sub: "fallback plan", symbol: "cushioning", shirt: "#ffd6e7", ink: "#141414", print: "#c7113f", shadow: "#fffaf0", style: "badge", note: "Backup connections" },
  { main: "OPENCASTING", accent: "options open", sub: "wide net energy", symbol: "opencasting", shirt: "#30d9c8", ink: "#141414", print: "#172e59", shadow: "#fffaf0", style: "poster", note: "Pursuing many options" },
];

const presets = [
  { main: "AURA CHECK", accent: "2026", sub: "points pending", symbol: "aura", shirt: "#fffaf0", ink: "#141414", print: "#ff4f9b", shadow: "#30d9c8", style: "stacked" },
  { main: "ATE AGAIN", accent: "no crumbs", sub: "outfit did the work", symbol: "ate", shirt: "#e6ff3d", ink: "#141414", print: "#141414", shadow: "#ff4f9b", style: "poster" },
  { main: "LOCKED IN", accent: "focus mode", sub: "do not disturb the arc", symbol: "locked", shirt: "#2b3038", ink: "#fffaf0", print: "#d8ff4f", shadow: "#30d9c8", style: "badge" },
  ...modernLoveTerms,
];

const elements = {
  shirt: document.querySelector("#shirtPreview"),
  printPreview: document.querySelector("#printPreview"),
  abstractPreview: document.querySelector("#abstractPreview"),
  previewMain: document.querySelector("#previewMain"),
  previewAccent: document.querySelector("#previewAccent"),
  previewSub: document.querySelector("#previewSub"),
  mainText: document.querySelector("#mainText"),
  accentText: document.querySelector("#accentText"),
  subText: document.querySelector("#subText"),
  printColor: document.querySelector("#printColor"),
  shadowColor: document.querySelector("#shadowColor"),
  printSize: document.querySelector("#printSize"),
  printY: document.querySelector("#printY"),
  rotatePrint: document.querySelector("#rotatePrint"),
  termGallery: document.querySelector("#termGallery"),
  swatches: Array.from(document.querySelectorAll(".swatch")),
  segments: Array.from(document.querySelectorAll(".segment")),
};

function escapeXml(value) {
  return String(value).replace(/[<>&"']/g, (character) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "\"": "&quot;",
    "'": "&apos;",
  })[character]);
}

function symbolParts(symbol, palette) {
  const { print, shadow, ink, bone } = palette;
  const common = `stroke="${ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"`;
  const parts = {
    situationship: `<path d="M48 70 C92 25 126 174 164 88" fill="none" stroke="${print}" stroke-width="16"/><path d="M52 140 C80 104 112 170 150 126" fill="none" stroke="${shadow}" stroke-width="10"/><circle cx="52" cy="70" r="16" fill="${bone}" ${common}/><circle cx="164" cy="88" r="16" fill="${bone}" ${common}/><path d="M94 100h28" ${common}/>`,
    "beige-flag": `<path d="M72 42v120" ${common}/><path d="M76 48 C118 30 126 72 166 54 v64 c-42 18-56-22-90-6z" fill="${print}" ${common}/><circle cx="140" cy="136" r="18" fill="${shadow}" ${common}/>`,
    "pink-flag": `<path d="M72 42v120" ${common}/><path d="M76 48 C124 20 128 88 168 60 v68 c-44 24-58-34-92-8z" fill="${print}" ${common}/><path d="M122 74l20 22 20-22" fill="none" stroke="${bone}" stroke-width="7"/>`,
    delulu: `<circle cx="100" cy="100" r="62" fill="${shadow}" ${common}/><path d="M56 112 C86 54 126 54 156 112" fill="none" stroke="${bone}" stroke-width="10"/><circle cx="78" cy="88" r="9" fill="${ink}"/><circle cx="122" cy="88" r="9" fill="${ink}"/><path d="M70 142 C98 162 128 158 150 134" fill="none" stroke="${print}" stroke-width="9"/>`,
    textpectations: `<rect x="42" y="58" width="116" height="82" rx="18" fill="${bone}" ${common}/><circle cx="74" cy="100" r="8" fill="${print}"/><circle cx="100" cy="100" r="8" fill="${print}"/><circle cx="126" cy="100" r="8" fill="${print}"/><path d="M132 140l22 28-42-20" fill="${bone}" ${common}/><path d="M160 40l20 20M170 92h24" stroke="${shadow}" stroke-width="8"/>`,
    "dry-texting": `<rect x="48" y="58" width="104" height="78" rx="14" fill="${bone}" ${common}/><path d="M72 96h28M118 96h10M78 146l-20 26" stroke="${print}" stroke-width="8"/><path d="M104 146l-12 30M132 146l18 24" stroke="${shadow}" stroke-width="8"/>`,
    "love-bombing": `<path d="M100 62 C76 26 28 48 34 92 c6 48 66 74 66 74s60-26 66-74c6-44-42-66-66-30z" fill="${print}" ${common}/><path d="M36 40l20 18M164 42l-20 18M100 20v24M36 146l22-14M164 146l-22-14" stroke="${shadow}" stroke-width="9"/>`,
    cannonballing: `<circle cx="94" cy="72" r="26" fill="${print}" ${common}/><path d="M48 142 C70 110 94 108 120 142 C142 172 168 166 180 140" fill="none" stroke="${shadow}" stroke-width="12"/><path d="M32 164 C62 134 88 134 118 164" fill="none" ${common}/><path d="M104 94l36 36" ${common}/>`,
    ghosting: `<path d="M62 158 V82 c0-34 24-56 56-56s56 22 56 56v76l-22-18-18 18-18-18-18 18-18-18z" fill="${bone}" ${common}/><circle cx="96" cy="88" r="8" fill="${ink}"/><circle cx="138" cy="88" r="8" fill="${ink}"/><path d="M90 122h54" stroke="${print}" stroke-width="8"/>`,
    breadcrumbing: `<path d="M40 150 C72 126 106 126 160 58" fill="none" stroke="${shadow}" stroke-width="9" stroke-dasharray="2 22"/><circle cx="52" cy="146" r="13" fill="${print}" ${common}/><circle cx="88" cy="126" r="10" fill="${print}" ${common}/><circle cx="124" cy="96" r="12" fill="${print}" ${common}/><circle cx="160" cy="58" r="14" fill="${print}" ${common}/>`,
    orbiting: `<circle cx="100" cy="100" r="28" fill="${print}" ${common}/><ellipse cx="100" cy="100" rx="78" ry="38" fill="none" stroke="${shadow}" stroke-width="9"/><circle cx="164" cy="82" r="12" fill="${bone}" ${common}/><circle cx="48" cy="118" r="8" fill="${bone}" ${common}/>`,
    fizzled: `<path d="M48 96 C70 40 126 44 144 96 C160 142 116 160 98 174" fill="none" stroke="${print}" stroke-width="12"/><circle cx="150" cy="64" r="10" fill="${shadow}"/><circle cx="166" cy="102" r="7" fill="${shadow}"/><circle cx="140" cy="138" r="5" fill="${shadow}"/><path d="M54 150h40" ${common}/>`,
    "cuffing-season": `<rect x="48" y="70" width="48" height="72" rx="22" fill="${bone}" ${common}/><rect x="104" y="70" width="48" height="72" rx="22" fill="${bone}" ${common}/><path d="M92 106h20" ${common}/><path d="M70 44l12-20M130 44l12-20M54 166h92" stroke="${shadow}" stroke-width="9"/>`,
    benching: `<path d="M44 112h112M58 86h84M64 112v48M136 112v48" ${common}/><circle cx="102" cy="54" r="18" fill="${print}" ${common}/><path d="M102 72v30" ${common}/><path d="M154 50h26v92" stroke="${shadow}" stroke-width="10"/>`,
    textationship: `<rect x="44" y="42" width="112" height="146" rx="18" fill="${bone}" ${common}/><path d="M72 78h56M72 108h36M72 138h70" stroke="${print}" stroke-width="9"/><path d="M76 168h48" stroke="${shadow}" stroke-width="9"/><circle cx="100" cy="178" r="4" fill="${ink}"/>`,
    "sweatpants-theory": `<path d="M76 42h48l18 128h-34l-8-74-8 74H58z" fill="${bone}" ${common}/><path d="M78 68h44M100 44v46" ${common}/><path d="M60 150 C88 178 124 178 152 150" fill="none" stroke="${shadow}" stroke-width="8"/>`,
    affordating: `<circle cx="82" cy="100" r="42" fill="${bone}" ${common}/><circle cx="126" cy="100" r="42" fill="${print}" ${common}/><path d="M74 100h34M91 82v36M116 100h28" stroke="${ink}" stroke-width="8"/><path d="M52 154h104" stroke="${shadow}" stroke-width="9"/>`,
    catfishing: `<rect x="50" y="46" width="100" height="124" rx="18" fill="${bone}" ${common}/><path d="M74 86 C88 62 116 62 130 86" fill="none" stroke="${print}" stroke-width="8"/><path d="M72 122h56" stroke="${ink}" stroke-width="8"/><path d="M60 58l-18-26M140 58l18-26" stroke="${shadow}" stroke-width="8"/><circle cx="82" cy="104" r="7" fill="${ink}"/><circle cx="118" cy="104" r="7" fill="${ink}"/>`,
    friendzone: `<circle cx="76" cy="98" r="34" fill="${bone}" ${common}/><circle cx="128" cy="98" r="34" fill="${bone}" ${common}/><path d="M104 60v92" stroke="${print}" stroke-width="10"/><path d="M54 156h100" stroke="${shadow}" stroke-width="9"/><path d="M68 98h16M120 98h16" ${common}/>`,
    cushioning: `<rect x="42" y="62" width="116" height="84" rx="30" fill="${print}" ${common}/><circle cx="70" cy="104" r="20" fill="${bone}" opacity=".7"/><circle cx="130" cy="104" r="20" fill="${bone}" opacity=".7"/><path d="M58 160 C84 178 120 178 146 160" fill="none" stroke="${shadow}" stroke-width="9"/>`,
    opencasting: `<path d="M36 58 C82 84 118 84 164 58M36 142 C82 116 118 116 164 142M100 42v116" fill="none" ${common}/><circle cx="52" cy="62" r="10" fill="${print}"/><circle cx="148" cy="62" r="10" fill="${print}"/><circle cx="52" cy="138" r="10" fill="${shadow}"/><circle cx="148" cy="138" r="10" fill="${shadow}"/><circle cx="100" cy="100" r="14" fill="${bone}" ${common}/>`,
    aura: `<circle cx="100" cy="100" r="64" fill="none" stroke="${print}" stroke-width="14"/><circle cx="100" cy="100" r="38" fill="none" stroke="${shadow}" stroke-width="10"/><path d="M100 24v26M100 150v26M24 100h26M150 100h26" ${common}/>`,
    ate: `<path d="M54 78h92v58H54z" fill="${print}" ${common}/><path d="M70 92h60M70 112h46" stroke="${bone}" stroke-width="8"/><path d="M54 152h92" stroke="${shadow}" stroke-width="10"/>`,
    locked: `<rect x="56" y="86" width="88" height="72" rx="10" fill="${bone}" ${common}/><path d="M74 86V66c0-22 18-40 40-40s40 18 40 40v20" fill="none" ${common}/><circle cx="100" cy="122" r="8" fill="${print}"/>`,
  };
  return parts[symbol] || parts.aura;
}

function abstractSvg(symbol, options = {}) {
  const palette = {
    print: options.print || state.print,
    shadow: options.shadow || state.shadow,
    ink: options.ink || state.ink,
    bone: options.bone || "#fffaf0",
  };
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${escapeXml(symbol)} abstract artwork">${symbolParts(symbol, palette)}</svg>`;
}

function splitMainText(value) {
  const words = value.trim().replace(/\s+/g, " ").toUpperCase().split(" ").filter(Boolean);
  if (words.length === 0) return ["YOUR", "TEE"];
  if (words.length === 1) {
    const compoundBreaks = {
      SITUATIONSHIP: ["SITUATION", "SHIP"],
      TEXTPECTATIONS: ["TEXT", "PECTATIONS"],
      CANNONBALLING: ["CANNON", "BALLING"],
      BREADCRUMBING: ["BREAD", "CRUMBING"],
      TEXTATIONSHIP: ["TEXTATION", "SHIP"],
      AFFORDATING: ["AFFOR", "DATING"],
      CATFISHING: ["CAT", "FISHING"],
      FRIENDZONE: ["FRIEND", "ZONE"],
      CUSHIONING: ["CUSHION", "ING"],
      OPENCASTING: ["OPEN", "CASTING"],
    };
    return compoundBreaks[words[0]] || [words[0], ""];
  }
  const midpoint = Math.ceil(words.length / 2);
  return [words.slice(0, midpoint).join(" "), words.slice(midpoint).join(" ")];
}

function syncControls() {
  elements.printColor.value = state.print;
  elements.shadowColor.value = state.shadow;
  elements.printSize.value = state.size;
  elements.printY.value = state.y;
  elements.rotatePrint.checked = state.rotate;

  elements.swatches.forEach((swatch) => {
    swatch.classList.toggle("active", swatch.dataset.shirt === state.shirt);
  });

  elements.segments.forEach((segment) => {
    segment.classList.toggle("active", segment.dataset.style === state.style);
  });
}

function render() {
  const lines = splitMainText(elements.mainText.value);
  elements.previewMain.innerHTML = `${escapeXml(lines[0])}<br>${escapeXml(lines[1])}`;
  elements.previewAccent.textContent = elements.accentText.value || "2026";
  elements.previewSub.textContent = elements.subText.value || "custom drop";
  elements.abstractPreview.innerHTML = abstractSvg(state.symbol);

  elements.shirt.style.setProperty("--shirt-color", state.shirt);
  elements.shirt.style.setProperty("--shirt-ink", state.ink);
  elements.printPreview.style.setProperty("--print-color", state.print);
  elements.printPreview.style.setProperty("--shadow-color", state.shadow);
  elements.printPreview.style.setProperty("--print-scale", state.size / 100);
  elements.printPreview.style.setProperty("--print-y", `${state.y}%`);
  elements.printPreview.style.setProperty("--print-rotate", state.rotate ? "-3deg" : "0deg");
  elements.printPreview.className = `custom-print ${state.style}`;
  syncControls();
}

function applyPreset(preset) {
  elements.mainText.value = preset.main;
  elements.accentText.value = preset.accent;
  elements.subText.value = preset.sub;
  state.shirt = preset.shirt || state.shirt;
  state.ink = preset.ink || state.ink;
  state.print = preset.print || state.print;
  state.shadow = preset.shadow || state.shadow;
  state.style = preset.style || state.style;
  state.symbol = preset.symbol || state.symbol;
  render();
}

function renderTermGallery() {
  elements.termGallery.innerHTML = modernLoveTerms.map((term) => `
    <button class="term-card" type="button" data-term="${escapeXml(term.main)}">
      <span class="term-art">${abstractSvg(term.symbol, term)}</span>
      <span>
        <span>Modern love</span>
        <strong>${escapeXml(term.main)}</strong>
        <small>${escapeXml(term.note)}</small>
      </span>
    </button>
  `).join("");

  elements.termGallery.querySelectorAll(".term-card").forEach((card) => {
    card.addEventListener("click", () => {
      const term = modernLoveTerms.find((item) => item.main === card.dataset.term);
      applyPreset(term);
      document.querySelector("#customizer").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function randomizeDesign() {
  const preset = presets[Math.floor(Math.random() * presets.length)];
  state.size = 84 + Math.floor(Math.random() * 38);
  state.y = 43 + Math.floor(Math.random() * 18);
  state.rotate = Math.random() > 0.35;
  applyPreset(preset);
}

function buildSvg() {
  const [lineOne, lineTwo] = splitMainText(elements.mainText.value).map(escapeXml);
  const accent = escapeXml(elements.accentText.value || "2026");
  const sub = escapeXml(elements.subText.value || "custom drop");
  const rotation = state.rotate ? -3 : 0;
  const scale = state.size / 100;
  const y = Math.round((state.y / 100) * 4200);
  const styleFrame = state.style === "badge"
    ? `<ellipse cx="1800" cy="${y}" rx="${Math.round(880 * scale)}" ry="${Math.round(720 * scale)}" fill="#fffaf0" stroke="${state.print}" stroke-width="38"/>`
    : state.style === "poster"
      ? `<rect x="${Math.round(820 - (scale * 80))}" y="${Math.round(y - (980 * scale))}" width="${Math.round(1960 * scale)}" height="${Math.round(1640 * scale)}" fill="#fffaf0" stroke="#141414" stroke-width="34"/>`
      : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="3600" height="4200" viewBox="0 0 3600 4200" role="img" aria-label="Custom T-shirt print">
  <rect width="3600" height="4200" fill="${state.shirt}"/>
  ${styleFrame}
  <g transform="translate(1800 ${y}) rotate(${rotation}) scale(${scale})">
    <g transform="translate(-240 -1180) scale(2.4)">
      ${symbolParts(state.symbol, { print: state.print, shadow: state.shadow, ink: state.ink, bone: "#fffaf0" })}
    </g>
    <rect x="-350" y="-850" width="700" height="170" fill="#d8ff4f" stroke="#141414" stroke-width="18"/>
    <text x="0" y="-735" text-anchor="middle" font-family="Arial, sans-serif" font-size="102" font-weight="900" fill="#141414">${accent}</text>
    <text x="28" y="-110" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="500" font-weight="900" fill="${state.shadow}">${lineOne}</text>
    <text x="0" y="-140" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="500" font-weight="900" fill="${state.print}">${lineOne}</text>
    <text x="28" y="380" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="440" font-weight="900" fill="${state.shadow}">${lineTwo}</text>
    <text x="0" y="350" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="440" font-weight="900" fill="${state.print}">${lineTwo}</text>
    <rect x="-560" y="560" width="1120" height="170" fill="#141414"/>
    <text x="0" y="675" text-anchor="middle" font-family="Arial, sans-serif" font-size="92" font-weight="900" fill="#fffaf0">${sub}</text>
  </g>
</svg>`;
}

function downloadSvg() {
  const svg = buildSvg();
  const blob = new Blob([svg], { type: "image/svg+xml" });
  const link = document.createElement("a");
  const slug = (elements.mainText.value || "custom-tee").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  link.href = URL.createObjectURL(blob);
  link.download = `${slug || "custom-tee"}.svg`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

["input", "change"].forEach((eventName) => {
  [elements.mainText, elements.accentText, elements.subText].forEach((input) => {
    input.addEventListener(eventName, render);
  });
});

elements.printColor.addEventListener("input", (event) => {
  state.print = event.target.value;
  render();
});

elements.shadowColor.addEventListener("input", (event) => {
  state.shadow = event.target.value;
  render();
});

elements.printSize.addEventListener("input", (event) => {
  state.size = Number(event.target.value);
  render();
});

elements.printY.addEventListener("input", (event) => {
  state.y = Number(event.target.value);
  render();
});

elements.rotatePrint.addEventListener("change", (event) => {
  state.rotate = event.target.checked;
  render();
});

elements.swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    state.shirt = swatch.dataset.shirt;
    state.ink = swatch.dataset.ink;
    render();
  });
});

elements.segments.forEach((segment) => {
  segment.addEventListener("click", () => {
    state.style = segment.dataset.style;
    render();
  });
});

document.querySelectorAll("[data-main]").forEach((button) => {
  button.addEventListener("click", () => {
    applyPreset({
      main: button.dataset.main,
      accent: button.dataset.accent,
      sub: button.dataset.sub,
      symbol: button.dataset.symbol,
    });
    document.querySelector("#customizer").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelector("#downloadSvg").addEventListener("click", downloadSvg);
document.querySelector("#randomize").addEventListener("click", randomizeDesign);
document.querySelector("#randomizeTop").addEventListener("click", randomizeDesign);

window.__teeDesigner = {
  buildSvg,
  randomizeDesign,
  modernLoveTerms,
};

renderTermGallery();
render();
