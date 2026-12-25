# Handoff para desenvolvimento
Stack preservada: Flutter/Dart, Riverpod, GoRouter, SQLite/Drift; NestJS/TypeScript, Prisma, PostgreSQL tradicional, REST; Asaas principal, sem Supabase e sem RevenueCat; Docker Compose, VPS; React/Vite para admin e Astro para site. Identidade PT-BR/BRL.

## Regras de UX e negócio
- Trial de 72 horas controlado no servidor, sem cartão e sem cobrança automática. Preservar dados após vencimento; bloquear operações novas, manter consulta e exportação.
- Mensal de lançamento R$ 15,90, oficial futuro R$ 19,90, anual R$ 149,90. Preços de lojas vêm dos produtos configurados; não fixar preços de produção.
- Asaas no portal web. No mobile, mostrar apenas opções autorizadas pela plataforma/região; validar regras de cobrança alternativa e comissão antes da publicação. Nenhuma cobrança real no protótipo.
- Cálculos em centavos/decimal; custo unitário = custo total de aquisição / quantidade. Markup = custo × (1 + percentual); margem desejada = custo / (1 − margem − taxas); preço mínimo = custo / (1 − taxas). Contribuição não é lucro líquido.
- Exemplo Liberté: R$ 92,90 × 5 + R$ 30,00 = R$ 494,50; unitário R$ 98,90; markup 50% = R$ 148,35; contribuição R$ 49,45; margem 33,33%. Margem de 30% e taxa 5% = R$ 152,16 com arredondamento para cima.
- Estoque e vendas: eventos idempotentes, histórico de custos preservado; não excluir vendas concluídas destrutivamente; devolução compensatória. Sincronização offline, estado de erro e estado sem dados estão exemplificados.
- Fases futuras: fichas técnicas, precificação de serviços, IA generativa, múltiplos negócios, colaboradores.

## Fluxos principais
Onboarding → cadastro → confirmação → negócio → trial → dashboard.
Dashboard → calculadoras → rápida → resultado → salvar cálculo ou cadastrar produto.
Compras → nova compra → rateio de frete → revisão → estoque.
Vendas → nova venda → revisão → detalhe → devolução.
Trial → teste expirado → planos → pagamento autorizado → status ativo/pendente/recusado.
Admin → usuários, assinaturas, cobranças, planos, eventos e configurações.
Landing → portal → checkout web Asaas → confirmação ilustrativa.

## Pendências antes da homologação
Importação no Figma Desktop real, revisão integral tela a tela, responsividade em tamanhos adicionais, testes com leitores de tela, estados específicos de validação dos formulários, design especializado de cada segmento e revisão de regras das lojas. Conteúdo e elementos de interface prototipados não constituem implementação de API, backend ou banco.
