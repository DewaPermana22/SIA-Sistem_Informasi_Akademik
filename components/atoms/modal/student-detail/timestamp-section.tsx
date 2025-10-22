import { Student } from "@/types/student.types";

interface TimestampSectionProps {
    detailDataSiswa: Student;
    formatDate: (dateString: string | null) => string;
}

const TimestampSection = ({ detailDataSiswa, formatDate }: TimestampSectionProps) => (
    <div className="pt-4 border-t border-gray-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-xs text-gray-500">
            <div className="break-words">
                <span className="font-medium">Dibuat:</span> {formatDate(detailDataSiswa.createdAt)}
            </div>
            <div className="break-words">
                <span className="font-medium">Diperbarui:</span> {formatDate(detailDataSiswa.updatedAt)}
            </div>
        </div>
    </div>
);

export default TimestampSection;