// Piccole grafiche didattiche (SVG/HTML statico, indipendenti dalla lingua), una per domanda.
export const kbd = (k) => `<kbd class="key">${k}</kbd>`;

const svg = (inner, vb = '0 0 240 120') =>
  `<svg viewBox="${vb}" role="img" aria-hidden="true">${inner}</svg>`;
const ring = (x, y, r = 11) => `<circle class="ring" cx="${x}" cy="${y}" r="${r}"/>`;
const power = (x, y, k = 1) =>
  `<g class="s a" transform="translate(${x} ${y}) scale(${k})"><path d="M-3.6-3.4A5 5 0 1 0 3.6-3.4"/><path d="M0-6V0"/></g>`;
const wifi = (x, y, c = 's') =>
  `<g class="${c}" transform="translate(${x} ${y})"><path d="M-9-2Q0-10 9-2"/><path d="M-5.5 2Q0-3 5.5 2"/><circle class="af" r="1.3" cy="6" stroke="none"/></g>`;
const bars = (x, y, w, n, gap = 9, cls = 'f') =>
  Array.from({ length: n }, (_, i) => `<rect class="${cls}" x="${x}" y="${y + i * gap}" width="${i === n - 1 ? w * 0.6 : w}" height="4" rx="2"/>`).join('');
const taskbar = '<rect class="f" x="0" y="90" width="240" height="30"/><rect class="l" x="0" y="90" width="240" height="0.6"/>';
const docIcon = (x, y) =>
  `<g class="s" transform="translate(${x} ${y})"><path d="M-9-12h12l6 6v18h-18z"/><path d="M3-12v6h6"/><path d="M-5 0h10M-5 4h10"/></g>`;

