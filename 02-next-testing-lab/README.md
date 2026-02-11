# 02 - Next Testing Lab

Projeto para estudar qualidade de frontend com testes em camadas.

## Stack

- Vitest + Testing Library para unit/integration.
- Playwright para e2e.

## Rodar

```bash
npm install
npm run dev
```

Em outro terminal:

```bash
npm run test
npm run test:e2e
```

## Plano de estudo

1. Escreva primeiro testes unitarios de funcoes puras (`lib/`).
2. Cubra comportamento de componentes com testes de integracao.
3. Mantenha poucos e2e para fluxos criticos.
4. Configure cobertura e gates no CI.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. O que deve ficar em teste unitario e o que deve ir para integracao?
2. Qual fluxo voce deixaria para e2e e por que ele nao deveria virar teste unitario?
3. Se um teste falha intermitentemente, qual diagnostico voce faria primeiro?
4. Qual regra minima de qualidade voce aplicaria no CI para este lab?
