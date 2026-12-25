# Lucra+ — PRD e requisitos aprovados

**Venda melhor. Lucre mais.**

Escopo alvo, não um inventário de funções implementadas. Consulte o [status](30-status-projeto.md).

## 1. OBJETIVO

Desenvolver um aplicativo mobile para Android e iOS destinado a
pequenos empreendedores, comerciantes, revendedores, fabricantes
e prestadores de serviços.

O aplicativo deverá permitir calcular preços de venda considerando
custos, fretes, despesas, impostos, comissões e margens de lucro,
além de oferecer gestão comercial e financeira simplificada.

Priorizar facilidade de uso, desempenho, segurança, escalabilidade
e baixo custo de infraestrutura.

## 2. STACK TECNOLÓGICA OBRIGATÓRIA

### Mobile
- Flutter + Dart
- Material Design 3
- Riverpod
- GoRouter
- Dio
- Freezed
- Drift + SQLite
- Flutter Secure Storage
- FL Chart
- Firebase Cloud Messaging
- Firebase Crashlytics

### Backend
- Node.js LTS
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL tradicional
- REST API
- Swagger / OpenAPI
- JWT + Refresh Token rotativo
- Argon2id
- Jest + Supertest

### Painel administrativo
- React + Vite
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query
- React Hook Form
- Zod
- Recharts

### Infraestrutura
- Linux VPS
- Docker + Docker Compose
- Caddy
- Cloudflare R2
- GitHub
- GitHub Actions

### Site institucional
- Astro
- TypeScript
- Tailwind CSS

### Restrições
- Não utilizar Supabase.
- Não utilizar RevenueCat.
- Não utilizar Firebase como banco principal.
- Não utilizar microsserviços inicialmente.
- Não utilizar Kubernetes.
- Não adicionar Redis sem necessidade comprovada.
- Não contratar serviços pagos sem autorização.
- Utilizar versões estáveis e compatíveis das tecnologias.

## 3. ARQUITETURA

Utilizar monólito modular no backend e Clean Architecture
com organização feature-first no Flutter.

Implementar arquitetura offline-first.

O aplicativo deverá funcionar sem internet utilizando SQLite,
sincronizando posteriormente com o PostgreSQL através da API.

Implementar:
- Sincronização incremental;
- Controle de conflitos;
- UUID;
- Idempotência;
- Fila persistente de operações;
- Auditoria;
- Controle de versões;
- Tratamento de falhas.

Preparar arquitetura multi-tenant, com isolamento por id_negocio.

Inicialmente, cada usuário possuirá um negócio, preparando
a estrutura para múltiplos negócios e colaboradores futuramente.

## 4. MODELO COMERCIAL

- Teste gratuito de 3 dias (72 horas).
- Não exigir cartão durante o teste.
- Não realizar cobrança automática ao encerrar o teste.
- Mensalidade promocional: R$ 15,90.
- Mensalidade oficial: R$ 19,90.
- Plano anual: R$ 149,90.
- Sem anúncios.
- Sem plano gratuito permanente para operações comerciais.

Após o vencimento, bloquear novas operações, preservando consulta,
exportação dos dados, contratação e exclusão da conta.

Controlar o período experimental pelo servidor.

## 5. PAGAMENTOS E ASSINATURAS

Utilizar Asaas API v3 como gateway financeiro principal.
Já possuo uma conta no Asaas.

Implementar:
- Cadastro de assinantes;
- Assinaturas recorrentes;
- Pix;
- Cartão de crédito;
- Boleto;
- Webhooks;
- Cancelamentos;
- Inadimplência;
- Histórico de cobranças;
- Conciliação financeira;
- Reembolsos;
- Controle de direitos de acesso.

Iniciar exclusivamente pelo ambiente Sandbox.

Criar uma camada independente de provedores de pagamento,
permitindo integração com Google Play Billing e Apple StoreKit
quando exigido pelas políticas das lojas.

Utilizar Asaas no portal web e nos canais autorizados.

Não armazenar credenciais financeiras no aplicativo mobile.

## 6. MÓDULOS DO APLICATIVO

### Autenticação
- Splash screen;
- Onboarding;
- Cadastro;
- Login;
- Google e Apple;
- Confirmação de e-mail;
- Recuperação e redefinição de senha;
- Perfil;
- Exclusão de conta.

### Dashboard
- Faturamento;
- Lucro bruto;
- Resultado operacional;
- Margem média;
- Ticket médio;
- Quantidade de vendas;
- Investimento em estoque;
- Despesas;
- Metas;
- Gráficos;
- Filtros por período.

### Precificação
- Calculadora rápida;
- Calculadora avançada;
- Markup;
- Margem desejada;
- Preço mínimo;
- Desconto máximo;
- Simulador de cenários;
- Rateio de frete;
- Precificação por lote;
- Comparação entre formas de pagamento;
- Histórico de cálculos;
- Arredondamento comercial.

### Gestão comercial
- Produtos com fotos e códigos de barras;
- Categorias;
- Fornecedores;
- Clientes;
- Compras;
- Estoque;
- Movimentações;
- Inventário;
- Vendas;
- Cancelamentos;
- Devoluções.

### Financeiro
- Despesas fixas e variáveis;
- Despesas recorrentes;
- Contas a receber;
- Recebimentos parciais;
- Metas financeiras;
- Ponto de equilíbrio;
- Relatórios gerenciais;
- Exportação PDF, Excel e CSV;
- Compartilhamento pelo WhatsApp.