export const VISUALS = {
  // 1 accensione portatile
  1: () => svg(`
    <rect class="s" x="24" y="14" width="192" height="92" rx="10"/>
    <g class="l2"><path d="M40 52h160M40 66h160M40 80h160M40 94h110" stroke-dasharray="10 4"/></g>
    ${ring(198, 30, 12)}<circle class="f s" cx="198" cy="30" r="9"/>${power(198, 30, 0.8)}`),
  // 2 Wi-Fi
  2: () => svg(`
    ${taskbar}
    <rect class="f s" x="120" y="14" width="108" height="68" rx="8"/>
    <rect class="soft" x="128" y="22" width="92" height="16" rx="5"/>
    ${wifi(138, 30, 's a')}${bars(150, 28, 60, 1)}
    ${bars(138, 48, 70, 3, 11)}
    ${ring(198, 105, 12)}${wifi(198, 105, 's a')}
    <circle class="s" cx="216" cy="105" r="3"/>`),
  // 3 batteria
  3: () => svg(`
    ${taskbar}
    ${ring(190, 105, 12)}
    <rect class="s a" x="180" y="100" width="16" height="9" rx="2"/><rect class="s a" x="197" y="103" width="2" height="3"/>
    <rect class="af" x="182" y="102" width="9" height="5" rx="1" stroke="none"/>
    <path class="s a" d="M213 95l-4 7h5l-3 7" />
    <rect class="f s" x="104" y="22" width="124" height="54" rx="8"/>
    <rect class="s" x="120" y="38" width="60" height="22" rx="4"/><rect class="s" x="180" y="45" width="4" height="8" rx="1"/>
    <rect class="af" x="124" y="42" width="36" height="14" rx="2" stroke="none"/>
    <path class="s a" d="M205 36l-9 14h9l-9 14"/>`),
  // 4 copia/incolla
  4: () => `<div class="flow">
    <div class="step"><span>${kbd('Ctrl')}<i>+</i>${kbd('C')}</span></div>
    <div class="arr"><svg viewBox="0 0 24 24"><path class="s" d="M4 12h15M13 6l6 6-6 6"/></svg></div>
    <div class="step"><span>${kbd('Ctrl')}<i>+</i>${kbd('V')}</span></div></div>`,
  // 5 Google
  5: () => `<div class="search">
    <svg viewBox="0 0 24 24"><circle class="s" cx="10" cy="10" r="6"/><path class="s" d="M15 15l5 5"/></svg>
    <b class="skel w60"></b><i class="caret"></i><span>${kbd('Enter')}</span></div>`,
  // 6 ChatGPT
  6: () => svg(`
    <g class="bub1"><rect class="soft" x="90" y="12" width="132" height="32" rx="12"/><rect class="f" x="102" y="22" width="90" height="4" rx="2"/><rect class="f" x="102" y="31" width="56" height="4" rx="2"/></g>
    <g class="bub2"><rect class="f s" x="18" y="58" width="150" height="48" rx="12"/>
    <path class="s a" d="M34 72l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z"/>
    <rect class="f" x="52" y="70" width="100" height="4" rx="2"/><rect class="f" x="52" y="80" width="84" height="4" rx="2"/><rect class="f" x="52" y="90" width="60" height="4" rx="2"/></g>`),
  // 7 Google Drive
  7: () => `<div class="tiles">
    <div class="tile"><svg viewBox="0 0 24 24"><path class="s" d="M6 3h8l4 4v14H6z"/><path class="s" d="M14 3v4h4M12 11v6M9 14h6"/></svg></div>
    <div class="tile"><svg viewBox="0 0 24 24"><path class="s" d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17.5 18z"/></svg></div>
    <div class="tile"><svg viewBox="0 0 24 24"><circle class="s" cx="6" cy="12" r="2.5"/><circle class="s" cx="18" cy="6" r="2.5"/><circle class="s" cx="18" cy="18" r="2.5"/><path class="s" d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/></svg></div></div>`,
  // 8 Google Documenti
  8: () => svg(`
    <rect class="f s" x="62" y="8" width="116" height="106" rx="6"/>
    <rect class="ink" x="76" y="22" width="56" height="7" rx="3"/>
    ${bars(76, 40, 88, 5, 12)}
    <rect class="caret-svg" x="146" y="88" width="2" height="9"/>
    <circle class="soft s" cx="196" cy="22" r="8"/><circle class="soft s" cx="208" cy="22" r="8"/>`),
  // 9 tasto destro > copia
  9: () => svg(`
    <rect class="f s" x="64" y="10" width="112" height="100" rx="8"/>
    ${bars(76, 22, 60, 1)}
    <rect class="hl" x="70" y="38" width="100" height="22" rx="5"/>
    <g class="s a" transform="translate(84 49)"><rect x="-5" y="-5" width="8" height="9" rx="1.5"/><path d="M-2-8h7a1.5 1.5 0 0 1 1.5 1.5V2"/></g>
    <rect class="ink" x="98" y="47" width="46" height="4" rx="2"/>
    ${bars(76, 74, 70, 2, 14)}
    <path class="cur" d="M156 56l0 16 4-4 4 8 3-1.5-4-8 6 0z"/>`),
  // 10 browser
  10: () => svg(`
    <rect class="f s" x="22" y="10" width="196" height="100" rx="10"/>
    <circle class="l-d" cx="36" cy="24" r="3"/><circle class="l-d" cx="46" cy="24" r="3"/><circle class="l-d" cx="56" cy="24" r="3"/>
    <rect class="soft" x="70" y="17" width="136" height="14" rx="7"/>
    <g class="s a" transform="translate(82 24)"><circle r="4"/><path d="M-4 0h8M0-4q-3 4 0 8M0-4q3 4 0 8"/></g>
    <rect class="f" x="94" y="22" width="60" height="4" rx="2"/>
    <rect class="soft" x="36" y="46" width="168" height="52" rx="6"/>`),
  // 11 USB
  11: () => svg(`
    <rect class="f s" x="150" y="22" width="70" height="76" rx="8"/>
    <rect class="s a" x="146" y="50" width="14" height="20" rx="2"/>
    <g class="stick"><rect class="f s" x="20" y="52" width="60" height="16" rx="3"/><rect class="s a" x="80" y="55" width="30" height="10" rx="1"/><rect class="af" x="30" y="57" width="12" height="6" rx="1" stroke="none"/></g>`),
  // 12 Invio
  12: () => `<div class="enter">
    <div class="lines"><b class="skel w70"></b><b class="skel w40"><i class="caret"></i></b><b class="skel w0 ghost"></b></div>
    <div class="arr"><svg viewBox="0 0 24 24"><path class="s" d="M19 5v8a3 3 0 0 1-3 3H6M10 12l-4 4 4 4"/></svg></div>
    <span>${kbd('Enter')}</span></div>`,
  // 13 simbolo accensione
  13: () => svg(`${ring(120, 60, 34)}<circle class="f s" cx="120" cy="60" r="28"/>${power(120, 60, 2.6)}`),
  // 14 chiudere
  14: () => svg(`
    <rect class="f s" x="30" y="14" width="180" height="92" rx="8"/>
    <rect class="soft" x="30.5" y="14.5" width="179" height="24" rx="7"/>
    ${bars(44, 24, 50, 1)}
    ${ring(190, 26, 13)}<rect class="hl2" x="178" y="17" width="24" height="18" rx="4"/>
    <path class="s a" d="M186 22l8 8M194 22l-8 8"/>
    ${bars(44, 54, 140, 3, 12)}`),
  // 15 cartella Download
  15: () => `<div class="folder">
    <svg viewBox="0 0 64 56"><path class="s" d="M6 12a4 4 0 0 1 4-4h14l6 6h24a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z"/><path class="s a dl" d="M32 24v16M25 33l7 7 7-7"/></svg>
    <span class="chip">Download</span></div>`,
  // 16 mouse
  16: () => svg(`
    <g class="mouse"><rect class="f s" x="104" y="26" width="32" height="56" rx="16"/><path class="s" d="M104 50h32M120 26v24"/><rect class="s a" x="117.5" y="33" width="5" height="9" rx="2.5"/></g>
    <path class="cur curmove" d="M170 30l0 18 4.5-4.5 4 9 3.5-1.7-4-9 6.5 0z"/>`),
  // 17 PDF
  17: () => svg(`
    <g class="s"><path d="M30 18h34l12 12v50H30z" class="f"/><path d="M64 18v12h12"/></g>
    <rect class="af" x="36" y="52" width="34" height="16" rx="3" stroke="none"/><text x="53" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">PDF</text>
    <path class="s a" d="M92 50h20M106 44l6 6-6 6"/>
    <g class="s"><rect x="128" y="36" width="44" height="30" rx="3"/><path d="M122 70h56"/><rect x="186" y="30" width="16" height="30" rx="3"/><rect x="190" y="68" width="30" height="24" rx="3"/></g>`),
  // 18 corrente
  18: () => svg(`
    <rect class="f s" x="14" y="34" width="38" height="52" rx="6"/><circle class="af" cx="26" cy="54" r="2" stroke="none"/><circle class="af" cx="40" cy="54" r="2" stroke="none"/>
    <path class="s cable" d="M52 70h30q10 0 10 0h22" stroke-dasharray="4 5"/>
    <g class="s a"><rect x="114" y="62" width="14" height="16" rx="2"/><path d="M118 62v-6M124 62v-6"/></g>
    <rect class="f s" x="150" y="40" width="74" height="46" rx="6"/><path class="s a" d="M191 50l-8 14h8l-8 14"/>`),
  // 19 salvare
  19: () => `<div class="flow">
    <div class="step"><span>${kbd('Ctrl')}<i>+</i>${kbd('S')}</span></div>
    <div class="arr"><svg viewBox="0 0 24 24"><path class="s" d="M4 12h15M13 6l6 6-6 6"/></svg></div>
    <div class="step tiles sm"><div class="tile"><svg viewBox="0 0 24 24"><path class="s" d="M5 4h11l3 3v13H5z"/><path class="s" d="M8 4v5h7V4M8 20v-6h8v6"/></svg></div>
    <div class="tile"><svg viewBox="0 0 24 24"><path class="s" d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17.5 18z"/></svg></div></div></div>`,
  // 20 logout
  20: () => svg(`
    <circle class="soft s" cx="80" cy="60" r="28"/><circle class="s" cx="80" cy="52" r="8"/><path class="s" d="M62 80q18-20 36 0"/>
    <g class="s a exit"><path d="M138 40h-14a4 4 0 0 0-4 4v32a4 4 0 0 0 4 4h14"/><path d="M134 60h40M164 50l10 10-10 10"/></g>`),
};

