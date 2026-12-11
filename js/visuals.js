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

// Trasforma i token [[Ctrl]] del testo in chip tastiera (testo già sicuro: lo scappiamo prima).
export function richText(s) {
  const esc = s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  return esc.replace(/\[\[(.+?)\]\]/g, (_, k) => kbd(k));
}
