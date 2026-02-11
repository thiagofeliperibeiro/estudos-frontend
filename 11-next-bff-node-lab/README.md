# 11 - Next BFF Node Lab

Lab de arquitetura com Next.js + BFF Node (Fastify).

## Estrutura

- `frontend`: app Next.js (porta `3110`).
- `bff`: API Fastify (porta `3111`).

## Rodar

```bash
npm install
npm install --prefix bff
npm install --prefix frontend
cp frontend/.env.example frontend/.env.local
npm run dev
```

## O que praticar

1. Versionamento de contrato no BFF.
2. Validacao de entrada com Zod.
3. Rate limit e cache no BFF.
4. Resiliencia (timeout, retry, fallback) entre BFF e servicos externos.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Qual problema de frontend o BFF resolve neste contexto?
2. O que deve ficar no BFF e o que nao deve ficar no BFF?
3. Qual validacao minima de entrada e obrigatoria no BFF?
4. Qual mecanismo de resiliencia voce adicionaria primeiro (timeout, retry, fallback)?
