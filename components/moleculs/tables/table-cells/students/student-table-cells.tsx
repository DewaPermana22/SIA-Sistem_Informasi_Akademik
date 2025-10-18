import React from 'react';
import { Chip } from "@heroui/chip";
import { Avatar } from "@heroui/avatar";
import { UserIcon } from "lucide-react";
import { Student } from '@/types/student.types';
import { StudentActionCell } from './student-action-cells';

const url_avatar = process.env.NEXT_PUBLIC_AVATAR_BASE_URL;

export const renderStudentCell = (
    student: Student,
    columnKey: keyof Student,
) => {
    switch (columnKey) {
        case "namaSiswa":
            return (
                <div className="flex items-center gap-3">
                    <Avatar
                        radius="sm"
                        isBordered
                        classNames={{
                            base: 'aspect-[3/4] h-12 w-10 object-cover',
                            img: 'object-cover'
                        }}
                        src={student.foto ? `${url_avatar}${student.foto}` : undefined}
                        showFallback
                        fallback={<UserIcon size={20} />}
                    />
                    <div className="flex flex-col">
                        <p className="font-semibold">{student.namaSiswa}</p>
                        <p className="text-xs text-gray-500">{student.emailSiswa}</p>
                    </div>
                </div>
            );

        case "nisn":
            return <span className="text-sm font-medium">{student.nisn || "-"}</span>;

        case "nis":
            return <span className="text-sm font-medium">{student.nis || "-"}</span>;

        case "jenisKelamin":
            const jenisKelamin = student.jenisKelamin?.toLowerCase();
            return (
                <Chip
                    color={jenisKelamin === "laki-laki" ? "primary" : "secondary"}
                    size="sm"
                    variant="flat"
                >
                    {student.jenisKelamin || "-"}
                </Chip>
            );

        case "namaKelas":
            return (
                <Chip color="success" size="sm" variant="flat">
                    {student.namaKelas || "-"}
                </Chip>
            );

        case "alamat":
            return (
                <span className="text-sm max-w-xs truncate" title={student.alamat}>
                    {student.alamat || "-"}
                </span>
            );

        case "action":
            return <StudentActionCell student={student} />;

        default:
            return student[columnKey] ? String(student[columnKey]) : "-";
    }
};