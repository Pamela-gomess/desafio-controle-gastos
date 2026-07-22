# Controle de Gastos Residenciais

Sistema web para gerenciamento e controle de gastos residenciais desenvolvido como desafio prático para processo seletivo.

## Tecnologias Utilizadas
- Back-end: .NET 8 (C#), Entity Framework Core, SQLite (Banco embarcado com persistencia automatica), Swagger.
- Front-end: React, TypeScript, Axios.

## Regras de Negocio Implementadas
- Cadastros de pessoas e transacoes com IDs gerados automaticamente (GUID).
- Exclusao em cascata: ao excluir uma pessoa, todas as suas transacoes vinculadas sao automaticamente apagadas.
- Validacao de idade: menores de 18 anos so podem registrar transacoes do tipo Despesa.
- Consulta e calculo de totais individuais e totais/saldo liquido geral.

## Como Executar o Projeto

### Back-end
cd backend
dotnet restore
dotnet run

### Front-end
cd frontend
npm install
npm run dev
