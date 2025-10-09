using System;
using System.Globalization;
using AutoMapper;
using sia_api_cs.DTO.Response;
using sia_api_cs.Models;

namespace sia_api_cs.Mapper;

public class StudentMapper : Profile
{
    public StudentMapper()
    {
        CreateMap<KelasSiswa, StudentResponse>()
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
                opt =>
                    opt.MapFrom(src =>
                        src.Siswa != null && !string.IsNullOrEmpty(src.Siswa.Email)
                            ? src.Siswa.Email
                            : "Email tidak tersedia"
                    )
            )
            .ForMember(
                dest => dest.NamaKelas,
                opt =>
                    opt.MapFrom(src =>
                        src.Kelas != null && !string.IsNullOrEmpty(src.Kelas.NamaKelas)
                            ? src.Kelas.NamaKelas
                            : "Kelas tidak tersedia"
                    )
            )
            // .ForMember(
            //     dest => dest.,
            //     opt =>
            //         opt.MapFrom(src =>
            //             src.Kelas != null && !string.IsNullOrEmpty(src.Kelas.Tingkat)
            //                 ? src.Kelas.Tingkat
            //                 : "Tingkat tidak tersedia"
            //         )
            // )
            .ForMember(
                dest => dest.CreatedAt,
                opt =>
                    opt.MapFrom(src =>
                        src.CreatedAt.HasValue
                            ? src.CreatedAt.Value.ToString("dd MMMM yyyy", new CultureInfo("id-ID"))
                            : "Tanggal tidak tersedia"
                    )
            )
            .ForMember(
                dest => dest.UpdatedAt,
                opt =>
                    opt.MapFrom(src =>
                        src.UpdatedAt.HasValue
                            ? src.UpdatedAt.Value.ToString("dd MMMM yyyy", new CultureInfo("id-ID"))
                            : "Tanggal tidak tersedia"
                    )
            )
            .ForMember(
                dest => dest.JenisKelamin,
                opt =>
                    opt.MapFrom(src =>
                        !string.IsNullOrEmpty(src.JenisKelamin)
                            ? src.JenisKelamin
                            : "Tidak tersedia"
                    )
            )
            .ForMember(
                dest => dest.Alamat,
                opt =>
                    opt.MapFrom(src =>
                        !string.IsNullOrEmpty(src.Alamat)
                            ? src.Alamat
                            : "Alamat tidak tersedia"
                    )
            )
            .ForMember(
                dest => dest.NoHp,
                opt =>
                    opt.MapFrom(src =>
                        !string.IsNullOrEmpty(src.NoHp)
                            ? src.NoHp
                            : "Nomor HP tidak tersedia"
                    )
            )
            .ForMember(
                dest => dest.Email,
                opt =>
                    opt.MapFrom(src =>
                        !string.IsNullOrEmpty(src.Email)
                            ? src.Email
                            : "Email tidak tersedia"
                    )
            );
    }
}
