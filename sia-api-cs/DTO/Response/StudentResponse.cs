using System;

namespace sia_api_cs.DTO.Response;

public class StudentDetailResponse
{
    public long Id { get; set; }
    public long SiswaId { get; set; }
    public long KelasId { get; set; }
    public string? NamaSiswa { get; set; }
    public string? JenisKelamin { get; set; }
    public string? Foto { get; set; }
    public string? NamaKelas { get; set; }
    public string? Nis { get; set; }
    public string? Nisn { get; set; }
    public int Angkatan { get; set; }
    public string? NoHp { get; set; }
    public string? EmailSiswa { get; set; }
    public string? TempatTanggalLahir { get; set; }
    public string? Agama { get; set; }
    public string? NamaAyah { get; set; }
    public string? NamaIbu { get; set; }
    public string? Alamat { get; set; }
    public string? CreatedAt { get; set; }
    public string? UpdatedAt { get; set; }
    // public string? TingkatKelas { get; set; }
}

public class StudentResponse
{
    public long Id { get; set; }
    public long SiswaId { get; set; }
    public long KelasId { get; set; }
    public string? Foto { get; set; }
    public string? NamaSiswa { get; set; }
    public string? JenisKelamin { get; set; }
    public string? Nis { get; set; }
    public string? Nisn { get; set; }
    public string? EmailSiswa { get; set; }
    public string? NoHp { get; set; }
    public int Angkatan { get; set; }
    public string? NamaKelas { get; set; }
    public string? CreatedAt { get; set; }
    public string? UpdatedAt { get; set; }
}
