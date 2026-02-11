# Next React Senior Estudos

Suite de projetos para estudo de **Next.js + React + JavaScript** em nivel senior.

## Stack Oficial (padrao para novos labs)

Sempre que voce pedir novos projetos, considerar esta stack como default:

- `Next.js` (preferencialmente App Router; usar Pages Router quando necessario por compatibilidade, ex: Module Federation)
- `React` (componentes funcionais, hooks, composicao)
- `TypeScript` (exceto quando o foco for JavaScript puro)
- `JavaScript moderno` (ES2022+, assincronismo, performance, fundamentos)
- `Node.js` + `npm`
- `ESLint` + `Prettier`
- Testes: `Vitest` + `Testing Library` + `Playwright`
- Pipeline: `GitHub Actions` + `Docker`
- BFF: `Node/Fastify` e `NestJS`
- Fundamentos profundos: `HTML` + `CSS` + `JavaScript` puro

## Politica de Versoes

- Para estudos desta suite, dependencias externas devem usar `latest` por padrao.
- Excecao: dependencias internas de workspace devem continuar como `workspace:*`.

## Projetos

- `01-next-rendering-lab`: SSR, SSG, ISR, CSR, RSC, Server Actions e API Routes.
- `02-next-testing-lab`: testes unitarios, integracao e e2e com qualidade de frontend.
- `03-next-pipeline-lab`: CI/CD, Docker, quality gates e estrategia de deploy.
- `04-next-javascript-lab`: fundamentos avancados de JavaScript aplicados em React.
- `05-next-microfrontend-lab`: microfrontends com Next.js + Module Federation.
- `06-next-auth-security-lab`: autenticacao, RBAC e hardening de seguranca.
- `07-next-observability-lab`: logs estruturados, request id e captura de erros.
- `08-next-performance-lab`: dynamic import, streaming/suspense e cache.
- `09-next-design-system-lab`: design tokens, componentes primitivos e acessibilidade.
- `10-next-data-layer-lab`: cache e mutacoes com TanStack Query.
- `11-next-bff-node-lab`: Next + BFF em Node/Fastify.
- `12-next-bff-nest-lab`: Next + BFF em NestJS modular.
- `13-web-internals-lab`: fundamentos profundos da web (browser, runtime e mini-react em JS puro).
- `14-next-best-practices-lab`: guia pratico de quando usar SSR/ISR/SSG/CSR/cache.

## Ordem recomendada

1. `01-next-rendering-lab`
2. `04-next-javascript-lab`
3. `02-next-testing-lab`
4. `03-next-pipeline-lab`
5. `08-next-performance-lab`
6. `06-next-auth-security-lab`
7. `07-next-observability-lab`
8. `09-next-design-system-lab`
9. `10-next-data-layer-lab`
10. `05-next-microfrontend-lab`
11. `11-next-bff-node-lab`
12. `12-next-bff-nest-lab`
13. `13-web-internals-lab`
14. `14-next-best-practices-lab`

## Requisitos

- Node >= 20
- npm >= 10

Cada projeto tem README proprio com roteiro de estudo.

## Trilha sugerida

Consulte `next-react-senior-estudos/TRILHA-SENIOR.md` para uma sequencia de estudo.
