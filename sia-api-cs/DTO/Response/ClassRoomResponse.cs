using System;

namespace sia_api_cs.DTO.Response;

public class ClassRoomResponse
{
    public long Id { get; set; }
    public long KelasId { get; set; }
    public string? NamaKelas { get; set; }
    public string? WaliKelas { get; set; }
    public string? TanggalDibuat { get; set; }
    public string? TanggalDirubah { get; set; }
}
