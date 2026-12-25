/** UUIDs gerados no dispositivo; custo em decimal textual, nunca float. */
export interface OperacaoProduto {
  id_operacao: string;
  id_negocio: string;
  id_produto: string;
  versao_base: number;
  alteracao: { tipo: 'salvar'; nome: string; custo: string } | { tipo: 'excluir' };
}

export type ResultadoSync =
  | { estado: 'aplicado'; versao: number }
  | { estado: 'conflito'; versao_atual: number }
  | { estado: 'recusado'; codigo: 'SEM_ACESSO' | 'CHAVE_REUTILIZADA' };
