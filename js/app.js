import { LANGS, detectLang, setLang, getLang, questions, explain, t } from './i18n.js';
import { VISUALS, richText } from './visuals.js';
import { isMuted, setMuted, sound, vibrate, confetti } from './fx.js';

const $ = (s) => document.querySelector(s);
const screen = $('#screen');

const shuffle = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const html = (tag, cls, h) => { const e = document.createElement(tag); e.className = cls; e.innerHTML = h; return e; };

function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const k in props) {
    if (k === 'class') e.className = props[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), props[k]);
    else e.setAttribute(k, props[k]);
  }
  kids.flat().forEach((c) => e.append(c));
  return e;
}

// ---- stato (usa gli id delle domande, indipendente dalla lingua) ----
const S = {
  view: 'home', // home | question | results | ready
  mode: 'test', // test | train
  queue: [], // id ancora da fare
  total: 0,
  pos: 0, // domande completate nel test
  firstTry: {}, // id -> true/false
  xp: 0,
  streak: 0,
  cur: null, // { id, order:[indici opzioni], disabled:[indici], mistake, done, msg }
  attempts: +localStorage.getItem('attempts') || 0,
  best: +localStorage.getItem('best') || 0,
};

const TEST_SIZE = 20;
const qById = (id) => questions().find((q) => q.id === id);

function updateStats() {
  $('#stats').hidden = S.view === 'home';
  $('#xpVal').textContent = S.xp;
  $('#streakVal').textContent = S.streak;
}

function startTest(kind = 'exam') {
  S.kind = kind; // 'practice' = tutte le domande, 'exam' = verifica da 20
  S.mode = 'test';
  const ids = shuffle(questions().map((q) => q.id));
  S.queue = kind === 'exam' ? ids.slice(0, TEST_SIZE) : ids;
  S.total = S.queue.length;
  S.pos = 0;
  S.firstTry = {};
  S.xp = 0;
  S.streak = 0;
  if (kind === 'exam') {
    S.attempts++;
    localStorage.setItem('attempts', S.attempts);
  }
  nextQuestion();
}

function startTrain() {
  S.mode = 'train';
  S.queue = shuffle(Object.keys(S.firstTry).filter((id) => !S.firstTry[id]).map(Number));
  nextQuestion();
}

function nextQuestion() {
  if (!S.queue.length) {
    if (S.mode === 'test') return finishTest();
    S.view = 'ready';
    sound.win();
    confetti();
    return render();
  }
  const id = S.queue[0];
  S.cur = { id, order: shuffle(qById(id).options.map((_, i) => i)), disabled: [], mistake: false, done: false, msg: null };
  S.view = 'question';
  render();
}

function finishTest() {
  const score = Object.values(S.firstTry).filter(Boolean).length;
  if (S.kind === 'exam' && score > S.best) {
    S.best = score;
    localStorage.setItem('best', score);
  }
  S.view = 'results';
  if (score === S.total) { sound.win(); confetti(); }
  render();
}

function answer(optIdx, btn) {
  const c = S.cur;
  if (c.done || c.disabled.includes(optIdx)) return;
  const opt = qById(c.id).options[optIdx];
  if (opt.ok) {
    c.done = true;
    c.msg = { kind: 'ok', text: t('correct'), expl: true };
    const first = !c.mistake;
    S.xp += first ? 10 : 3;
    if (first) S.streak++;
    if (S.mode === 'test') S.firstTry[c.id] = first;
    sound.correct();
    vibrate(40);
    render();
  } else {
    c.mistake = true;
    c.disabled.push(optIdx);
    S.streak = 0;
    if (S.mode === 'test') S.firstTry[c.id] = false;
    c.msg = { kind: 'bad', text: t('wrong'), why: opt.why, shake: optIdx };
    sound.wrong();
    vibrate([60, 40, 60]);
    render();
  }
}

