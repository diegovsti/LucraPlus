# Segurança, qualidade e operação

## Segurança e LGPD
Argon2id para senhas, refresh armazenado como hash no servidor e Secure Storage no dispositivo. MFA obrigatório no admin. Limitar tentativas por conta e origem. Não registrar tokens, dados de cartão ou payloads pessoais em logs/Crashlytics. Auditar autor, negócio, ação e instante. Inventariar finalidade, base legal e retenção por dado antes do lançamento; atender exportação e exclusão com identidade verificada, respeitando obrigações fiscais. Proteger backups e limpar cache local na exclusão.

## Plano de testes
Hoje: compilar contratos, validar Prisma e gerar cliente, analisar YAML, migrar banco descartável, verificar isolamento com SET LOCAL ROLE, constraints e duplicatas. A suíte SQL usa rollback. CI compara schema e banco.
Próximas portas de qualidade: Jest/Supertest para autenticação, revogação, vazamento entre contas e vencimento exato; Dart para Liberté, taxas extremas e rateio residual; integração offline com reinício, reenvio e concorrência; Sandbox com webhook duplicado, invertido e inválido. Validar contraste, leitor de tela, texto ampliado, estados vazios e carregamento nos dois temas.

## Infraestrutura e deploy futuro
VPS Linux, Compose, Caddy com TLS somente nas rotas públicas. O manifesto de produção é independente, apenas banco, sem porta publicada. Não combiná-lo com o local. Separar credenciais de migração e aplicação. Antes de publicar: validar configuração, backup lógico pg_dump -Fc, criptografia e cópia privada no R2, ensaio de pg_restore em banco isolado e conferência de contagens. Aplicar migrações compatíveis antes de trocar imagens; testar saúde e leitura. Em falha voltar à imagem compatível anterior e planejar migração corretiva. Não restaurar sobre dados ativos sem reconciliação.

## Lojas
Revisar política de cobrança por canal e país, privacidade e exclusão dentro do aplicativo. Testar Android assinado em faixa interna e iOS via TestFlight com macOS/Xcode, validar notificações e diagnósticos, preparar capturas e declarações de dados. Publicação depende de autorização.
