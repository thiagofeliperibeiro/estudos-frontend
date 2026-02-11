# 14 - Next Best Practices Lab

Lab de **boas praticas de decisao** em Next.js.

## Objetivo

Aprender quando usar cada estrategia de renderizacao/cache e evitar escolha por "achismo".

## Rotas

- `/ssr-critical`: caso real para `no-store` (dado critico por request).
- `/isr-content`: caso real para `revalidate` (conteudo editorial).
- `/ssg-docs`: caso real para `force-static` (docs estaveis).
- `/csr-live`: caso real para client-side interativo (polling/atualizacao local).
- `/cache-decision`: comparativo pratico de politicas de cache.
- `/server-actions-form`: mutacao server-first com validacao no servidor.
- `/loading-error-boundaries`: padrao de loading e tratamento de erro por rota.
- `/parallel-fetch`: comparacao sequencial vs `Promise.all`.
- `/seo-metadata`: metadata dinamica por pagina com `generateMetadata`.

## Rodar

```bash
npm install
npm run dev
```

App em `http://localhost:3140`.

## Checklist de decisao (use em PR)

1. Se o dado estiver 60s atrasado, quebra negocio?
2. Essa pagina precisa SEO forte?
3. O usuario precisa interacao instantanea no cliente?
4. Qual impacto de custo se for SSR em todo request?
5. Qual plano de invalidacao quando o dado muda?
6. Requests independentes estao em paralelo?
7. A rota tem loading/error boundary para resiliencia?
8. A pagina tem metadata adequada para SEO/share?

## Regra curta

- Dado critico -> SSR/no-store.
- Dado editorial -> ISR/revalidate.
- Dado estavel -> SSG/force-static.
- Interacao local forte -> CSR.
- Mutacao simples no App Router -> Server Actions.
- Dependencias independentes -> Promise.all.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Qual regra voce vai usar para decidir entre SSR, ISR, SSG e CSR?
2. Em qual rota voce usaria `no-store` sem hesitar e por que?
3. Que criterio voce adotaria para usar Server Actions vs API Route?
4. Qual checklist deste lab voce aplicaria obrigatoriamente em todo PR?
