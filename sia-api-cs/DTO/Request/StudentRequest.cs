using System;

namespace sia_api_cs.DTO.Request;

public class StudentRequest
{
    public class UpdateStudentRequest
    {
        public string? Username { get; set; }
        public string? Email { get; set; }
        public string? Nis { get; set; }
        public string? Nisn { get; set; }
        public string? JenisKelamin { get; set; }
        public string? NoHp { get; set; }
        public string? TempatTanggalLahir { get; set; }
        public string? Agama { get; set; }
        public string? NamaAyah { get; set; }
        public string? NamaIbu { get; set; }
        public string? Alamat { get; set; }
        public int? Angkatan { get; set; }
        public IFormFile? Foto { get; set; }
        public long? KelasId { get; set; }
    }
}
