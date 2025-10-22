import React from 'react'
import { LucideProps } from 'lucide-react';

interface titleSectionProps {
    label: string;
    icon: React.ReactNode | React.ComponentType<LucideProps>;
}

const TitleSection = ({ label, icon }: titleSectionProps) => {
    const renderIcon = () => {
        if (React.isValidElement(icon)) {
            return icon;
        }

        const IconComponent = icon as React.ComponentType<LucideProps>;
        return <IconComponent size={20} />;
    }

    return (
        <h5 className="font-semibold text-[var(--blue)] mb-5 flex items-center gap-2">
            {renderIcon()}
            {label}
        </h5>
    )
}

export default TitleSection