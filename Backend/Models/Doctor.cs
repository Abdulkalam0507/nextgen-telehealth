using System;

namespace TelehealthAPI.Models
{
    public class Doctor
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public Guid UserId { get; set; }
        public User? User { get; set; }
        public string Specialty { get; set; } = string.Empty;
        public decimal ConsultationFee { get; set; }
        public string Bio { get; set; } = string.Empty;
    }
}
