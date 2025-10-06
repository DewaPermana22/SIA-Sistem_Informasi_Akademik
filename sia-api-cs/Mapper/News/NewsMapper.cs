using System;
using System.Globalization;
using AutoMapper;
using sia_api_cs.DTO.Response;
using sia_api_cs.Models;

namespace sia_api_cs.Mapper;

public class NewsMapper : Profile
{
    public NewsMapper()
    {
        CreateMap<Beritum, NewsResponse>()
            .ForMember(
                dest => dest.Author,
                opt =>
                    opt.MapFrom(src =>
                        src.User != null && src.User.Name != null ? src.User.Name : "Anonymous"
                    )
            )
            .ForMember(
                dest => dest.Kategori,
                opt =>
                    opt.MapFrom(src =>
                        src.Kategori != null && src.Kategori.Kategori != null
                            ? src.Kategori.Kategori
                            : "Uncategorize"
                    )
            )
            .ForMember(
                dest => dest.IsiSingkat,
                opt =>
                    opt.MapFrom(src =>
                        !string.IsNullOrEmpty(src.Isi) && src.Isi.Length > 70
                            ? src.Isi.Substring(0, 70) + "..."
                            : src.Isi
                    )
            )
            .ForMember(
                dest => dest.TanggalUpload,
                opt =>
                    opt.MapFrom(src =>
                        src.CreatedAt.HasValue
                            ? src.CreatedAt.Value.ToString("dd MMMM yyyy", new CultureInfo("id-ID"))
                            : "Tanggal tidak tersedia"
                    )
            )
            .ForMember(
                dest => dest.TerakhirDirubah,
                opt =>
                    opt.MapFrom(src =>
                        src.UpdatedAt.HasValue
                            ? src.UpdatedAt.Value.ToString("dd MMMM yyyy", new CultureInfo("id-ID"))
                            : "Tanggal tidak tersedia"
                    )
            );
    }
}
