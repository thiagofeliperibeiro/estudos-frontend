const root = document.querySelector('#mini-react-root');
const logEl = document.querySelector('#mini-react-log');

const state = {
  count: 0,
  blue: true
};

let previousTree = null;

function log(message) {
  if (!logEl) return;
  logEl.textContent = `${message}\n${logEl.textContent}`;
}

function h(type, props = {}, ...children) {
  // h() cria um objeto de "virtual node", parecido com o papel do JSX no React.
  const normalizedChildren = children.flat().map((child) =>
    typeof child === 'object'
      ? child
      : { type: 'TEXT', props: { nodeValue: String(child) }, children: [] }
  );

  return { type, props, children: normalizedChildren };
}

function createDomNode(vnode) {
  if (vnode.type === 'TEXT') {
    return document.createTextNode(vnode.props.nodeValue);
  }

  const node = document.createElement(vnode.type);
  // Props sao aplicadas na criacao para refletir o virtual node no DOM real.
  updateProps(node, {}, vnode.props);
  vnode.children.forEach((child) => {
    node.appendChild(createDomNode(child));
  });
  return node;
}

function updateProps(node, oldProps, newProps) {
  Object.keys(oldProps)
    .filter((key) => key !== 'children' && !(key in newProps))
    .forEach((key) => {
      if (key.startsWith('on')) {
        node.removeEventListener(key.slice(2).toLowerCase(), oldProps[key]);
      } else {
        node.removeAttribute(key);
      }
    });

  Object.keys(newProps)
    .filter((key) => key !== 'children')
    .forEach((key) => {
      if (key.startsWith('on')) {
        if (oldProps[key]) {
          node.removeEventListener(key.slice(2).toLowerCase(), oldProps[key]);
        }
        node.addEventListener(key.slice(2).toLowerCase(), newProps[key]);
      } else {
        node.setAttribute(key, newProps[key]);
      }
    });
}

function changed(a, b) {
  // Heuristica minima de diff: tipo diferente ou texto alterado implica replace.
  return (
    typeof a !== typeof b ||
    a.type !== b.type ||
    (a.type === 'TEXT' && a.props.nodeValue !== b.props.nodeValue)
  );
}

function patch(parent, newNode, oldNode, index = 0) {
  // patch aplica reconciliacao incremental entre arvore antiga e nova.
  if (!oldNode) {
    parent.appendChild(createDomNode(newNode));
    log('append node');
    return;
  }

  if (!newNode) {
    parent.removeChild(parent.childNodes[index]);
    log('remove node');
    return;
  }

  if (changed(newNode, oldNode)) {
    parent.replaceChild(createDomNode(newNode), parent.childNodes[index]);
    log(`replace node: ${oldNode.type} -> ${newNode.type}`);
    return;
  }

  if (newNode.type !== 'TEXT') {
    updateProps(parent.childNodes[index], oldNode.props, newNode.props);
    const max = Math.max(newNode.children.length, oldNode.children.length);
    for (let i = 0; i < max; i += 1) {
      patch(parent.childNodes[index], newNode.children[i], oldNode.children[i], i);
    }
  }
}

function view(currentState) {
  return h(
    'section',
    { style: 'border:1px solid #d7e2ef;padding:0.9rem;border-radius:12px;background:#fff;' },
    h('h2', {}, 'Mini Component'),
    h('p', {}, `count = ${currentState.count}`),
    h(
      'p',
      {
        style: `color:${currentState.blue ? '#1d4ed8' : '#b91c1c'};font-weight:700;`
      },
      currentState.blue ? 'Tema azul' : 'Tema vermelho'
    )
  );
}

function render() {
  if (!root) return;
  const nextTree = view(state);
  // Reutiliza tree anterior para calcular diffs ao inves de recriar tudo.
  patch(root, nextTree, previousTree);
  previousTree = nextTree;
}

document.querySelector('#inc')?.addEventListener('click', () => {
  state.count += 1;
  render();
});

document.querySelector('#toggle')?.addEventListener('click', () => {
  state.blue = !state.blue;
  render();
});

document.querySelector('#rerender')?.addEventListener('click', render);

render();
