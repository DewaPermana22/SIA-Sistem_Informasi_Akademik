using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace sia_api_cs.Models;

[Table("kelas_siswa")]
public partial class KelasSiswa
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("siswa_id")]
    public long SiswaId { get; set; }

    [Column("kelas_id")]
    public long KelasId { get; set; }

    [Column("angkatan")]
    public int Angkatan { get; set; }

    [Column("foto")]
    [StringLength(255)]
    public string? Foto { get; set; }

    [Column("nisn")]
    [StringLength(255)]
    public string? Nisn { get; set; }

    [Column("nis")]
    [StringLength(255)]
    public string? Nis { get; set; }

    [Column("jenis_kelamin")]
    [StringLength(50)]
    public string? JenisKelamin { get; set; }

    [Column("alamat")]
    [StringLength(255)]
    public string? Alamat { get; set; }

    [Column("no_hp")]
    [StringLength(255)]
    public string? NoHp { get; set; }

    [Column("email")]
    [StringLength(255)]
    public string? Email { get; set; }

    [Column("tempat_tanggal_lahir")]
    [StringLength(255)]
    public string? TempatTanggalLahir { get; set; }

    [Column("agama")]
    [StringLength(255)]
    public string? Agama { get; set; }

    [Column("nama_ayah")]
    [StringLength(255)]
    public string? NamaAyah { get; set; }
    
    [Column("nama_ibu")]
    [StringLength(255)]
    public string? NamaIbu { get; set; }

    [Column("created_at", TypeName = "timestamp(0) without time zone")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at", TypeName = "timestamp(0) without time zone")]
    public DateTime? UpdatedAt { get; set; }

    [ForeignKey("KelasId")]
    [InverseProperty("KelasSiswas")]
    public virtual Kela Kelas { get; set; } = null!;

    [ForeignKey("SiswaId")]
    [InverseProperty("KelasSiswas")]
    public virtual User Siswa { get; set; } = null!;
}
