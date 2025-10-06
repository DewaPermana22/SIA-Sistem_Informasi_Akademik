'use client';

import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Pagination } from "@heroui/pagination";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { Spinner } from "@heroui/spinner";
import { Chip } from "@heroui/chip";
import DOMPurify from "dompurify";
import React, { useState, useMemo } from 'react';
import { Image } from "@heroui/image";
import { EllipsisVerticalIcon, PlusIcon, SearchIcon } from "lucide-react";
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/dropdown";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { openModals } from "@/libs/features/ModalSlice";

export type Row = {
    id: number;
    judul: string;
    kategori: string;
    slug: string;
    gambar: string;
    isiSingkat: string;
    tanggalUpload: string;
    terakhirDirubah: string;
    views: number;
    action: string;
};

export type Column = {
    key: keyof Row;
    label: string;
    sortable?: boolean;
    width?: import("@react-types/table").ColumnSize | null;
};

interface TableBeritaProps {
    columns: Column[];
    rows: Row[];
    isLoading?: boolean;
    onAddNew?: () => void;
    onRowAction?: (row: Row) => void;
}

const TableBerita: React.FC<TableBeritaProps> = ({
    columns,
    rows,
    isLoading = false,
    onAddNew,
    onRowAction
}) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [page, setPage] = useState(1);
    const rowsPerPage = 10;
    const dispatch = useAppDispatch();
    const filteredRows = useMemo(() => {
        if (!searchQuery) return rows;

        return rows.filter((row) =>
            row.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.kategori.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [rows, searchQuery]);

    // Pagination
    const pages = Math.ceil(filteredRows.length / rowsPerPage);
    const paginatedRows = useMemo(() => {
        const start = (page - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        return filteredRows.slice(start, end);
    }, [filteredRows, page]);

    const renderCell = (row: Row, columnKey: keyof Row) => {
        const cellValue = row[columnKey];

        switch (columnKey) {
            case "judul":
                return (
                    <div className="flex flex-col">
                        <p className="font-semibold">{row.judul}</p>
                        <p dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(row.isiSingkat),
                        }} className="text-xs text-gray-500" />
                    </div>
                );
            case "kategori":
                return (
                    <Chip
                        color={
                            row.kategori === "Teknologi" ? "primary" :
                                row.kategori === "Prestasi" ? "success" :
                                    row.kategori === "Akademik" ? "warning" :
                                        "default"
                        }
                        size="sm"
                        classNames={{
                            base: "border-none",
                        }}
                        variant="dot"
                    >
                        {row.kategori}
                    </Chip>
                );
            case "action":
                return <span className="text-sm">
                    <Dropdown>
                        <DropdownTrigger>
                            <Button className="bg-transparent" size="sm" isIconOnly variant="flat"> <EllipsisVerticalIcon size={20} /></Button>
                        </DropdownTrigger>
                        <DropdownMenu aria-label="Example with disabled actions">
                            <DropdownItem key="edit">Edit</DropdownItem>
                            <DropdownItem onPress={() => dispatch(openModals("delete_confirmation"))} key="delete" className="text-danger" color="danger">
                                Delete
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                </span>;

            case "views":
                return (
                    <div className="flex items-center gap-1">
                        <span className="text-sm">{row.views.toLocaleString()}</span>
                        <span className="text-xs text-gray-500">views</span>
                    </div>
                );
            case "gambar":
                return (
                    <Image
                        width={64}
                        height={64}
                        src={`http://localhost:5062/uploads/news/${row.gambar}`}
                        alt={row.judul}
                        className="rounded object-cover"
                    />
                );
            default:
                return cellValue;
        }
    };

    return (
        <Table
            topContent={
                <div className="flex items-center justify-between gap-4">
                    <Input
                        placeholder="Cari berita..."
                        value={searchQuery}
                        startContent={<SearchIcon size={20} />}
                        onValueChange={setSearchQuery}
                        className="max-w-md"
                    />
                    <Button
                        size="md"
                        className="bg-[var(--blue)] text-white"
                        onPress={onAddNew}
                    >
                        <PlusIcon /> Tambah Berita
                    </Button>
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
                        <p className="text-sm text-gray-500">Menampilkan {paginatedRows.length} dari {filteredRows.length} data</p>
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
            aria-label="Konten berita"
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
                loadingContent={<Spinner label="Memuat data berita..." />}
                emptyContent={isLoading ? " " : "Tidak ada data berita"}
            >
                {(row) => (
                    <TableRow key={row.id} className="cursor-pointer hover:bg-gray-50">
                        {(columnKey) => (
                            <TableCell>
                                {renderCell(row, columnKey as keyof Row)}
                            </TableCell>
                        )}
                    </TableRow>
                )}
            </TableBody>
        </Table>
    );
};

export default TableBerita;
