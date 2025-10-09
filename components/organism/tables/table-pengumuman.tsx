'use client';
import React from "react";
import {
    Table,
    TableHeader,
    TableColumn,
    TableBody,
    TableRow,
    TableCell
} from "@heroui/react";

const TablePengumuman = () => {
    const columns = [
        { key: "judul", label: "Judul Pengumuman" },
        { key: "isi", label: "Isi Pengumuman" },
        { key: "tanggal", label: "Tanggal" },
    ];

    const rows = [
        {
            key: "1",
            judul: "Libur Nasional",
            isi: "Besok seluruh kegiatan sekolah ditiadakan.",
            tanggal: "08 Oktober 2025",
        },
        {
            key: "2",
            judul: "Rapat Guru",
            isi: "Rapat akan dilaksanakan pukul 09.00 di aula.",
            tanggal: "09 Oktober 2025",
        },
    ];

    return (
        <Table
            aria-label="Tabel Pengumuman"
            selectionMode="none"
        >
            <TableHeader columns={columns}>
                {(column) => <TableColumn key={column.key}>{column.label}</TableColumn>}
            </TableHeader>
            <TableBody items={rows}>
                {(item) => (
                    <TableRow key={item.key}>
                        {(columnKey) => <TableCell>{item[columnKey]}</TableCell>}
                    </TableRow>
                )}
            </TableBody>
        </Table>
    );
};

export default TablePengumuman;
