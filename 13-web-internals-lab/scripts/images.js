const logEl = document.querySelector('#images-log');

function log(message) {
  if (!logEl) return;
  logEl.textContent = `${logEl.textContent}\n${message}`;
}

function clearLog() {
  if (logEl) logEl.textContent = 'Log limpo';
}

async function measureAsset(url) {
  const start = performance.now();
  const response = await fetch(url, { cache: 'no-store' });
  const text = await response.text();
  const duration = performance.now() - start;
  return { bytes: new Blob([text]).size, duration };
}

async function run() {
  const tiny = await measureAsset('../assets/tiny.svg');
  const large = await measureAsset('../assets/large.svg');

  log(`tiny.svg -> ${tiny.bytes} bytes, ${(tiny.duration).toFixed(2)}ms`);
  log(`large.svg -> ${large.bytes} bytes, ${(large.duration).toFixed(2)}ms`);

  const ratio = (large.bytes / tiny.bytes).toFixed(2);
  log(`razão de tamanho: ${ratio}x`);
}

document.querySelector('#measure-images')?.addEventListener('click', () => {
  void run();
});

document.querySelector('#clear-images-log')?.addEventListener('click', clearLog);
