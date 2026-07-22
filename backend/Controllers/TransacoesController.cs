using backend.Data;
using backend.DTOs;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TransacoesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TransacoesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Transacao>>> GetTransacoes()
        {
            return await _context.Transacoes.Include(t => t.Pessoa).ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<Transacao>> CreateTransacao(Transacao transacao)
        {
            var pessoa = await _context.Pessoas.FindAsync(transacao.PessoaId);
            if (pessoa == null) return BadRequest("A pessoa informada não existe no cadastro.");

            if (pessoa.Idade < 18 && transacao.Tipo == TipoTransacao.Receita)
            {
                return BadRequest("Pessoas menores de 18 anos só podem registrar Despesas.");
            }

            transacao.Id = Guid.NewGuid();
            _context.Transacoes.Add(transacao);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetTransacoes), new { id = transacao.Id }, transacao);
        }

        [HttpGet("totais")]
        public async Task<ActionResult<ConsultaTotaisDto>> GetTotais()
        {
            var pessoas = await _context.Pessoas.Include(p => p.Transacoes).ToListAsync();

            var resumoPessoas = pessoas.Select(p => new ResumoPessoaDto
            {
                Id = p.Id,
                Nome = p.Nome,
                Idade = p.Idade,
                TotalReceitas = p.Transacoes.Where(t => t.Tipo == TipoTransacao.Receita).Sum(t => t.Valor),
                TotalDespesas = p.Transacoes.Where(t => t.Tipo == TipoTransacao.Despesa).Sum(t => t.Valor)
            }).ToList();

            var resultado = new ConsultaTotaisDto
            {
                Pessoas = resumoPessoas,
                TotalGeralReceitas = resumoPessoas.Sum(r => r.TotalReceitas),
                TotalGeralDespesas = resumoPessoas.Sum(r => r.TotalDespesas)
            };

            return Ok(resultado);
        }
    }
}
