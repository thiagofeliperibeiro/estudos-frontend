# 10 - Next Data Layer Lab

Lab para estudar camada de dados no frontend.

## Topicos

- Query cache com TanStack Query.
- Mutation com optimistic update.
- Rollback em erro.
- Invalidation de cache.

## Rodar

```bash
npm install
npm run dev
```

App em `http://localhost:3100`.

## Evolucoes recomendadas

1. Adicionar retry/backoff customizado.
2. Implementar stale-while-revalidate por feature.
3. Simular conflito de dados e estrategia de reconciliacao.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Quando optimistic update melhora UX e quando aumenta risco?
2. Qual estrategia de rollback voce aplicou e por que ela funciona?
3. Em qual momento invalidar cache e melhor que atualizar cache localmente?
4. Que bug de sincronizacao de dados esse lab ajuda a evitar?