### Configurações
- Dados do negócio;
- Perfil;
- Taxas de pagamento;
- Tema claro e escuro;
- Notificações;
- Segurança;
- Sincronização;
- Assinatura;
- Suporte;
- Privacidade.

## 7. MOTOR DE CÁLCULOS FINANCEIROS

O motor financeiro deverá ser independente da interface,
funcionar offline e possuir testes automatizados.

Custo unitário =
(custo total dos produtos + frete + despesas de aquisição
- descontos) / quantidade.

Preço por markup =
custo base × (1 + percentual de acréscimo).

Preço por margem =
custo base / (1 - margem desejada - taxas percentuais).

Preço mínimo =
custo base / (1 - taxas percentuais).

Contribuição unitária =
preço de venda - custo base - taxas incidentes.

Margem percentual =
contribuição unitária / preço de venda × 100.

Utilizar representação decimal apropriada ou centavos.
Não utilizar ponto flutuante binário diretamente para dinheiro.

Não confundir markup, margem, contribuição e lucro líquido.

### Caso de teste obrigatório

Produto: Perfume Liberté 100 ml.
Custo unitário: R$ 92,90.
Quantidade: 5.
Frete total: R$ 30,00.

Resultados esperados:
- Investimento total: R$ 494,50.
- Custo unitário real: R$ 98,90.
- Markup de 50%: R$ 148,35.
- Contribuição unitária: R$ 49,45.
- Margem: 33,33%.
- Venda por R$ 149,90: contribuição de R$ 51,00.

## 8. BANCO DE DADOS

Utilizar PostgreSQL com tabelas e campos em português,
seguindo snake_case.

Utilizar UUID, NUMERIC, TIMESTAMPTZ, chaves estrangeiras,
constraints, índices e migrações versionadas.

Principais tabelas:

- usuarios
- perfis
- sessoes
- negocios
- membros_negocio
- configuracoes_negocio
- produtos
- categorias
- fornecedores
- clientes
- compras
- itens_compra
- rateios_compra
- estoques
- movimentacoes_estoque
- vendas
- itens_venda
- pagamentos_venda
- devolucoes
- despesas
- contas_receber
- recebimentos
- calculos_precificacao
- cenarios_precificacao
- metas
- planos
- assinaturas
- periodos_experimentais
- cobrancas
- pagamentos
- eventos_webhook
- direitos_acesso
- notificacoes
- registros_auditoria

Implementar isolamento entre negócios, RBAC e RLS como
camada adicional de proteção.

## 9. IDENTIDADE VISUAL

Preservar a identidade visual já definida.

- Verde principal: #087F5B
- Verde escuro: #103D32
- Verde destaque: #10B981
- Verde suave: #E6F5ED
- Grafite: #111827
- Branco: #FFFFFF
- Background: #F5F7F6
- Texto secundário: #64748B
- Erro: #DC2626
- Alerta: #F59E0B

Tipografia: Inter.

Utilizar interface moderna, premium, minimalista e intuitiva,
com componentes reutilizáveis, animações suaves, indicadores
de carregamento, skeleton loading e acessibilidade.

Navegação mobile:
1. Início.
2. Calculadora.
3. Produtos.
4. Vendas.
5. Mais.

O projeto UI/UX v2.0 já foi elaborado anteriormente.
Utilizar os arquivos disponíveis em design/figma/ como
referência visual e funcional.

Não executar o código do plugin Figma como código Flutter.

## 10. PAINEL ADMINISTRATIVO WEB

Criar painel para administração global do SaaS.

- Dashboard administrativo;
- Gestão de usuários;
- Gestão de assinantes;
- Gestão de planos e preços;
- Cupons e promoções;
- Receita recorrente mensal e anual;
- Inadimplência;
- Conversão do teste gratuito;
- Churn;
- Cobranças;
- Webhooks;
- Monitoramento;
- Auditoria;
- Configurações;
- Suporte;
- Feature flags.

Implementar autenticação forte e MFA administrativo.

## 11. ESTRUTURA DO PROJETO

Organizar em monorepo:

lucra-plus/
├── apps/
│   ├── mobile/
│   ├── api/
│   ├── admin/
│   ├── portal/
│   └── website/
├── packages/
│   └── api-contracts/
├── database/
├── infrastructure/
│   ├── docker/
│   ├── caddy/
│   ├── backups/
│   └── scripts/
├── design/
│   └── figma/
├── docs/
├── scripts/
├── .github/workflows/
├── docker-compose.yml
├── docker-compose.prod.yml
├── .env.example
├── .gitignore
├── AGENTS.md
├── README.md
└── CHANGELOG.md

Utilizar pnpm workspaces para os projetos TypeScript.
Manter gerenciamento de dependências Flutter pelo pubspec.yaml.

## 12. DOCUMENTAÇÃO OBRIGATÓRIA

Criar e manter atualizados:

- PRD;
- Requisitos funcionais;
- Requisitos não funcionais;
- Regras de negócio;
- Arquitetura;
- Modelagem do banco;
- Dicionário de dados;
- Diagramas Mermaid;
- Design System;
- Motor financeiro;
- Documentação da API;
- Integração Asaas;
- Sincronização offline;
- Segurança e LGPD;
- Plano de testes;
- Infraestrutura;
- Deploy;
- Publicação nas lojas;
- Roadmap;
- Status do projeto.

Criar AGENTS.md com as instruções permanentes do projeto.

Criar docs/30-status-projeto.md para manter o histórico
das entregas e permitir continuidade entre sessões.

