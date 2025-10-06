using System;

namespace sia_api_cs.DTO.Request;

public class NewsRequest
{
    public required string judul { get; set; }
    public required string isi { get; set; }
    public long kategori_id { get; set; }
}

public class NewsEditRequest
{
    public string? judul { get; set; }
    public string? isi { get; set; }
    public long? kategori_id { get; set; }
}
