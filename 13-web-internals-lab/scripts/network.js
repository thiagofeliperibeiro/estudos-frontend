const logEl = document.querySelector('#network-log');

function log(message) {
  if (!logEl) return;
  logEl.textContent = `${logEl.textContent}\n${message}`;
}

function clearLog() {
  if (!logEl) return;
  logEl.textContent = 'Log reiniciado...';
}

async function timedFetch(label) {
  const url = `../assets/data.json?ts=${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const start = performance.now();
  const response = await fetch(url);
  const payload = await response.json();
  const end = performance.now();

  const entry = performance.getEntriesByName(url).at(-1);

  log(`[${label}] status=${response.status} total=${(end - start).toFixed(2)}ms`);
  if (entry) {
    log(
      `[${label}] transfer=${entry.transferSize || 0}B, duration=${entry.duration.toFixed(2)}ms`
    );
  }
  log(`[${label}] itens=${payload.items.join(', ')}`);
}

document.querySelector('#single-fetch')?.addEventListener('click', async () => {
  await timedFetch('single');
});

document.querySelector('#parallel-fetch')?.addEventListener('click', async () => {
  const start = performance.now();
  await Promise.all(Array.from({ length: 5 }, (_, idx) => timedFetch(`parallel-${idx + 1}`)));
  log(`total paralelo=${(performance.now() - start).toFixed(2)}ms`);
});

document.querySelector('#clear-log')?.addEventListener('click', clearLog);
