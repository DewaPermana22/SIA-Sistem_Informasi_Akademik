import React from 'react';
import { Chip } from "@heroui/chip";
import { Avatar } from "@heroui/avatar";
import { UserIcon } from "lucide-react";
import { Student } from '@/types/student.types';
import { StudentActionCell } from './student-action-cells';
import { formatGender } from '@/libs/utils/gender_format';

const url_avatar = process.env.NEXT_PUBLIC_AVATAR_BASE_URL;

interface StudentCellRendererProps {
    student: Student;
    columnKey: keyof Student;
    onDelete?: (student: Student) => void;
}

export const StudentCellRenderer: React.FC<StudentCellRendererProps> = ({
    student,
    columnKey,
    onDelete
}) => {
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
            const jenisKelamin = formatGender(student.jenisKelamin);
            const isPrimary = jenisKelamin === "Laki-laki";

            return (
                <Chip
                    color={isPrimary ? "primary" : "secondary"}
                    variant="solid"
                    size='sm'
                    className={`text-center w-full ${!isPrimary ? 'bg-pink-500 text-white' : ''
                        }`}
                >
                    {jenisKelamin || "-"}
                </Chip>
            );

        case "namaKelas":
            return (
                <Chip color="success" size="sm" variant="flat">
                    {student.namaKelas || "-"}
                </Chip>
            );

        case "action":
            return <StudentActionCell row={student} onDelete={onDelete} />;

        default:
            return student[columnKey] ? String(student[columnKey]) : "-";
    }
};