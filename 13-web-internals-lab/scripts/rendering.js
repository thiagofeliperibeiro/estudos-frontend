const boxesEl = document.querySelector('#boxes');
const logEl = document.querySelector('#render-log');

const BOX_COUNT = 240;

function log(text) {
  if (!logEl) return;
  logEl.textContent = text;
}

function createBoxes() {
  if (!boxesEl) return;
  boxesEl.innerHTML = '';
  for (let i = 0; i < BOX_COUNT; i += 1) {
    const box = document.createElement('div');
    box.className = 'box';
    boxesEl.appendChild(box);
  }
}

function layoutThrash() {
  if (!boxesEl) return;
  const boxes = Array.from(boxesEl.children);
  const start = performance.now();

  boxes.forEach((box, idx) => {
    const element = box;
    const height = element.clientHeight;
    element.style.width = `${height + (idx % 2)}px`;
    element.classList.toggle('alt');
  });

  const end = performance.now();
  log(`layout thrash: ${(end - start).toFixed(2)}ms`);
}

function batchUpdate() {
  if (!boxesEl) return;
  const boxes = Array.from(boxesEl.children);
  const start = performance.now();

  requestAnimationFrame(() => {
    boxes.forEach((box) => {
      box.classList.toggle('alt');
    });
    const end = performance.now();
    log(`batch update (rAF): ${(end - start).toFixed(2)}ms`);
  });
}

document.querySelector('#run-thrash')?.addEventListener('click', layoutThrash);
document.querySelector('#run-batch')?.addEventListener('click', batchUpdate);
document.querySelector('#reset-boxes')?.addEventListener('click', createBoxes);

createBoxes();
