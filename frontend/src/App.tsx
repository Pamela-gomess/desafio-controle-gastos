import React, { useState, useEffect } from "react";
import axios from "axios";
import { Pessoa, TipoTransacao, ConsultaTotais } from "./types";

const API_URL = "http://localhost:5000/api";

export function App() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [totais, setTotais] = useState<ConsultaTotais | null>(null);

  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState<number | "">("");

  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState<number | "">("");
  const [tipo, setTipo] = useState<TipoTransacao>(TipoTransacao.Despesa);
  const [pessoaId, setPessoaId] = useState("");

  const carregarDados = async () => {
    try {
      const resPessoas = await axios.get<Pessoa[]>(`${API_URL}/pessoas`);
      const resTotais = await axios.get<ConsultaTotais>(`${API_URL}/transacoes/totais`);
      setPessoas(resPessoas.data);
      setTotais(resTotais.data);
    } catch (err) {
      console.error("Erro ao carregar dados:", err);
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const handleCriarPessoa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || idade === "") return;
    await axios.post(`${API_URL}/pessoas`, { nome, idade: Number(idade) });
    setNome("");
    setIdade("");
    carregarDados();
  };

  const handleDeletarPessoa = async (id: string) => {
    if (confirm("Atenção: Apagar esta pessoa excluirá todas as transações vinculadas. Deseja continuar?")) {
      await axios.delete(`${API_URL}/pessoas/${id}`);
      carregarDados();
    }
  };

  const handleCriarTransacao = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!descricao || !valor || !pessoaId) return;

    try {
      await axios.post(`${API_URL}/transacoes`, {
        descricao,
        valor: Number(valor),
        tipo: Number(tipo),
        pessoaId
      });
      setDescricao("");
      setValor("");
      carregarDados();
    } catch (err: any) {
      alert(err.response?.data || "Erro ao cadastrar transação.");
    }
  };

  const pessoaSelecionada = pessoas.find(p => p.id === pessoaId);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: "900px", margin: "0 auto" }}>
      <h1>Controle de Gastos Residenciais</h1>

      <div style={{ display: "flex", gap: "2rem", marginBottom: "2rem" }}>
        <form onSubmit={handleCriarPessoa} style={{ flex: 1, border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
          <h3>Cadastrar Pessoa</h3>
          <input type="text" placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} required /><br/><br/>
          <input type="number" placeholder="Idade" value={idade} onChange={e => setIdade(e.target.value ? Number(e.target.value) : "")} required /><br/><br/>
          <button type="submit">Cadastrar Pessoa</button>
        </form>

        <form onSubmit={handleCriarTransacao} style={{ flex: 1, border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
          <h3>Cadastrar Transação</h3>
          <select value={pessoaId} onChange={e => setPessoaId(e.target.value)} required>
            <option value="">Selecione uma pessoa...</option>
            {pessoas.map(p => (
              <option key={p.id} value={p.id}>{p.nome} ({p.idade} anos)</option>
            ))}
          </select><br/><br/>
          
          <input type="text" placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} required /><br/><br/>
          <input type="number" step="0.01" placeholder="Valor (R$)" value={valor} onChange={e => setValor(e.target.value ? Number(e.target.value) : "")} required /><br/><br/>
          
          <select value={tipo} onChange={e => setTipo(Number(e.target.value))}>
            <option value={TipoTransacao.Despesa}>Despesa</option>
            <option value={TipoTransacao.Receita} disabled={pessoaSelecionada ? pessoaSelecionada.idade < 18 : false}>
              Receita {pessoaSelecionada && pessoaSelecionada.idade < 18 ? "(Proibido p/ menores)" : ""}
            </option>
          </select><br/><br/>

          <button type="submit">Cadastrar Transação</button>
        </form>
      </div>

      <h2>Totais por Pessoa</h2>
      <table border={1} cellPadding={8} style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Idade</th>
            <th>Total Receitas</th>
            <th>Total Despesas</th>
            <th>Saldo</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {totais?.pessoas.map(p => (
            <tr key={p.id}>
              <td>{p.nome}</td>
              <td>{p.idade}</td>
              <td style={{ color: "green" }}>R$ {p.totalReceitas.toFixed(2)}</td>
              <td style={{ color: "red" }}>R$ {p.totalDespesas.toFixed(2)}</td>
              <td style={{ fontWeight: "bold" }}>R$ {p.saldo.toFixed(2)}</td>
              <td>
                <button onClick={() => handleDeletarPessoa(p.id)} style={{ color: "red" }}>Deletar</button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr style={{ background: "#f0f0f0", fontWeight: "bold" }}>
            <td colSpan={2}>TOTAL GERAL</td>
            <td style={{ color: "green" }}>R$ {totais?.totalGeralReceitas.toFixed(2)}</td>
            <td style={{ color: "red" }}>R$ {totais?.totalGeralDespesas.toFixed(2)}</td>
            <td colSpan={2}>Saldo Líquido: R$ {totais?.saldoLiquidoGeral.toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default App;
