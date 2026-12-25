// «Trekk en skjorte»: a group of friends writes in their names, everyone draws one
// half of a pair, and the cards are turned one by one. Nothing is sent to us: the names
// live on this page and in the link the group sends to each other, after the # sign,
// which a browser never sends to a server.
Object.assign(NB, {
  'Tap a card to turn it.': 'Trykk på et kort for å snu det.',
  '{n} left.': '{n} igjen.',
  'Tap to turn': 'Trykk for å snu',
  'Who belongs together?': 'Hvem hører sammen?', 'Everyone has a shirt.': 'Alle har fått skjorte.',
  'Congratulations to {a} and {b}.': 'Gratulerer til {a} og {b}.',
  "{a} and {b}. We'll say no more.": '{a} og {b}. Vi sier ikke mer.',
  '{a} and {b}. Someone has to explain this at home.': '{a} og {b}. Noen må forklare det hjemme.',
  '{a} and {b}, you have to stand next to each other.': '{a} og {b}, dere må stå ved siden av hverandre.',
  '{a} and {b}. It was bound to happen.': '{a} og {b}. Det måtte jo skje.',
  '{a} and {b}. The rest of you, take a picture.': '{a} og {b}. Dere andre tar bilde.',
  '{a} is on their own. Such is life.': '{a} står alene. Sånn er livet.',
  "Pick your sizes and you're set.": 'Velg størrelser, så er dere klare.',
  'Size': 'Størrelse', 'Name {n}': 'Navn {n}', 'Remove {name}': 'Fjern {name}',
  'Put all in the bag · {price}': 'Legg alle i handlekurven · {price}',
  'Deal again': 'Trekk på nytt', 'Change the names': 'Endre navnene',
  'Send to the group': 'Send til gjengen', 'Send the link, and everyone turns their own card.': 'Send lenken, så snur alle sitt eget kort.',
  'I dealt us all a shirt. Tap your name:': 'Jeg har trukket skjorter til oss. Trykk på navnet ditt:',
  'Someone dealt you all a shirt. Tap your name.': 'Noen har trukket skjorter til dere. Trykk på navnet ditt.',
  'Do it with your own friends': 'Trekk for din egen gjeng',
  'Write in at least two names.': 'Skriv inn minst to navn.',
  'Two of you have the same name. Add a letter.': 'To av dere heter det samme. Legg til en bokstav.',
  'Pick a size for {name}.': 'Velg størrelse til {name}.',
  'The link is copied.': 'Lenken er kopiert.',
});

const DRAW_MAX = 12;
const drawEl = id => document.getElementById(id);
let drawn = []; // one entry for each person: { name, shirt, pair, turned }
let fromFriend = false; // true when the draw came in a link from someone else
let inBag = []; // what this page has put in the bag: { id, size }

// A fair shuffle.
function shuffled(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const r = new Uint32Array(1); crypto.getRandomValues(r);
    const j = r[0] % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---- The names ----
function addNameRow(value) {
  const box = drawEl('drawNames');
  if (box.children.length >= DRAW_MAX) return null;
  const row = document.createElement('div');
  row.className = 'draw-row';
  const input = document.createElement('input');
  input.type = 'text'; input.maxLength = 20; input.value = value || '';
  input.autocomplete = 'off'; input.setAttribute('autocapitalize', 'words'); input.enterKeyHint = 'next';
  const off = document.createElement('button');
  off.type = 'button'; off.textContent = '✕';
  off.addEventListener('click', () => { row.remove(); tidyRows(); });
  input.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const next = row.nextElementSibling;
    e.preventDefault();
    if (next) next.querySelector('input').focus();
    else if (input.value.trim() && box.children.length < DRAW_MAX) addNameRow().querySelector('input').focus();
    else drawEl('drawForm').requestSubmit();
  });
  row.append(input, off);
  box.append(row);
  tidyRows();
  return row;
}
function tidyRows() {
  const rows = [...drawEl('drawNames').children];
  rows.forEach((row, i) => {
    const input = row.querySelector('input');
    input.placeholder = t('Name {n}', { n: i + 1 });
    input.setAttribute('aria-label', input.placeholder);
    row.querySelector('button').setAttribute('aria-label', t('Remove {name}', { name: input.placeholder }));
    row.querySelector('button').hidden = rows.length <= 2;
  });
  drawEl('drawMore').hidden = rows.length >= DRAW_MAX;
}

// ---- The draw ----
function drawShirts(names) {
  // Several shirts can share the same other half (the desserts). Only one of them is in a draw.
  const used = new Set();
  const pairs = shuffled(PAIRS).filter(([, b]) => !used.has(b.id) && used.add(b.id));
  const people = shuffled(names);
  drawn = [];
  while (people.length > 1 && pairs.length) {
    const [a, b] = pairs.pop();
    const n = drawn.length / 2;
    const [first, second] = shuffled([a, b]);
    drawn.push({ name: people.pop(), shirt: first, pair: n }, { name: people.pop(), shirt: second, pair: n });
  }
  // With an odd number, the last one gets a shirt that works alone.
  const alone = shuffled(SHOWN.filter(p => !p.pair && (isNorwegian() || p.lang !== 'nb')));
  while (people.length && alone.length) drawn.push({ name: people.pop(), shirt: alone.pop(), pair: null });
  // The cards lie in the order the names were written, so the order gives nothing away.
  drawn.sort((x, y) => names.indexOf(x.name) - names.indexOf(y.name));
}

