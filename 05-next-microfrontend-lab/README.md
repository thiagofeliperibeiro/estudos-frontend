# 05 - Next Microfrontend Lab

Lab de microfrontends com **Next.js + React + Module Federation**.

## Arquitetura

- `apps/host`: shell que compoe os remotes.
- `apps/catalog`: microfrontend de catalogo.
- `apps/cart`: microfrontend de carrinho.
- `packages/shared`: contrato compartilhado (tipos + eventos).

## Conceitos praticados

1. Composicao em runtime de remotes no host.
2. Deploy independente por app/porta.
3. Comunicacao desacoplada via eventos de dominio.
4. Execucao standalone de cada microfrontend.

## Portas

- Host: `http://localhost:3050`
- Catalog: `http://localhost:3051`
- Cart: `http://localhost:3052`

## Rodar

```bash
npm install
cp apps/host/.env.example apps/host/.env.local
npm run dev
```

## Estudo recomendado

1. Derrube apenas `catalog` e veja o impacto no host.
2. Altere somente o `catalog` para simular deploy parcial.
3. Evolua comunicacao para eventos versionados.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Qual contrato entre host e remotes e critico para evitar quebra em deploy independente?
2. Como voce mitigaria falha de um remote sem derrubar o host inteiro?
3. Qual risco de acoplamento aparece ao compartilhar estado entre MFEs?
4. Em que contexto microfrontend vale e em que contexto e over-engineering?
