# Modelo e dicionário inicial

```mermaid
erDiagram
  usuarios ||--o| periodos_experimentais : possui
  usuarios ||--o{ membros_negocio : participa
  negocios ||--o{ membros_negocio : inclui
  negocios ||--o{ produtos : possui
  negocios ||--o{ operacoes_sync : deduplica
```

| Tabela | Campos e significado |
|---|---|
| usuarios | id UUID; email único normalizado; senha_hash opcional para login federado; criado_em |
| negocios | id UUID, nome obrigatório, criado_em |
| membros_negocio | chave composta id_negocio + id_usuario; papel proprietário único por negócio, colaborador ou leitor |
| periodos_experimentais | id_usuario único, inicio e fim TIMESTAMPTZ separados por 72 horas |
| produtos | id do dispositivo por id_negocio, nome, custo NUMERIC(18,6) não negativo, versao positiva, atualizado_em e excluido_em para exclusão lógica |
| operacoes_sync | id_operacao por id_negocio, resumo_requisicao para detectar reuso, resultado JSONB, criado_em |

[Schema](../database/schema.prisma) e [migrações](../database/migrations) são complementares: políticas, checks e índice parcial residem no SQL. As demais tabelas do PRD entram com os módulos correspondentes.

A API deverá usar login sem privilégios de proprietário, sem BYPASSRLS e membro de lucra_app. Definir app.usuario e app.negocio com set_config parametrizado e escopo local à transação, a partir da autenticação e do vínculo. Nunca confiar em UUID enviado como prova de acesso. O papel não lê usuarios nem cria vínculos: autenticação e cadastro exigem acesso separado e mínimo na fase 03. RLS não substitui o controle de assinatura.