// ---- A draw as a link ----
function drawToLink() {
  const bytes = new TextEncoder().encode(JSON.stringify(drawn.map(d => [d.name, d.shirt.id])));
  const code = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `https://www.voxclunibus.com/${isNorwegian() ? 'trekk' : 'deal'}#${code}`;
}
// Anyone can write such a link, so everything in it is checked. Returns null when it does not hold.
function drawFromLink(code) {
  try {
    const bytes = Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const list = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    if (!Array.isArray(list) || list.length < 2 || list.length > DRAW_MAX) return null;
    const people = list.map(([name, id]) => ({ name: String(name).trim().slice(0, 20), shirt: SHOWN.find(p => p.id === id), pair: null }));
    if (people.some(d => !d.name || !d.shirt) || new Set(people.map(d => d.shirt.id)).size < people.length) return null;
    let n = 0;
    people.forEach(d => {
      const mate = d.pair === null && people.find(x => x !== d && d.shirt.pair && x.shirt.id === d.shirt.pair);
      if (mate) d.pair = mate.pair = n++;
    });
    return people;
  } catch (e) { return null; }
}

function showCards() {
  const box = drawEl('drawCards');
  box.textContent = '';
  drawEl('drawSend').hidden = fromFriend;
  drawEl('drawAfter').hidden = true;
  drawn.forEach(d => {
    d.turned = false;
    const card = document.createElement('button');
    card.type = 'button'; card.className = 'draw-card';
    const inner = document.createElement('span'); inner.className = 'draw-inner';
    const back = document.createElement('span'); back.className = 'draw-side draw-back';
    const who = document.createElement('b'); who.textContent = d.name;
    const tip = document.createElement('span'); tip.textContent = t('Tap to turn');
    back.append(who, tip);
    const front = document.createElement('span'); front.className = 'draw-side draw-front';
    const img = document.createElement('img'); img.alt = d.shirt.name; img.src = close(d.shirt); img.width = 400; img.height = 400;
    const under = document.createElement('b'); under.textContent = d.name;
    front.append(img, under);
    // Only the side that faces up is read out.
    front.setAttribute('aria-hidden', 'true');
    inner.append(back, front);
    card.append(inner);
    card.addEventListener('click', () => turnCard(d, card));
    d.card = card; d.sides = [back, front];
    box.append(card);
  });
  drawEl('drawHint').textContent = t(fromFriend ? 'Someone dealt you all a shirt. Tap your name.' : 'Tap a card to turn it.');
}

function openDraw() {
  drawEl('drawForm').hidden = true;
  drawEl('drawResult').hidden = false;
  // The friend has nothing to write in, so the invitation to do so is left out.
  drawEl('drawIntro').hidden = fromFriend;
  showCards();
}
function backToNames() {
  fromFriend = false;
  drawEl('drawIntro').hidden = false;
  drawEl('drawResult').hidden = true;
  drawEl('drawForm').hidden = false;
}

function turnCard(d, card) {
  if (d.turned) return;
  d.turned = true;
  card.classList.add('turned');
  card.setAttribute('aria-disabled', 'true');
  d.sides[0].setAttribute('aria-hidden', 'true');
  d.sides[1].removeAttribute('aria-hidden');
  const mate = d.pair === null ? null : drawn.find(x => x !== d && x.pair === d.pair);
  if (mate && mate.turned) setTimeout(() => { card.classList.add('pair-lit'); mate.card.classList.add('pair-lit'); }, 500);
  const left = drawn.filter(x => !x.turned).length;
  drawEl('drawHint').textContent = left ? t('{n} left.', { n: left }) : t('Everyone has a shirt.');
  if (!left) setTimeout(showMatches, 900);
}

const DRAW_LINES = ['Congratulations to {a} and {b}.', "{a} and {b}. We'll say no more.", '{a} and {b}. Someone has to explain this at home.',
  '{a} and {b}, you have to stand next to each other.', '{a} and {b}. It was bound to happen.', '{a} and {b}. The rest of you, take a picture.'];

