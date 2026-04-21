using System;

namespace TelehealthAPI.Models
{
    public class ConsultationNote
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public Guid AppointmentId { get; set; }
        public Appointment? Appointment { get; set; }
        public string Transcription { get; set; } = string.Empty;
        public string AI_Summary { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
