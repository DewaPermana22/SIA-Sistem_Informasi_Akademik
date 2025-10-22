import { formatGender } from "@/libs/utils/gender_format";
import { Student } from "@/types/student.types";
import { Avatar } from "@heroui/avatar";
import { Chip } from "@heroui/chip";

interface HeaderStudentDetailProps {
    detailDataSiswa: Student;
    getPhotoUrl: any;
}

const HeaderStudentDetail = ({ detailDataSiswa, getPhotoUrl }: HeaderStudentDetailProps) => (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 sm:p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
        <Avatar
            src={getPhotoUrl(detailDataSiswa.foto) || undefined}
            name={detailDataSiswa.namaSiswa}
            className="w-16 h-16 sm:w-20 sm:h-20 text-base sm:text-lg flex-shrink-0"
            showFallback
        />
        <div className="flex-1 text-center sm:text-left w-full">
            <h4 className="text-base sm:text-lg font-bold text-gray-800 break-words">
                {detailDataSiswa.namaSiswa}
            </h4>
            <p className="text-xs sm:text-sm text-gray-600 break-all">
                {detailDataSiswa.emailSiswa || '-'}
            </p>
            <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
                <Chip size="sm" color="primary" variant="flat">
                    {formatGender(detailDataSiswa.jenisKelamin)}
                </Chip>
                {detailDataSiswa.namaKelas && (
                    <Chip size="sm" color="secondary" variant="flat">
                        {detailDataSiswa.namaKelas}
                    </Chip>
                )}
            </div>
        </div>
    </div>
);

export default HeaderStudentDetail;