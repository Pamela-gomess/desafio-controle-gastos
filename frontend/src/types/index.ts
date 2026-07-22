export interface Pessoa {
  id: string;
  nome: string;
  idade: number;
}

export enum TipoTransacao {
  Despesa = 0,
  Receita = 1
}

export interface Transacao {
  id?: string;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  pessoaId: string;
}

export interface ResumoPessoa {
  id: string;
  nome: string;
  idade: number;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface ConsultaTotais {
  pessoas: ResumoPessoa[];
  totalGeralReceitas: number;
  totalGeralDespesas: number;
  saldoLiquidoGeral: number;
}
