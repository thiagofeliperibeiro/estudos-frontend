# 01 - Next Rendering Lab

Projeto para estudar tudo de client side e server side no Next.js App Router.

## O que voce pratica

- SSR dinamico (`/ssr`)
- SSG (`/ssg`)
- ISR com `revalidate` (`/isr`)
- CSR com fetch no browser (`/csr`)
- React Server Components (`/rsc`)
- Composicao hibrida server + client (`/hybrid`)
- Server Actions (`/actions`)
- Route Handlers (`/api/time`, `/api/products`)

## Rodar

```bash
npm install
npm run dev
```

App em `http://localhost:3010`.

## Roteiro de estudo

1. Abra duas abas em `/ssr` e atualize em momentos diferentes para ver render a cada request.
2. Compare `/ssg` e `/isr` para entender quando o HTML muda.
3. Abra Network no `/csr` e valide fetch no cliente apos hidratacao.
4. Observe `/rsc` e `/hybrid` para diferenciar o que vai para bundle client.
5. Use `/actions` para estudar mutacao server-first sem endpoint manual.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Qual criterio voce usou para separar SSR, SSG, ISR e CSR em cada rota?
2. Qual risco de negocio aparece se voce trocar uma rota de `no-store` por `revalidate`?
3. Em qual caso deste lab React Server Components traz ganho mais claro?
4. Qual rota teria pior impacto de custo se recebesse trafego muito alto?
