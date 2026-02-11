export type Price = {
  sku: string;
  value: number;
};

export type Article = {
  slug: string;
  title: string;
};

const catalog: Price[] = [
  { sku: 'camera-4k', value: 5299 },
  { sku: 'monitor-32', value: 2199 },
  { sku: 'teclado-pro', value: 699 }
];

const articles: Article[] = [
  { slug: 'arquitetura-next', title: 'Arquitetura Next em larga escala' },
  { slug: 'cache-invalidation', title: 'Cache invalidation sem sofrimento' },
  { slug: 'ssr-vs-isr', title: 'SSR vs ISR na vida real' }
];

export async function getLivePrices() {
  await new Promise((resolve) => setTimeout(resolve, 280));
  return catalog.map((item) => ({
    ...item,
    // Simula preco variando em cada request para justificar SSR/no-store.
    value: item.value + Math.floor(Math.random() * 30)
  }));
}

export async function getArticles() {
  // Dataset de perfil editorial para exemplos de ISR/force-cache.
  await new Promise((resolve) => setTimeout(resolve, 200));
  return articles;
}

export async function getStaticDocs() {
  // Dataset quase imutavel para exemplo de SSG.
  await new Promise((resolve) => setTimeout(resolve, 120));
  return [
    'Guia de convencoes de codigo',
    'Checklist de PR',
    'Playbook de incidente'
  ];
}
