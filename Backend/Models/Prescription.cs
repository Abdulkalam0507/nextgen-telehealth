using System;

namespace TelehealthAPI.Models
{
    public class Prescription
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public Guid AppointmentId { get; set; }
        public Appointment? Appointment { get; set; }
        public string Medicines { get; set; } = string.Empty; // Store as JSON string or text
        public string Instructions { get; set; } = string.Empty;
        public DateTime DateIssued { get; set; } = DateTime.UtcNow;
    }
}
