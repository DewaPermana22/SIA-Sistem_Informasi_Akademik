using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace sia_api_cs.Migrations
{
    /// <inheritdoc />
    public partial class AddStudentDetailsToKelasSiswa : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "agama",
                table: "kelas_siswa",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true
            );

            migrationBuilder.AddColumn<string>(
                name: "alamat",
                table: "kelas_siswa",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true
            );

            migrationBuilder.AddColumn<int>(
                name: "angkatan",
                table: "kelas_siswa",
                type: "integer",
                nullable: false,
                defaultValue: 0
            );

            migrationBuilder.AddColumn<string>(
                name: "email",
                table: "kelas_siswa",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true
            );

            migrationBuilder.AddColumn<string>(
                name: "foto",
                table: "kelas_siswa",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true
            );

            migrationBuilder.AddColumn<string>(
                name: "jenis_kelamin",
                table: "kelas_siswa",
                type: "character varying(50)",
                maxLength: 50,
                nullable: true
            );

            migrationBuilder.AddColumn<string>(
                name: "nama_ayah",
                table: "kelas_siswa",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true
            );

            migrationBuilder.AddColumn<string>(
                name: "nama_ibu",
                table: "kelas_siswa",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true
            );

            migrationBuilder.AddColumn<string>(
                name: "nis",
                table: "kelas_siswa",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true
            );

            migrationBuilder.AddColumn<string>(
                name: "nisn",
                table: "kelas_siswa",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true
            );

            migrationBuilder.AddColumn<string>(
                name: "no_hp",
                table: "kelas_siswa",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true
            );

            migrationBuilder.AddColumn<string>(
                name: "tempat_tanggal_lahir",
                table: "kelas_siswa",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true
            );
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(name: "agama", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "alamat", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "angkatan", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "email", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "foto", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "jenis_kelamin", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "nama_ayah", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "nama_ibu", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "nis", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "nisn", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "no_hp", table: "kelas_siswa");

            migrationBuilder.DropColumn(name: "tempat_tanggal_lahir", table: "kelas_siswa");
        }
    }
}
