# Continuidade do Lucra+

Leia docs/30-status-projeto.md e o PRD antes de mudar o projeto. Siga o roadmap sem reiniciar decisões aprovadas. Registre mudanças, testes, falhas e próxima etapa no status e CHANGELOG. Use Conventional Commits. Preserve os originais de Design/Figma; JavaScript do plugin não é código do app.

- Flutter feature-first, Clean Architecture, Drift offline-first; gravação e fila na mesma transação. Não usar double para dinheiro. Cobrir o caso Liberté.
- NestJS modular, Prisma e PostgreSQL. Nomear campos e tabelas em português snake_case. Versionar migrações sem reescrever as aplicadas. Validar acesso no servidor e testar RLS com papel restrito. Nunca conectar API como migrador.
- Node 24 e pnpm na raiz; pub no mobile. Após mudanças execute pnpm check, e para banco pnpm db:migrate e pnpm db:test em desenvolvimento. Nos módulos futuros rode Jest/Supertest e flutter analyze/test conforme aplicável. Corrigir falhas antes de avançar; não inventar resultados.
- Asaas v3 exclusivamente Sandbox. Não versionar segredos, contratar serviços, cobrar ou publicar sem autorização. Sem Supabase, RevenueCat, Kubernetes, microsserviços ou Redis sem necessidade comprovada. Firebase apenas para mensagens e diagnósticos.
- Não entregar simulações, ações inertes ou apagar arquivos sem avaliar impacto.
