using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public enum TipoTransacao
    {
        Despesa = 0,
        Receita = 1
    }

    public class Transacao
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required(ErrorMessage = "A descrição é obrigatória.")]
        public string Descricao { get; set; } = string.Empty;

        [Range(0.01, double.MaxValue, ErrorMessage = "O valor deve ser maior que zero.")]
        public decimal Valor { get; set; }

        [Required]
        public TipoTransacao Tipo { get; set; }

        [Required(ErrorMessage = "O identificador da pessoa é obrigatório.")]
        public Guid PessoaId { get; set; }

        public Pessoa? Pessoa { get; set; }
    }
}
