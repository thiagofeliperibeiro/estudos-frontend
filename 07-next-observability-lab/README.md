# 07 - Next Observability Lab

Lab para estudo de observabilidade em apps Next.

## Topicos

- Logs estruturados (JSON).
- Correlation ID (`x-request-id`) no middleware.
- Captura de erro com `app/error.tsx`.
- Ponto de entrada para instrumentacao (`instrumentation.ts`).

## Rodar

```bash
npm install
npm run dev
```

App em `http://localhost:3070`.

## Evolucoes recomendadas

1. Integrar Sentry para erros client e server.
2. Adicionar OpenTelemetry e exportar traces.
3. Criar dashboard com latencia por rota e taxa de erro.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Quais sinais minimos voce monitoraria para detectar degradacao cedo?
2. Como correlation id ajuda a investigar erro ponta a ponta?
3. Qual diferenca entre log, trace e metric no seu entendimento atual?
4. Qual alerta teria maior valor de negocio neste lab?