function dontKnow() {
  const c = S.cur;
  if (c.done) return;
  c.mistake = true;
  S.streak = 0;
  if (S.mode === 'test') S.firstTry[c.id] = false;
  const opts = qById(c.id).options;
  const wrongLeft = opts.map((o, i) => i).filter((i) => !opts[i].ok && !c.disabled.includes(i));
  if (wrongLeft.length > 1) c.disabled.push(wrongLeft[Math.floor(Math.random() * wrongLeft.length)]);
  c.msg = { kind: 'hint', text: t('dontKnowHint') };
  sound.hint();
  render();
}

function advance() {
  const c = S.cur;
  S.queue.shift();
  if (S.mode === 'test') S.pos++;
  else if (c.mistake) S.queue.push(c.id);
  nextQuestion();
}

// ---- schermate ----
function render() {
  updateStats();
  screen.replaceChildren();
  screen.scrollTop = 0;
  if (S.view === 'home') return renderHome();
  if (S.view === 'question') return renderQuestion();
  if (S.view === 'results') return renderResults();
  if (S.view === 'ready') return renderReady();
}

function modeBtn(kind, title, desc) {
  return el('button', { class: 'btn mode' + (kind === 'exam' ? ' primary' : ''), type: 'button', onclick: () => startTest(kind) },
    el('b', {}, title), el('small', {}, desc));
}

function goHome() {
  S.view = 'home';
  render();
}

function renderHome() {
  screen.append(
    el('section', { class: 'card center' },
      el('div', { class: 'mascot', 'aria-hidden': 'true' }, '🤖'),
      el('h1', {}, t('appTitle')),
      el('p', { class: 'sub' }, t('subtitle')),
      el('p', { class: 'goal' }, t('goal')),
      S.best ? el('p', { class: 'muted' }, `${t('best')}: ${S.best}/${TEST_SIZE}`) : '',
      el('div', { class: 'modes' },
        modeBtn('practice', t('modePractice'), t('modePracticeDesc', { n: questions().length })),
        modeBtn('exam', t('modeExam'), t('modeExamDesc', { n: TEST_SIZE })))
    )
  );
}

