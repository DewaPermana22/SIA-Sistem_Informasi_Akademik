import React, { useMemo } from 'react';
import { Button } from "@heroui/button";
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/dropdown";
import { EllipsisVerticalIcon } from "lucide-react";
import { replaceSpaceWithDash } from '@/libs/utils/string_formater';
import { useNavigationWithProgress } from '@/hooks/useNavigationWithProgress';
import { Student } from '@/types/student.types';
import { useKelas } from '@/hooks/datasource/useKelas';
import { useParams } from 'next/navigation';

interface StudentActionCellProps {
    row: Student;
    onDelete?: (student: Student) => void;
}

export const StudentActionCell: React.FC<StudentActionCellProps> = ({ row, onDelete }) => {
    const { id } = useParams();
    const kelasId = useMemo(() => Number(id) || 0, [id]);
    const router = useNavigationWithProgress();
    const { dataKelas } = useKelas();

    const namaKelas = useMemo(() =>
        dataKelas?.find((k: any) => k.id === kelasId)?.namaKelas || '',
        [dataKelas, kelasId]
    );

    const handleEditStudentData = (student: Student) => {
        router.push(
            `/dashboard/kelas/${replaceSpaceWithDash(namaKelas, true)}/edit/siswa/${student.siswaId}`
        );
    };

    const handleDeleteClick = () => {
        if (onDelete) {
            onDelete(row);
        }
    };

    return (
        <Dropdown>
            <DropdownTrigger>
                <Button className="bg-transparent" size="sm" isIconOnly variant="flat">
                    <EllipsisVerticalIcon size={20} />
                </Button>
            </DropdownTrigger>
            <DropdownMenu aria-label="Actions">
                <DropdownItem
                    key="edit"
                    onPress={() => handleEditStudentData(row)}
                >
                    Edit
                </DropdownItem>
                <DropdownItem
                    key="delete"
                    className="text-danger"
                    color="danger"
                    onPress={handleDeleteClick}
                >
                    Hapus
                </DropdownItem>
            </DropdownMenu>
        </Dropdown>
    );
};