using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace sia_api_cs.Migrations
{
    /// <inheritdoc />
    public partial class AddWaliKelasToKelas : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<long>(
                name: "walikelas_id",
                table: "kelas",
                type: "bigint",
                nullable: true
            );

            migrationBuilder.CreateIndex(
                name: "IX_kelas_walikelas_id",
                table: "kelas",
                column: "walikelas_id"
            );

            migrationBuilder.AddForeignKey(
                name: "FK_kelas_users_walikelas_id",
                table: "kelas",
                column: "walikelas_id",
                principalTable: "users",
                principalColumn: "id"
            );
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(name: "FK_kelas_users_walikelas_id", table: "kelas");

            migrationBuilder.DropIndex(name: "IX_kelas_walikelas_id", table: "kelas");

            migrationBuilder.DropColumn(name: "walikelas_id", table: "kelas");
        }
    }
}
