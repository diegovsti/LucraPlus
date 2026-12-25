# Arquitetura alvo e contratos propostos

```mermaid
flowchart LR
  Flutter --> Drift[(SQLite + fila)]
  Drift <-->|Dio REST| API[NestJS modular]
  Admin --> API
  Portal --> API
  API --> PG[(PostgreSQL)]
  API --> R2
  API <--> Asaas[Asaas Sandbox]
```

Flutter separa apresentação Riverpod/GoRouter, casos de uso, domínio puro e adaptadores por feature. A UI lê o SQLite, inclusive após reinício. Isolar cada conta e negócio no cache. A API concentra identidade, catálogo, estoque, vendas, financeiro, sincronização e cobrança no mesmo processo. Não expor PostgreSQL aos clientes.

## API REST v1 (ainda sem rotas publicadas)

- POST /v1/auth/login e /refresh sob /v1/auth: emitir JWT curto, rotacionar refresh e revogar a família em reuso. Publicar DTOs e erros no Swagger. 401 para credencial inválida; 403 para ausência de direito.
- POST /v1/sync/operacoes: [contrato inicial](../packages/api-contracts/src/index.ts). Validar UUID, decimal textual, associação e permissão. Na mesma transação, conferir chave e resumo do conteúdo, comparar versão, gravar mudança, auditoria e resultado. Mesma chave e conteúdo retorna o resultado anterior; conteúdo diferente ou versão divergente retorna 409. Versão base zero indica criação.
- GET /v1/sync/alteracoes?cursor=…: paginar por sequência de alterações por negócio, serializada na transação de escrita. Implementar diário antes de ativar o endpoint; timestamps isolados podem perder commits concorrentes. Incluir exclusões lógicas. Avançar cursor somente após aplicar a página no SQLite.

## Falhas e conflitos

Gravar alteração e operação UUID juntas no Drift. Repetir falhas de rede e 5xx com espera exponencial e jitter; respeitar Retry-After em 429. Conservar chave nas tentativas. Em 409 preservar as duas versões para decisão, nunca sobrescrever vendas ou saldo automaticamente. Revalidar o direito no servidor; offline usar validade assinada limitada, sem renovar pelo relógio do aparelho.

## Asaas v3

Adaptador de cobrança no servidor para cliente, assinatura, consulta, cancelamento e estorno. Usar somente https://api-sandbox.asaas.com/v3. Portal autorizado inicia Pix, boleto ou cartão via checkout do provedor. Nunca persistir PAN/CVV. Em POST /v1/webhooks/asaas validar token, deduplicar por provedor e ID, persistir antes de confirmar, conciliar valor, moeda e vínculo antes de liberar acesso. Reconsultar eventos fora de ordem. Tratar atrasos, reembolsos e revogações. Redirecionamento do navegador não comprova pagamento. Prever StoreKit e Play Billing como adaptadores independentes.
