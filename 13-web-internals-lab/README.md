# 13 - Web Internals Lab

Lab profundo de fundamentos da web usando **HTML + CSS + JavaScript** puro.

## Objetivo

Entender como browser, rede e runtime funcionam por baixo dos frameworks.

## Modulos

1. `01-http-network.html`: request lifecycle e waterfall.
2. `02-browser-rendering.html`: parser/layout/paint/composite.
3. `03-javascript-runtime.html`: event loop e long tasks.
4. `04-images-web-performance.html`: formatos, peso e lazy loading.
5. `05-react-under-the-hood.html`: mini virtual DOM + reconciliacao.
6. `06-security-cache-storage.html`: CORS, cookie e storage.

## Rodar

```bash
npm run dev
```

Abra `http://localhost:3130`.

## Como estudar (senior)

1. Sempre usar DevTools (Network, Performance, Memory e Application).
2. Registrar hipoteses e resultados em `docs/study-journal.md`.
3. Traduzir aprendizados em decisoes arquiteturais para projetos reais.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Qual etapa do pipeline de renderizacao mais impactou sua percepcao de performance?
2. Qual aprendizado de event loop mudou sua forma de escrever codigo de UI?
3. O mini runtime ajudou a entender reconciliacao? Explique o que ficou claro.
4. Qual conceito deste lab voce aplicaria imediatamente no projeto real?