function showMatches() {
  const box = drawEl('drawAfter');
  box.textContent = '';
  drawEl('drawSend').hidden = true;
  // Norwegian shirts are sold in Norway only. A friend abroad may look, but not buy.
  const canBuy = PRICING.country === 'NO' || drawn.every(d => d.shirt.lang !== 'nb');
  const head = document.createElement('h2'); head.textContent = t('Who belongs together?');
  const list = document.createElement('ul'); list.className = 'draw-pairs';
  const lines = shuffled(DRAW_LINES);
  const seen = new Set();
  drawn.forEach(d => {
    if (seen.has(d)) return;
    const li = document.createElement('li'), small = document.createElement('small');
    const mate = d.pair === null ? null : drawn.find(x => x !== d && x.pair === d.pair);
    if (mate) {
      seen.add(mate);
      // The one with the sentence is named first, the answer second.
      const [a, b] = d.shirt.pairName ? [d, mate] : [mate, d];
      li.append(t(lines.pop() || DRAW_LINES[0], { a: a.name, b: b.name }));
      small.textContent = a.shirt.pairName;
    } else {
      li.append(t('{a} is on their own. Such is life.', { a: d.name }));
      small.textContent = d.shirt.name;
    }
    li.append(small);
    list.append(li);
  });

  const note = document.createElement('p'); note.textContent = t("Pick your sizes and you're set.") + ' ';
  // Opens beside this page, because the draw is gone if the page is left.
  const guide = document.createElement('a'); guide.href = 'faq.html#sizing'; guide.target = '_blank'; guide.rel = 'noopener';
  guide.textContent = t('Size guide'); guide.style.textDecoration = 'underline';
  note.append(guide);
  note.style.margin = '0 0 14px';
  const sizes = document.createElement('div'); sizes.className = 'draw-sizes';
  drawn.forEach(d => {
    const label = document.createElement('label');
    const sel = document.createElement('select');
    sel.append(new Option(t('Size'), ''));
    Object.keys(d.shirt.variants[d.shirt.defaultColor]).forEach(s => sel.append(new Option(s, s)));
    sel.value = d.size || '';
    sel.addEventListener('change', () => { d.size = sel.value; sel.classList.remove('missing'); showTotal(); });
    d.select = sel;
    label.append(d.name, sel);
    sizes.append(label);
  });

  const buttons = document.createElement('div'); buttons.className = 'draw-buttons';
  const button = (cls, text, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; b.addEventListener('click', fn); buttons.append(b); return b; };
  // The largest sizes cost a little more, so the sum follows what is chosen and matches the bag.
  const buy = canBuy && button('btn-red', '', allInBag);
  function showTotal() {
    if (buy) buy.textContent = t('Put all in the bag · {price}', { price: fmt(drawn.reduce((sum, d) => sum + ((d.shirt.priceBySize || {})[d.size] || d.shirt.price), 0)) });
  }
  showTotal();
  if (fromFriend) {
    button('btn', t('Do it with your own friends'), () => { backToNames(); drawEl('drawForm').scrollIntoView({ block: 'center' }); });
  } else {
    button('btn', t('Send to the group'), sendDraw);
    button('btn', t('Deal again'), () => { drawShirts(drawn.map(d => d.name)); showCards(); drawEl('drawHint').scrollIntoView({ block: 'start', behavior: 'smooth' }); });
    button('btn', t('Change the names'), backToNames);
  }
  box.append(head, list, ...(canBuy ? [note, sizes] : []), buttons);
  box.hidden = false;
}

function allInBag() {
  const missing = drawn.find(d => !d.size);
  if (missing) {
    drawn.forEach(d => d.select.classList.toggle('missing', !d.size));
    showToast(t('Pick a size for {name}.', { name: missing.name }));
    missing.select.focus();
    return;
  }
  // Pressed twice, after a new size or after a new deal: the bag gets this draw, not one more on top.
  const again = inBag.length > 0;
  inBag.forEach(old => {
    const i = cart.findIndex(x => x.id === old.id && x.size === old.size);
    if (i >= 0 && --cart[i].qty < 1) cart.splice(i, 1);
  });
  inBag = drawn.map(d => ({ id: d.shirt.id, size: d.size }));
  drawn.forEach((d, i) => addToCart(d.shirt, d.size, again || i > 0));
  openCart();
}

async function sendDraw() {
  const text = t('I dealt us all a shirt. Tap your name:'), url = drawToLink();
  countStep('/steg/delt');
  if (navigator.share) { try { await navigator.share({ text, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text + ' ' + url); showToast(t('The link is copied.')); } catch (e) {}
}

whenPricing(() => {
  if (isNorwegian()) document.title = 'Trekk en skjorte | Voxclunibus';
  if (PRICING.country !== 'NO') PAIRS = PAIRS.filter(x => x[0].lang !== 'nb');
  for (let i = 0; i < 4; i++) addNameRow();
  drawEl('drawSendGo').addEventListener('click', sendDraw);
  const sent = window.sentDraw && drawFromLink(window.sentDraw);
  if (sent) {
    drawn = sent;
    fromFriend = true;
    countStep('/steg/trekk-fra-venn');
    openDraw();
  }
  drawEl('drawMore').addEventListener('click', () => { const row = addNameRow(); if (row) row.querySelector('input').focus(); });
  drawEl('drawForm').addEventListener('submit', e => {
    e.preventDefault();
    const names = [...document.querySelectorAll('.draw-row input')].map(i => i.value.trim()).filter(Boolean);
    if (names.length < 2) { showToast(t('Write in at least two names.')); return; }
    if (new Set(names.map(n => n.toLowerCase())).size < names.length) { showToast(t('Two of you have the same name. Add a letter.')); return; }
    countStep('/steg/trekk');
    drawShirts(names);
    document.activeElement.blur();
    openDraw();
    drawEl('drawResult').scrollIntoView({ block: 'start' });
  });
});
