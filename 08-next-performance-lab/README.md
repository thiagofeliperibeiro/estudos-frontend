# 08 - Next Performance Lab

Lab para estudar performance de frontend em Next.js.

## Topicos

- Dynamic import para reduzir JS inicial.
- Streaming com Suspense.
- Cache de dados no servidor.

## Rodar

```bash
npm install
npm run dev
```

App em `http://localhost:3080`.

## Exercicios

1. Medir Web Vitals por rota.
2. Comparar bundle com e sem dynamic import.
3. Definir budget de performance e bloquear PR no CI.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Qual ganho pratico voce observou com dynamic import?
2. Quando streaming com Suspense melhora UX de verdade?
3. Em qual caso cache no servidor pode gerar inconsistencia perigosa?
4. Qual budget de performance voce imporia para bloquear PR?
