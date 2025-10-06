using System;

namespace sia_api_cs.DTO.Response;

public class NewsResponse
{
    public int Id { get; set; }
    public string? Judul { get; set; }
    public string? Kategori { get; set; }
    public string? Slug { get; set; }
    public string? Author { get; set; }
    public string? Gambar { get; set; }
    public string? IsiSingkat { get; set; }
    public string? TanggalUpload { get; set; }
    public string? TerakhirDirubah { get; set; }
    public int Views { get; set; }
}

public class NewsDetailResponse
{
    public int Id { get; set; }
    public string? Judul { get; set; }
    public string? Kategori { get; set; }
    public string? Slug { get; set; }
    public string? Author { get; set; }
    public string? Gambar { get; set; }
    public string? Isi { get; set; }
    public string? TanggalUpload { get; set; }
    public string? TerakhirDirubah { get; set; }
    public int Views { get; set; }
}
