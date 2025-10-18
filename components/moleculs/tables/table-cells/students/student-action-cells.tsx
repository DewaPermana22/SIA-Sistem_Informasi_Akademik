import React from 'react';
import { Button } from "@heroui/button";
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/dropdown";
import { EllipsisVerticalIcon } from "lucide-react";
import { Student } from '@/types/student.types';
import { useTableContext } from '@/application/contexts/table-context';

export const StudentActionCell = ({ student }: { student: Student }) => {
    const { onEdit, onDelete } = useTableContext();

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
                    onPress={() => onEdit?.(student)}
                >
                    Edit
                </DropdownItem>
                <DropdownItem
                    key="delete"
                    className="text-danger"
                    color="danger"
                    onPress={() => onDelete?.(student)}
                >
                    Hapus
                </DropdownItem>
            </DropdownMenu>
        </Dropdown>
    );
};