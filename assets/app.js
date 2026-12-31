{
const nl = document.documentElement.lang === 'nl';
const T = nl ? {
  names: {bedrock: 'Bedrock', foundry: 'Foundry', onprem: 'on-premise'},
  key: 'Sleutel geldig en budget beschikbaar.',
  budget: 'Budget op: de gateway weigert met 422, zonder een model aan te roepen.',
  alias: a => `Alias ${a} gekozen.`,
  fail: n => `${n} geeft 503, ook na één nieuwe poging.`,
  fallback: 'Fallback naar open-chat.',
  ok: n => `Antwoord van ${n}. De app krijgt 200.`,
  none: 'Geen model over: de app krijgt 503.',
  local: 'On-premise is uit en er is bewust geen fallback naar de cloud: de app krijgt 503.',
  st: {used: 'Geeft antwoord', failed: 'Geprobeerd, 503', closed: 'Niet toegestaan', idle: 'Niet nodig', off: 'Niet aangeroepen'},
  copy: 'Kopiëren', copied: 'Gekopieerd', failedCopy: 'Kopiëren mislukt'
} : {
  names: {bedrock: 'Bedrock', foundry: 'Foundry', onprem: 'on-premise'},
  key: 'Key valid and budget available.',
  budget: 'Budget used up: the gateway refuses with 422 and calls no model.',
  alias: a => `Alias ${a} selected.`,
  fail: n => `${n} returns 503, also after one retry.`,
  fallback: 'Fall back to open-chat.',
  ok: n => `Answer from ${n}. The app gets 200.`,
  none: 'No model left: the app gets 503.',
  local: 'On-premise is down and there is deliberately no cloud fallback: the app gets 503.',
  st: {used: 'Answers', failed: 'Tried, 503', closed: 'Not allowed', idle: 'Not needed', off: 'Not called'},
  copy: 'Copy', copied: 'Copied', failedCopy: 'Copy failed'
};

// Mirrors examples/config.yaml: order inside an alias, then router fallbacks.
const routes = {
  'general-chat': [['bedrock', 'foundry'], ['onprem']],
  'open-chat': [['onprem', 'foundry']],
  'confidential-chat': [['onprem']]
};
const form = document.getElementById('sim');
const cap = s => s[0].toUpperCase() + s.slice(1);

function run() {
  const alias = form.elements.alias.value;
  const up = id => form.elements[id].checked;
  const groups = routes[alias], state = {}, log = [];
  let done = false;
  for (const id of ['bedrock', 'foundry', 'onprem']) state[id] = groups.flat().includes(id) ? 'idle' : 'closed';
  if (form.elements.budget.checked) {
    log.push(T.budget);
    for (const id in state) if (state[id] === 'idle') state[id] = 'off';
  } else {
    log.push(T.key, T.alias(alias));
    groups.forEach((group, i) => {
      if (done) return;
      if (i) log.push(T.fallback);
      for (const id of group) {
        if (up(id)) { state[id] = 'used'; log.push(T.ok(T.names[id])); done = true; break; }
        state[id] = 'failed'; log.push(cap(T.fail(T.names[id])));
      }
    });
    if (!done) log.push(alias === 'confidential-chat' ? T.local : T.none);
  }
  for (const id in state) {
    const el = document.getElementById('d-' + id);
    el.className = 'node dest ' + state[id];
    el.querySelector('span').textContent = T.st[state[id]];
  }
  document.getElementById('log').replaceChildren(...log.map(t => {
    const li = document.createElement('li'); li.textContent = t; return li;
  }));
}
if (form) { form.addEventListener('change', run); run(); }

// Beginner demo on the start page.
const demo = document.getElementById('demo');
const cases = nl ? {
  normal: ['used', 'idle', 'idle', 'De gateway stuurt gewone vragen eerst naar Bedrock. Het antwoord komt langs dezelfde weg terug.'],
  secret: ['closed', 'closed', 'used', 'De app geeft aan dat de vraag vertrouwelijk is. De gateway stuurt hem dan alleen naar het model in eigen huis.'],
  down: ['failed', 'used', 'idle', 'Bedrock reageert niet. De gateway probeert Foundry, en de app krijgt toch antwoord.'],
  budget: ['idle', 'idle', 'idle', 'Het team heeft zijn budget opgemaakt. De gateway houdt de vraag tegen, dus er komen geen kosten bij.']
} : {
  normal: ['used', 'idle', 'idle', 'The gateway sends ordinary questions to Bedrock first. The answer comes back the same way.'],
  secret: ['closed', 'closed', 'used', 'The app marks the question as confidential. The gateway then sends it only to the model in your own building.'],
  down: ['failed', 'used', 'idle', 'Bedrock does not respond. The gateway tries Foundry, and the app still gets an answer.'],
  budget: ['idle', 'idle', 'idle', 'The team has used up its budget. The gateway holds the question back, so no cost is added.']
};
function show() {
  const c = cases[demo.elements.case.value];
  ['bedrock', 'foundry', 'onprem'].forEach((id, i) => { document.getElementById('h-' + id).className = 'node dest ' + c[i]; });
  document.getElementById('say').textContent = c[3];
}
if (demo) { demo.addEventListener('change', show); show(); }

for (const fig of document.querySelectorAll('.code')) {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = T.copy;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(fig.querySelector('code').textContent); b.textContent = T.copied; }
    catch { b.textContent = T.failedCopy; }
    setTimeout(() => { b.textContent = T.copy; }, 1800);
  });
  fig.append(b);
}

// Remember the language and keep the reader in the same section when switching.
try { localStorage.setItem('lang', nl ? 'nl' : 'en'); } catch {}
for (const a of document.querySelectorAll('.lang a')) a.addEventListener('click', () => {
  let here = '';
  for (const s of document.querySelectorAll('section[id]')) if (s.getBoundingClientRect().top < 120) here = s.id;
  a.hash = here;
});
}
