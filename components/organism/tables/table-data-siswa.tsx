'use client';

import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Pagination } from "@heroui/pagination";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { Spinner } from "@heroui/spinner";
import { Chip } from "@heroui/chip";
import React, { useState, useMemo } from 'react';
import { Image } from "@heroui/image";
import { EllipsisVerticalIcon, PlusIcon, RefreshCw, SearchIcon, UserIcon } from "lucide-react";
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/dropdown";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { openModals } from "@/libs/features/ModalSlice";
import { Avatar } from "@heroui/avatar";
import { StudentRowTable, StudentTableProps } from "@/types/student.types";

const TableDataSiswa= ({columns, rows, isLoading = false, onRowAction, functionRefresh} : StudentTableProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [page, setPage] = useState(1);
    const rowsPerPage = 10;
    const dispatch = useAppDispatch();

    const filteredRows = useMemo(() => {
        if (!searchQuery) return rows;

        return rows.filter((row) =>
            row.namaSiswa.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.nisn?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.nis?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.namaKelas.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.emailSiswa.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [rows, searchQuery]);

    // Pagination
    const pages = Math.ceil(filteredRows.length / rowsPerPage);
    const paginatedRows = useMemo(() => {
        const start = (page - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        return filteredRows.slice(start, end);
    }, [filteredRows, page]);

    const renderCell = (row: StudentRowTable, columnKey: keyof StudentRowTable) => {
        const cellValue = row[columnKey];

        switch (columnKey) {
            case "namaSiswa":
                return (
                    <div className="flex items-center gap-3">
                        <Avatar src={`http://localhost:5062/uploads/students/${row.foto}`}
                            showFallback fallback={
                                <UserIcon size={20} />
                            } />
                        <div className="flex flex-col">
                            <p className="font-semibold">{row.namaSiswa}</p>
                            <p className="text-xs text-gray-500">{row.emailSiswa}</p>
                        </div>
                    </div>
                );
            case "nisn":
                return (
                    <span className="text-sm font-medium">
                        {row.nisn || "-"}
                    </span>
                );
            case "nis":
                return (
                    <span className="text-sm font-medium">
                        {row.nis || "-"}
                    </span>
                );
            case "jenisKelamin":
                return (
                    <Chip
                        color={row.jenisKelamin === "Laki-laki" ? "primary" : "secondary"}
                        size="sm"
                        variant="flat"
                    >
                        {row.jenisKelamin}
                    </Chip>
                );
            case "namaKelas":
                return (
                    <Chip
                        color="success"
                        size="sm"
                        variant="flat"
                    >
                        {row.namaKelas}
                    </Chip>
                );
            case "alamat":
                return (
                    <span className="text-sm max-w-xs truncate" title={row.alamat}>
                        {row.alamat}
                    </span>
                );
            case "noHp":
                return (
                    <span className="text-sm">
                        {row.noHp !== "Nomor HP tidak tersedia" ? row.noHp : "-"}
                    </span>
                );
            case "action":
                return (
                    <Dropdown>
                        <DropdownTrigger>
                            <Button className="bg-transparent" size="sm" isIconOnly variant="flat">
                                <EllipsisVerticalIcon size={20} />
                            </Button>
                        </DropdownTrigger>
                        <DropdownMenu aria-label="Actions">
                            <DropdownItem key="edit" onPress={() => onRowAction?.(row)}>
                                Edit
                            </DropdownItem>
                            <DropdownItem
                                onPress={() => dispatch(openModals("delete_confirmation"))}
                                key="delete"
                                className="text-danger"
                                color="danger"
                            >
                                Hapus
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                );
            default:
                return cellValue ? String(cellValue) : "-";
        }
    };

    return (
        <Table
            topContent={
                <div className="flex items-center justify-between gap-4">
                    <Input
                        placeholder="Cari siswa..."
                        value={searchQuery}
                        startContent={<SearchIcon size={20} />}
                        onValueChange={setSearchQuery}
                        className="max-w-md"
                    />
                    <div className="flex gap-2 items-center flex-row-reverse">
                        <Button
                            onPress={functionRefresh}
                            className='text-white bg-indigo-600'
                            isIconOnly
                            size="sm"
                            title='Refresh'
                            startContent={isLoading ? "" : <RefreshCw size={16} />}
                            isLoading={isLoading}
                        />
                        <Button
                            className="bg-[var(--blue)] text-white"
                            onPress={() => dispatch(openModals("add_siswa_modal"))}
                            startContent={<PlusIcon size={20} />}
                        >
                            Tambah Siswa
                        </Button>
                    </div>
                </div>
            }
            selectionMode="single"
            classNames={{
                table: "border-separate border-spacing-y-2",
                tfoot: "hidden",
            }}
            bottomContent={
                pages > 0 && (
                    <div className="overflow-hidden flex w-full justify-between">
                        <p className="text-sm text-gray-500">
                            Menampilkan {paginatedRows.length} dari {filteredRows.length} siswa
                        </p>
                        <Pagination
                            isCompact
                            showControls
                            showShadow
                            page={page}
                            total={pages}
                            onChange={setPage}
                            classNames={{
                                item: "text-gray-500",
                                cursor: "bg-[var(--blue)] text-white",
                            }}
                        />
                    </div>
                )
            }
            aria-label="Data siswa"
        >
            <TableHeader columns={columns}>
                {(column) => (
                    <TableColumn
                        key={column.key}
                        width={column.width}
                    >
                        {column.label}
                    </TableColumn>
                )}
            </TableHeader>

            <TableBody
                items={paginatedRows}
                isLoading={isLoading}
                loadingContent={<Spinner label="Memuat data siswa..." />}
                emptyContent={isLoading ? " " : "Tidak ada data siswa"}
            >
                {(row) => (
                    <TableRow key={row.id} className="cursor-pointer hover:bg-gray-50">
                        {(columnKey) => (
                            <TableCell>
                                {renderCell(row, columnKey as keyof StudentRowTable)}
                            </TableCell>
                        )}
                    </TableRow>
                )}
            </TableBody>
        </Table>
    );
};

export default TableDataSiswa;