// ---- grafiche 21-50 ----
const ARR = '<svg viewBox="0 0 24 24"><path class="s" d="M4 12h15M13 6l6 6-6 6"/></svg>';
const ICO = {
  print: '<path class="s" d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',
  undo: '<path class="s" d="M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-4"/>',
  all: '<rect class="s" x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="3 3"/><path class="s" d="M7 9h10M7 13h10M7 17h6"/>',
  cut: '<circle class="s" cx="6" cy="6" r="2.5"/><circle class="s" cx="6" cy="18" r="2.5"/><path class="s" d="M8 7.5L20 18M8 16.5L20 6"/>',
  crop: '<path class="s" d="M6 3v13a2 2 0 0 0 2 2h13M3 6h13a2 2 0 0 1 2 2v13"/>',
  zoom: '<circle class="s" cx="10" cy="10" r="6"/><path class="s" d="M15 15l5 5M10 7v6M7 10h6"/>',
};
const keysHtml = (a) => a.map(kbd).join('<i>+</i>');
const keyflow = (a, ic) =>
  `<div class="flow"><div class="step"><span>${keysHtml(a)}</span></div><div class="arr">${ARR}</div>` +
  `<div class="step tiles"><div class="tile"><svg viewBox="0 0 24 24">${ICO[ic]}</svg></div></div></div>`;
