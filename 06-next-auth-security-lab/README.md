# 06 - Next Auth Security Lab

Lab para estudar autenticacao e seguranca em frontend/back-for-frontend.

## Topicos

- Middleware para proteger rotas.
- RBAC simples (`user` e `admin`).
- Cookies `httpOnly` e `sameSite`.
- Security headers com CSP.

## Rodar

```bash
npm install
npm run dev
```

App em `http://localhost:3060`.

## Exercicios

1. Trocar auth simulada por Auth.js.
2. Adicionar refresh token.
3. Adicionar audit log de login/logout.

## Perguntas de aprofundamento

Responda em poucas linhas e usando exemplos deste proprio lab.

1. Qual diferenca entre autenticacao e autorizacao no fluxo implementado?
2. Qual risco de seguranca existe se remover `httpOnly` dos cookies?
3. Em qual camada voce valida permissao: middleware, pagina, API ou todas?
4. Qual melhoria de seguranca voce adicionaria primeiro em producao?
