const storageLog = document.querySelector('#storage-log');
const corsLog = document.querySelector('#cors-log');

function setText(node, text) {
  if (node) node.textContent = text;
}

function writeStorage() {
  localStorage.setItem('lab:user', JSON.stringify({ name: 'Thiago', role: 'frontend' }));
  sessionStorage.setItem('lab:session', JSON.stringify({ startedAt: new Date().toISOString() }));
  document.cookie = 'lab_pref=dark; path=/; samesite=strict';
  setText(storageLog, 'Dados salvos em localStorage, sessionStorage e cookie.');
}

function readStorage() {
  const local = localStorage.getItem('lab:user');
  const session = sessionStorage.getItem('lab:session');
  const cookies = document.cookie;
  setText(storageLog, `localStorage=${local}\nsessionStorage=${session}\ncookie=${cookies}`);
}

function clearStorage() {
  localStorage.removeItem('lab:user');
  sessionStorage.removeItem('lab:session');
  document.cookie = 'lab_pref=; Max-Age=0; path=/';
  setText(storageLog, 'Storage e cookie limpos.');
}

function needsPreflight(method, contentType, hasCustomHeader) {
  const safeMethod = ['GET', 'HEAD', 'POST'].includes(method);
  const safeContentType = [
    'application/x-www-form-urlencoded',
    'multipart/form-data',
    'text/plain'
  ].includes(contentType);

  return !safeMethod || !safeContentType || hasCustomHeader;
}

function analyzeCors() {
  const method = document.querySelector('#cors-method')?.value || 'GET';
  const contentType = document.querySelector('#cors-content-type')?.value || 'text/plain';
  const hasCustomHeader = Boolean(document.querySelector('#cors-custom-header')?.checked);

  const preflight = needsPreflight(method, contentType, hasCustomHeader);

  setText(
    corsLog,
    `method=${method}\ncontent-type=${contentType}\ncustom-header=${hasCustomHeader}\npreflight=${preflight ? 'SIM' : 'NAO'}`
  );
}

document.querySelector('#set-storage')?.addEventListener('click', writeStorage);
document.querySelector('#read-storage')?.addEventListener('click', readStorage);
document.querySelector('#clear-storage')?.addEventListener('click', clearStorage);
document.querySelector('#analyze-cors')?.addEventListener('click', analyzeCors);
