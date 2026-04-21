using System;

namespace TelehealthAPI.Models
{
    public class PharmacyOrder
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public Guid PatientId { get; set; }
        public Patient? Patient { get; set; }
        public Guid PrescriptionId { get; set; }
        public Prescription? Prescription { get; set; }
        public string Status { get; set; } = "Pending"; // Pending, Processing, Shipped, Delivered
        public decimal TotalAmount { get; set; }
    }
}