function renderQuestion() {
  const c = S.cur;
  const q = qById(c.id);
  const train = S.mode === 'train';
  const pct = train ? 100 - (S.queue.length / Math.max(S.queue.length, 1)) * 0 : (S.pos / S.total) * 100;
  const label = train
    ? `${t('trainTitle')} · ${t('trainLeft', { n: S.queue.length })}`
    : t('questionOf', { n: S.pos + 1, total: S.total });

  const opts = c.order.map((i, pos) => {
    const o = q.options[i];
    const cls = ['btn', 'opt'];
    if (c.done && o.ok) cls.push('right');
    if (c.disabled.includes(i)) cls.push('wrong');
    if (c.msg && c.msg.shake === i) cls.push('shake');
    const mark = c.done && o.ok ? '✓' : c.disabled.includes(i) ? '✕' : 'ABCD'[pos];
    const b = el('button', { class: cls.join(' '), type: 'button', onclick: () => answer(i) },
      el('span', { class: 'letter' }, mark), el('span', { class: 'txt' }, o.t));
    if (c.disabled.includes(i) || c.done) b.disabled = true;
    return b;
  });

  const fb = el('div', { class: 'feedback', 'aria-live': 'polite' });
  if (c.msg) {
    fb.classList.add(c.msg.kind);
    fb.append(html('div', 'fbhead', (c.msg.kind === 'ok' ? CHECK : '') ) );
    fb.lastChild.append(el('strong', {}, c.msg.text));
    if (c.msg.why) fb.append(el('p', {}, c.msg.why));
    if (c.msg.expl) {
      const ex = el('div', { class: 'expl' });
      const viz = VISUALS[c.id];
      if (viz) ex.append(html('figure', 'viz', viz()));
      ex.append(el('h4', {}, t('explainTitle')), html('p', '', richText(explain(c.id))));
      fb.append(ex);
    }
  }

  screen.append(
    el('section', { class: 'qwrap' },
      el('div', { class: 'progress', role: 'progressbar', 'aria-valuenow': Math.round(pct), 'aria-valuemin': 0, 'aria-valuemax': 100 },
        el('div', { class: 'bar', style: `width:${train ? 0 : pct}%` })),
      el('p', { class: 'qlabel' }, label),
      el('h2', { class: 'qtext' }, q.q),
      el('div', { class: 'opts' }, opts),
      fb,
      el('div', { class: 'actions' },
        c.done
          ? el('button', { class: 'btn primary', type: 'button', onclick: advance },
              el('span', {}, t('next').replace(/\s*[→←]+\s*$/, '')), html('span', 'ico arrow', ARROW))
          : el('button', { class: 'btn ghost', type: 'button', onclick: dontKnow }, t('dontKnow')))
    )
  );
  if (train) screen.querySelector('.progress').hidden = true;
  if (c.done) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function renderResults() {
  const score = Object.values(S.firstTry).filter(Boolean).length;
  const wrong = S.total - score;
  const perfect = score === S.total;
  const exam = S.kind === 'exam';
  const ratio = score / S.total;
  const badge = perfect ? '🥇' : ratio >= 0.8 ? '🥈' : ratio >= 0.6 ? '🥉' : '';
  const ok = exam ? score >= 12 : ratio >= 0.6;
  const msg = perfect ? t('perfect') : !exam ? t('practiceMsg') : ok ? t('passed') : t('notPassed');
  const chip = (v, l) => el('div', { class: 'stat' }, el('b', {}, v), el('span', {}, l));

  screen.append(
    el('section', { class: 'card center' },
      el('h2', {}, t('results')),
      badge ? el('div', { class: 'badge', 'aria-label': t('badge') }, badge) : '',
      el('div', { class: 'score' }, `${score}/${S.total}`),
      el('p', { class: 'muted' }, t('firstTry')),
      el('p', { class: 'msg ' + (perfect ? 'win' : ok ? 'pass' : 'fail') }, msg),
      el('div', { class: 'stats-grid' },
        chip(wrong, t('mistakes')), chip(S.xp, t('totalXp')),
        ...(exam ? [chip(S.attempts, t('attempts')), chip(`${S.best}/${TEST_SIZE}`, t('best'))] : [])),
      wrong ? el('button', { class: 'btn primary', type: 'button', onclick: startTrain }, t('trainErrors')) : '',
      el('button', { class: 'btn ' + (wrong ? 'ghost' : 'primary'), type: 'button', onclick: () => startTest(S.kind) }, t('retryTest')),
      el('button', { class: 'btn ghost', type: 'button', onclick: goHome }, t('home'))
    )
  );
}

function renderReady() {
  screen.append(
    el('section', { class: 'card center' },
      el('div', { class: 'mascot', 'aria-hidden': 'true' }, '🎉'),
      el('h2', {}, t('readyTitle')),
      el('p', {}, t('readyText')),
      el('button', { class: 'btn primary big', type: 'button', onclick: () => startTest('exam') }, t('modeExam'))
    )
  );
}

// ---- controlli globali ----
const sel = $('#lang');
for (const code in LANGS) sel.append(el('option', { value: code }, LANGS[code].name));

async function changeLang(code) {
  await setLang(code);
  sel.value = getLang();
  refreshMute();
  render();
}
sel.addEventListener('change', () => changeLang(sel.value));

function refreshMute() {
  const m = isMuted();
  const b = $('#muteBtn');
  b.textContent = m ? '🔇' : '🔊';
  b.setAttribute('aria-pressed', String(m));
  b.setAttribute('aria-label', m ? t('unmute') : t('mute'));
}
$('#muteBtn').addEventListener('click', () => { setMuted(!isMuted()); refreshMute(); });

changeLang(detectLang()).catch((e) => {
  screen.textContent = 'Errore di caricamento: ' + e.message;
});
