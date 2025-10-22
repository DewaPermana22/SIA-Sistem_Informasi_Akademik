import React from 'react';
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Pagination } from "@heroui/pagination";
import { Spinner } from "@heroui/spinner";
import { SearchIcon, PlusIcon, RefreshCw } from "lucide-react";
import { BaseTableProps } from '@/types/table.types';

export function BaseTable<T extends { id: number | string }>({
    columns,
    data,
    isLoading = false,
    isFetching = false,
    isNotFound = false,
    searchQuery = "",
    onSearchChange,
    currentPage = 1,
    totalPages = 0,
    onPageChange,
    totalCount = 0,
    visibleCount = 0,
    onRefresh,
    onAdd,
    addButtonText = "Tambah Data",
    searchPlaceholder = "Cari...",
    emptyMessage = "Tidak ada data",
    loadingMessage = "Memuat data...",
    notFoundMessage = "Data tidak ditemukan",
    onRowAction,
    selectionMode = "none",
}: BaseTableProps<T>) {

    const renderCell = (item: T, columnKey: keyof T) => {
        const column = columns.find(col => col.key === columnKey);
        if (column?.renderCell) {
            return column.renderCell(item, columnKey);
        }
        return item[columnKey] ? String(item[columnKey]) : "-";
    };

    const showLoading = isLoading || isFetching;
    const getEmptyMessage = () => {
        if (showLoading) return " ";
        if (isNotFound) return notFoundMessage;
        return emptyMessage;
    };

    return (
        <Table
            topContent={
                <div className="flex items-center justify-between gap-4">
                    <div className="relative max-w-md w-full">
                        <Input
                            placeholder={searchPlaceholder}
                            value={searchQuery}
                            startContent={<SearchIcon size={20} />}
                            onValueChange={onSearchChange}
                            className="w-full"
                        />
                    </div>
                    <div className="flex gap-2 items-center flex-row-reverse">
                        {onRefresh && (
                            <Button
                                onPress={onRefresh}
                                className="text-white bg-indigo-600"
                                isIconOnly
                                size="sm"
                                title="Refresh"
                                startContent={showLoading ? "" : <RefreshCw size={16} />}
                                isLoading={showLoading}
                            />
                        )}
                        {onAdd && (
                            <Button
                                className="bg-[var(--blue)] text-white"
                                onPress={onAdd}
                                startContent={<PlusIcon size={20} />}
                            >
                                {addButtonText}
                            </Button>
                        )}
                    </div>
                </div>
            }
            selectionMode={selectionMode}
            classNames={{
                table: "border-separate border-spacing-y-2",
                tfoot: "hidden",
            }}
            bottomContent={
                totalPages > 0 && (
                    <div className="overflow-hidden flex w-full justify-between items-center">
                        <p className="text-sm text-gray-500">
                            Menampilkan {visibleCount} dari {totalCount} data
                            {isFetching && <span className="ml-2 text-indigo-600">• Memperbarui...</span>}
                        </p>
                        <Pagination
                            isCompact
                            showControls
                            showShadow
                            page={currentPage}
                            total={totalPages}
                            onChange={onPageChange}
                            classNames={{
                                item: "text-gray-500",
                                cursor: "bg-[var(--blue)] text-white",
                            }}
                        />
                    </div>
                )
            }
            aria-label="Data table"
        >
            <TableHeader columns={columns}>
                {(column) => (
                    <TableColumn key={column.key as string} width={column.width}>
                        {column.label}
                    </TableColumn>
                )}
            </TableHeader>

            <TableBody
                items={data}
                isLoading={showLoading}
                loadingContent={<Spinner label={loadingMessage} />}
                emptyContent={getEmptyMessage()}
            >
                {(item) => (
                    <TableRow
                        key={item.id}
                        className="cursor-pointer hover:bg-gray-50"
                        onClick={() => onRowAction?.(item)}
                    >
                        {(columnKey) => (
                            <TableCell>
                                {renderCell(item, columnKey as keyof T)}
                            </TableCell>
                        )}
                    </TableRow>
                )}
            </TableBody>
        </Table>
    );
}