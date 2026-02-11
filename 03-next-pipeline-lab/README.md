# 03 - Next Pipeline Lab

Projeto para estudar pipeline de frontend com Next.js.

## O que este lab cobre

- Quality gates: lint, typecheck, testes, build.
- Workflow de CI no GitHub Actions.
- Workflow de CD por tag semver.
- Build e execucao em container Docker.

## Rodar local

```bash
npm install
npm run dev
```

## Rodar quality gate local

```bash
./scripts/quality-gate.sh
```

## Rodar via Docker

```bash
docker compose up --build
```

## Estudo senior recomendado

1. Adicione cobertura minima no CI.
2. Adicione cache de dependencias e artifacts.
3. Evolua o CD para staging e producao com aprovacao manual.
4. Adicione estrategia de rollback automatizado.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Qual etapa do quality gate voce considera obrigatoria para bloquear merge?
2. Qual trade-off existe entre pipeline rapido e pipeline confiavel?
3. Em caso de deploy com erro, qual estrategia de rollback voce aplicaria?
4. Qual melhoria concreta voce faria primeiro no workflow de CI/CD?