const cloudP = (x, y, k = 1) =>
  `<path class="s" transform="translate(${x} ${y}) scale(${k})" d="M-22 10a11 11 0 0 1-1-22A16 16 0 0 1 8-16 13 13 0 0 1 22 10z"/>`;
const addrBar = (inner) =>
  `<rect class="f s" x="16" y="30" width="208" height="40" rx="20"/>${inner}`;
const person = (x, y, r = 7) =>
  `<g class="s"><circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r * 1.6} ${y + r * 2.6}q${r * 1.6}-${r * 2.4} ${r * 3.2} 0"/></g>`;
const gridCells = (x, y, cw, ch, c, r) => {
  let o = '';
  for (let i = 0; i <= c; i++) o += `M${x + i * cw} ${y}v${r * ch}`;
  for (let j = 0; j <= r; j++) o += `M${x} ${y + j * ch}h${c * cw}`;
  return `<path class="s" stroke-width="1" d="${o}"/>`;
};

Object.assign(VISUALS, {
  21: () => svg(`<rect class="f s" x="30" y="26" width="180" height="40" rx="12"/>
    ${[52, 70, 88, 106, 124, 142].map((x) => `<circle class="ink" cx="${x}" cy="46" r="4"/>`).join('')}
    <g class="s a" transform="translate(186 46)"><path d="M0-10l9 3v7q0 8-9 11-9-3-9-11v-7z"/><path d="M-4 0l3 3 6-6"/></g>
    <rect class="af" x="30" y="84" width="40" height="8" rx="4"/><rect class="af" x="74" y="84" width="40" height="8" rx="4"/><rect class="af" x="118" y="84" width="40" height="8" rx="4"/><rect class="soft" x="162" y="84" width="48" height="8" rx="4"/>`),
  22: () => svg(`<rect class="f s" x="12" y="38" width="216" height="44" rx="22"/>
    <rect class="f" x="30" y="56" width="56" height="8" rx="4"/>
    ${ring(110, 60, 17)}<circle class="af" cx="110" cy="60" r="15"/><text x="110" y="68" text-anchor="middle" font-size="21" font-weight="700" fill="#fff">@</text>
    <rect class="f" x="138" y="56" width="70" height="8" rx="4"/>`),
  23: () => svg(`<rect class="f s" x="50" y="34" width="110" height="72" rx="8"/><path class="s" d="M50 40l55 36 55-36"/>
    <g transform="translate(160 36)"><path class="f s a" d="M0-22l22 40h-44z" /><path class="s a" d="M0-9v14M0 10v1"/></g>
    <path class="s a hookl" d="M196 70q12 0 12 14t-14 14" stroke-dasharray="3 4"/>`),
  24: () => svg(`${cloudP(120, 52, 1.1)}<g class="s a dl" style="animation-direction:reverse"><path d="M120 108V62M106 76l14-14 14 14"/></g>`),
  25: () => svg(`${cloudP(120, 42, 1.2)}
    <path class="s" stroke-dasharray="3 4" d="M100 62L56 92M140 62l44 30"/>
    <rect class="f s" x="30" y="86" width="50" height="30" rx="3"/><rect class="f s" x="170" y="76" width="24" height="42" rx="4"/>
    <circle class="ring" cx="120" cy="42" r="12"/>`),
  26: () => svg(`<path class="f s" d="M40 40a6 6 0 0 1 6-6h40l10 12h98a6 6 0 0 1 6 6v52a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z"/>
    ${docIcon(88, 78)}${docIcon(124, 78)}${docIcon(160, 78)}`),
  27: () => svg(`<rect class="f s" x="40" y="12" width="160" height="96" rx="4"/>
    <rect class="soft" x="41" y="13" width="158" height="20" rx="3"/>
    ${gridCells(40, 12, 40, 24, 4, 4)}
    <rect class="hl" x="81" y="37" width="38" height="22"/><rect class="s a" x="80" y="36" width="40" height="24"/>
    <text x="100" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#18181b">24</text>
    <rect class="af" x="124" y="85" width="72" height="18" opacity=".15"/><text x="160" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">Σ</text>`),
  28: () => keyflow(['Ctrl', 'P'], 'print'),
  29: () => keyflow(['Ctrl', 'Z'], 'undo'),
  30: () => keyflow(['Ctrl', 'A'], 'all'),
  31: () => keyflow(['Ctrl', 'X'], 'cut'),
  32: () => svg(`<g class="dl"><g transform="translate(120 20)">${docIcon(0, 0)}</g></g>
    <path class="f s" d="M82 54h76l-6 54a6 6 0 0 1-6 5H94a6 6 0 0 1-6-5z"/><path class="s" d="M76 54h88M108 54v-6h24v6M106 68v34M120 68v34M134 68v34" />`),
  33: () => svg(`${addrBar('')}${ring(120, 50, 0)}
    <rect class="hl" x="28" y="38" width="184" height="24" rx="12"/>
    <text x="48" y="55" font-size="13" fill="#18181b" font-family="ui-monospace,monospace">www.google.it</text>
    <rect class="caret-svg" x="146" y="42" width="2" height="16"/>
    <g class="s a" transform="translate(196 50)"><circle r="5"/><path d="M4 4l5 5"/></g>`),
  34: () => svg(`${addrBar('')}<rect class="hl" x="26" y="38" width="188" height="24" rx="12"/>
    ${ring(48, 50, 13)}<g class="s a" transform="translate(48 50)"><rect x="-5" y="-1" width="10" height="8" rx="1.5"/><path d="M-3-1v-3a3 3 0 0 1 6 0v3"/></g>
    <text x="66" y="55" font-size="13" fill="#18181b" font-family="ui-monospace,monospace"><tspan fill="#16a34a" font-weight="700">https</tspan>://sito.it</text>`),
  35: () => svg(`${[0, 1, 2].map((i) => `<g transform="translate(${22 + i * 68} 22)"><rect class="f s" width="58" height="56" rx="8"/><rect class="f" x="8" y="10" width="42" height="5" rx="2"/><rect class="f" x="8" y="21" width="30" height="5" rx="2"/><g class="s a" transform="translate(29 42)"><circle r="7"/><path d="M-3 0l2.5 2.5L3.5-2"/></g></g>`).join('')}
    <g class="s a" transform="translate(120 98)"><circle r="9"/><path d="M7 7l9 9"/></g>`),
  36: () => svg(`<rect class="f s" x="84" y="54" width="72" height="52" rx="8"/><path class="s" d="M98 54V40a22 22 0 0 1 44 0v14"/>
    <circle class="af" cx="120" cy="78" r="6"/><path class="s a" d="M120 84v10"/>${ring(120, 78, 16)}`),
  37: () => svg(`<g transform="translate(40 60)">${docIcon(0, 0)}</g>
    <path class="s a" d="M70 60h28M92 54l6 6-6 6"/>
    <g transform="translate(135 52)"><rect class="f s" x="-14" y="-20" width="30" height="38" rx="3"/><g transform="translate(6 8)">${docIcon(0, 0)}</g></g>
    ${cloudP(196, 62, .7)}`),
  38: () => svg(`${ring(120, 60, 34)}<path class="f s" d="M120 22l32 11v26q0 24-32 38-32-14-32-38V33z"/><path class="s a" d="M104 60l11 11 21-22" stroke-width="3"/>`),
  39: () => svg(`<path class="s" d="M64 76V64a56 56 0 0 1 112 0v12"/><rect class="f s" x="52" y="74" width="22" height="34" rx="7"/><rect class="f s" x="166" y="74" width="22" height="34" rx="7"/>
    <circle class="ring" cx="120" cy="62" r="20"/><circle class="af" cx="120" cy="62" r="18"/><path d="M114 54l12 12-6 6V50l6 6-12 12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`),
  40: () => svg(`<g transform="translate(60 48)">${docIcon(0, 0)}<rect class="f s" x="-18" y="-24" width="36" height="48" rx="4" opacity="0"/></g>
    <rect class="af" x="96" y="44" width="76" height="30" rx="15"/><g stroke="#fff" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(116 59)"><circle cx="-4" cy="0" r="2.5"/><circle cx="6" cy="-6" r="2.5"/><circle cx="6" cy="6" r="2.5"/><path d="M-2-1l6-4M-2 1l6 4"/></g>
    <text x="144" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">· · ·</text>${ring(134, 59, 24)}
    ${person(196, 52, 6)}<rect class="f" x="168" y="94" width="56" height="8" rx="4"/>`),
  41: () => svg(`<rect class="f s" x="28" y="10" width="184" height="86" rx="8"/>
    ${[[78, 40], [162, 40], [78, 72], [162, 72]].map(([x, y]) => `<rect class="soft" x="${x - 34}" y="${y - 22}" width="68" height="40" rx="5"/>${person(x, y - 8, 5)}`).join('')}
    <circle class="af" cx="108" cy="106" r="7"/><circle class="f s" cx="132" cy="106" r="7"/>`),
  42: () => keyflow(['Win', 'Shift', 'S'], 'crop'),
  43: () => svg(`<rect class="f s" x="80" y="6" width="80" height="108" rx="12"/>
    ${[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => `<rect class="${r === 0 && c === 1 ? 'af' : 'soft'}" x="${90 + c * 24}" y="${22 + r * 28}" width="18" height="18" rx="5"/>`)).join('')}`),
  44: () => svg(`<g class="s a" transform="translate(120 48)"><g class="spin"><path d="M-18 0a18 18 0 0 1 30-13M18 0a18 18 0 0 1-30 13"/><path d="M12-20v8h-8M-12 20v-8h8"/></g></g>
    <rect class="soft" x="60" y="92" width="120" height="8" rx="4"/><rect class="af" x="60" y="92" width="78" height="8" rx="4"/>`),
  45: () => svg(`<rect class="f s" x="30" y="12" width="180" height="96" rx="4"/>${gridCells(30, 12, 45, 24, 4, 4)}
    <rect class="hl" x="76" y="37" width="43" height="22"/><rect class="s a" x="75" y="36" width="45" height="24"/>
    <rect class="af" x="84" y="62" width="30" height="16" rx="4"/><text x="99" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">B2</text>`),
  46: () => `<div class="flow"><div class="step"><span>${kbd('Shift ⇧')}<i>+</i>${kbd('a')}</span></div><div class="arr">${ARR}</div><div class="step"><span>${kbd('A')}</span></div></div>`,
  47: () => keyflow(['Ctrl', '+'], 'zoom'),
  48: () => svg(`<rect class="f s" x="34" y="22" width="172" height="86" rx="10"/>
    <circle class="soft s" cx="76" cy="58" r="16"/><path class="s" d="M62 86q14-18 28 0"/>
    <rect class="f" x="106" y="42" width="80" height="7" rx="3"/><rect class="f" x="106" y="56" width="56" height="7" rx="3"/>
    ${[110, 126, 142, 158, 174].map((x) => `<circle class="ink" cx="${x}" cy="84" r="3"/>`).join('')}
    <g class="s a" transform="translate(200 26)"><circle r="14" class="af" stroke="none"/><rect x="-5" y="-2" width="10" height="8" rx="1.5" style="stroke:#fff"/><path d="M-3-2v-3a3 3 0 0 1 6 0v3" style="stroke:#fff"/></g>`),
  49: () => svg(`<rect class="f s" x="50" y="8" width="104" height="82" rx="8"/><rect class="soft" x="58" y="16" width="88" height="48" rx="4"/>
    <path class="s" d="M66 58l20-20 14 14 10-10 22 20"/><circle class="s" cx="128" cy="30" r="4"/>
    <g class="s a" transform="translate(182 34)"><circle r="14"/><ellipse rx="6" ry="14"/><path d="M-14 0h28"/></g>
    ${person(70, 108, 4)}${person(100, 108, 4)}${person(130, 108, 4)}${person(160, 108, 4)}${person(190, 108, 4)}`),
  50: () => {
    const q = [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2]];
    const finder = (x, y) => `<rect class="s" x="${x}" y="${y}" width="22" height="22" rx="3" stroke-width="3"/><rect class="ink" x="${x + 6}" y="${y + 6}" width="10" height="10" rx="1"/>`;
    const dots = [[56, 8], [68, 20], [44, 32], [56, 44], [68, 56], [32, 56], [44, 68], [80, 44], [80, 68], [56, 68], [20, 44], [32, 20]];
    return svg(`<rect class="f s" x="70" y="2" width="100" height="116" rx="12"/><g transform="translate(78 14)">${finder(0, 0)}${finder(64, 0)}${finder(0, 64)}
      ${dots.map(([x, y]) => `<rect class="ink" x="${x}" y="${y}" width="8" height="8" rx="1"/>`).join('')}</g>
      <rect class="af scan" x="76" y="20" width="88" height="3" rx="1.5"/>`);
  },
});

// Trasforma i token [[Ctrl]] del testo in chip tastiera (testo già sicuro: lo scappiamo prima).
export function richText(s) {
  const esc = s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  return esc.replace(/\[\[(.+?)\]\]/g, (_, k) => kbd(k));
}
