interface DetailItemProps {
    label: string;
    value: string | number | null;
    className?: string;
    icon?: React.ReactNode;
}

const DetailItem = ({ label, value, className, icon }: DetailItemProps) => (
    <div className={`${className || ''}`}>
        <label className="text-sm font-medium text-gray-500 mb-1 flex items-center gap-1">
            {icon}
            {label}
        </label>
        <p className="text-gray-600 text-sm w-full font-medium">
            {value || '-'}
        </p>
    </div>
);

export default DetailItem