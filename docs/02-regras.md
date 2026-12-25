# Regras de negócio e motor financeiro

1. No cadastro, criar usuário, negócio, vínculo proprietário e período experimental em transação única. Uma linha de teste por usuário. Acesso no intervalo [início, fim), medido pelo servidor. Não pedir cartão nem iniciar cobrança ao final.
2. Mensal promocional R$ 15,90, normal R$ 19,90, anual R$ 149,90. Sem anúncios ou gratuidade comercial permanente. Após expiração sem direito pago, negar novas operações comerciais e manter leitura, exportação, assinatura e exclusão. Não descartar pendências offline; separar recusas para revisão.
3. Compra confirmada aumenta estoque; venda confirmada baixa estoque. Cancelar com movimento compensatório, nunca apagar o histórico. Recebimentos parciais reduzem o saldo sem duplicar faturamento.

## Especificação de cálculo (Dart puro, fase 05)

Use centavos inteiros para totais e decimal exato ou frações para rateios. Para quantidade q positiva, custo C = (total + frete + aquisição − descontos) / q. Distribuir centavos residuais sem alterar o total. Recusar custo negativo. Percentuais são frações: 50% = 0,50.

| Indicador | Expressão |
|---|---|
| Preço com acréscimo a | C × (1 + a) |
| Preço com margem m e taxas t | C / (1 − m − t) |
| Mínimo | C / (1 − t) |
| Contribuição K | preço − C − preço × t |
| Margem sobre venda | 100 × K / preço |

Recusar divisores não positivos. Arredondar o mínimo para cima ao centavo e recalcular a margem após ajuste comercial. Contribuição não desconta todas as despesas fixas: não é lucro líquido.

**Aceite Liberté 100 ml:** 5 × R$ 92,90 + R$ 30,00 = R$ 494,50; C = R$ 98,90. Sem taxas, acréscimo de 50% resulta em R$ 148,35, K = R$ 49,45 e margem de 33,33%. A R$ 149,90, K = R$ 51,00.
