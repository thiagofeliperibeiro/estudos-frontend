# 12 - Next BFF Nest Lab

Lab para estudar BFF com NestJS e frontend Next.js.

## Estrutura

- `frontend`: Next.js (porta `3120`).
- `bff`: NestJS (porta `3121`).

## Rodar

```bash
npm install
npm install --prefix bff
npm install --prefix frontend
cp frontend/.env.example frontend/.env.local
npm run dev
```

## O que praticar

1. Modulos, controllers e guards no Nest.
2. Contrato unico para frontend.
3. Separacao entre auth, observabilidade e dominio no BFF.
4. Testes e2e do BFF com Supertest.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Como modulo/guard do Nest ajuda em escala de time?
2. Qual responsabilidade de seguranca fica no guard e qual fica no dominio?
3. Qual vantagem de usar Nest aqui em vez de Node minimalista?
4. Como voce evoluiria este BFF para multiplos dominios sem acoplamento?
