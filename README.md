# Lucra+ · Venda melhor. Lucre mais.

SaaS de precificação e gestão para pequenos negócios. Esta entrega contém a fundação e o banco inicial, não aplicativos executáveis.

## Desenvolvimento

Node 24 LTS, pnpm 10.34.10 (npm install -g pnpm@10.34.10) e Docker Compose v2. Na raiz:

```sh
pnpm install --frozen-lockfile
pnpm env:init
pnpm check
pnpm db:up
pnpm db:migrate
pnpm db:test
```

O inicializador preserva o ambiente existente. A senha fica apenas no .env local. O Compose usa 127.0.0.1:55432; não rode dois servidores na mesma porta. Para parar sem remover dados: docker compose stop. Alternativa sem Docker: PostgreSQL 17 local com banco lucra e DATABASE_URL de migração com permissão de criar papéis. Nunca use essa conexão na API.

## Guia

- [PRD, requisitos e design](docs/01-prd.md) · [Regras e cálculos](docs/02-regras.md)
- [Arquitetura, API e sincronização](docs/03-arquitetura.md) · [Dicionário e modelo](docs/04-banco.md)
- [Segurança, testes e operação](docs/05-operacao.md) · [Roadmap](docs/20-roadmap.md) · [Status](docs/30-status-projeto.md)
- [Handoff v2](Design/Figma/LucraPlus-UIUX-Figma-v2.0/docs/handoff.md) · [Tokens visuais](Design/Figma/LucraPlus-UIUX-Figma-v2.0/docs/design-system.md)

apps contém mobile (Flutter, pub), api (NestJS), admin, portal e website. TypeScript usa pnpm workspaces; contratos compartilhados ficam em packages/api-contracts. A pasta Design/Figma mantém a grafia original.
