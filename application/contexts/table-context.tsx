import React, { createContext, useContext, ReactNode } from 'react';
import { Student } from '@/types/student.types';

interface TableContextValue {
    onEdit?: (student: Student) => void;
    onDelete?: (student: Student) => void;
    onRowAction?: (student: Student) => void;
}

const TableContext = createContext<TableContextValue | undefined>(undefined);

export const TableProvider: React.FC<{
    children: ReactNode;
    value: TableContextValue;
}> = ({ children, value }) => {
    return (
        <TableContext.Provider value={value}>
            {children}
        </TableContext.Provider>
    );
};

export const useTableContext = () => {
    const context = useContext(TableContext);
    if (!context) {
        throw new Error('useTableContext must be used within TableProvider');
    }
    return context;
};