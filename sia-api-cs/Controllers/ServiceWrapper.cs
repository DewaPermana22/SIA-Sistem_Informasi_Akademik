using System;
using AutoMapper;
using sia_api_cs.Models;

namespace sia_api_cs.Controllers;

public class ServiceWrapper
{
    public AppDbContext Db { get; }
    public IMapper Mapper { get; }

    public ServiceWrapper(AppDbContext db, IMapper mapper)
    {
        Db = db;
        Mapper = mapper;
    }
}
