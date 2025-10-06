using System;
using System.Globalization;
using AutoMapper;
using sia_api_cs.DTO.Response;
using sia_api_cs.Models;

namespace sia_api_cs.Mapper;

public class TeacherClassRoomMapper : Profile
{
    public TeacherClassRoomMapper()
    {
        CreateMap<KelasGuru, ClassRoomResponse>()
            .ForMember(dest => dest.WaliKelas, opt => opt.MapFrom(src => src.Kelas.WaliKelas.Name))
            .ForMember(dest => dest.NamaKelas, opt => opt.MapFrom(src => src.Kelas.NamaKelas))
            .ForMember(
                dest => dest.TanggalDibuat,
                opt =>
                    opt.MapFrom(src =>
                        src.CreatedAt.HasValue
                            ? src.CreatedAt.Value.ToString("dd MMMM yyyy", new CultureInfo("id-ID"))
                            : "Tanggal tidak tersedia"
                    )
            )
            .ForMember(
                dest => dest.TanggalDirubah,
                opt =>
                    opt.MapFrom(src =>
                        src.UpdatedAt.HasValue
                            ? src.UpdatedAt.Value.ToString("dd MMMM yyyy", new CultureInfo("id-ID"))
                            : "Tanggal tidak tersedia"
                    )
            );
    }
}
