const logEl = document.querySelector('#runtime-log');

function log(message) {
  if (!logEl) return;
  logEl.textContent = `${logEl.textContent}\n${message}`;
}

function clearLog() {
  if (logEl) logEl.textContent = 'Log limpo';
}

function runEventLoopDemo() {
  clearLog();

  log('1) inicio sincrono');

  setTimeout(() => {
    log('4) setTimeout (macrotask)');
  }, 0);

  queueMicrotask(() => {
    log('3) queueMicrotask (microtask)');
  });

  Promise.resolve().then(() => {
    log('3.1) Promise.then (microtask)');
  });

  log('2) fim sincrono');
}

function blockMainThread() {
  const start = performance.now();
  while (performance.now() - start < 800) {
    // busy loop proposital para demonstrar long task
  }
  log('Main thread bloqueada por ~800ms');
}

document.querySelector('#run-loop')?.addEventListener('click', runEventLoopDemo);
document.querySelector('#block-main')?.addEventListener('click', blockMainThread);
document.querySelector('#clear-runtime')?.addEventListener('click', clearLog);
