using System;
using AutoMapper;
using sia_api_cs.DTO.Response;
using sia_api_cs.Models;

namespace sia_api_cs.Mapper.Student;

public class StudentDetailMapper : Profile
{
    public StudentDetailMapper()
    {
        CreateMap<KelasSiswa, StudentDetailResponse>()
            .ForMember(dest => dest.Id, opt => opt.MapFrom(src => src.Id))
            .ForMember(dest => dest.SiswaId, opt => opt.MapFrom(src => src.SiswaId))
            .ForMember(dest => dest.KelasId, opt => opt.MapFrom(src => src.KelasId))
            .ForMember(
                dest => dest.NamaSiswa,
                opt =>
                    opt.MapFrom(src =>
                        src.Siswa != null && !string.IsNullOrEmpty(src.Siswa.Name)
                            ? src.Siswa.Name
                            : "Nama tidak tersedia"
                    )
            )
            .ForMember(
                dest => dest.EmailSiswa,
                opt => opt.MapFrom(src => src.Siswa != null ? src.Siswa.Email : null)
            )
            .ForMember(
                dest => dest.CreatedAt,
                opt =>
                    opt.MapFrom(src =>
                        src.CreatedAt != null
                            ? src.CreatedAt.Value.ToString("yyyy-MM-dd HH:mm:ss")
                            : null
                    )
            )
            .ForMember(
                dest => dest.UpdatedAt,
                opt =>
                    opt.MapFrom(src =>
                        src.UpdatedAt != null
                            ? src.UpdatedAt.Value.ToString("yyyy-MM-dd HH:mm:ss")
                            : null
                    )
            );
    }
}
