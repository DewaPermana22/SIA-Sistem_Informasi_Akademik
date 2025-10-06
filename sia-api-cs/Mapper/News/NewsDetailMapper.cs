using System;
using System.Globalization;
using AutoMapper;
using sia_api_cs.DTO.Response;
using sia_api_cs.Models;

namespace sia_api_cs.Mapper;

public class NewsDetailMapper : Profile
{
    public NewsDetailMapper()
    {
        CreateMap<Beritum, NewsDetailResponse>()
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
