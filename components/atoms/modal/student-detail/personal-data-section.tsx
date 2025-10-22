import { BookOpen, Calendar, Hash, User } from "lucide-react";
import DetailItem from "./detail-student-item";
import TitleSection from "../title-section-detail";
import { Student } from "@/types/student.types";

const PersonalDataSection = ({ detailDataSiswa }: { detailDataSiswa: Student }) => (
    <div className="space-y-3 sm:space-y-4">
        <TitleSection label='Data Pribadi' icon={<User size={18} className="sm:w-5 sm:h-5" />} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <DetailItem
                label="NIS"
                value={detailDataSiswa.nis}
                icon={<Hash size={16} />}
            />
            <DetailItem
                label="NISN"
                value={detailDataSiswa.nisn}
                icon={<Hash size={16} />}
            />
            <DetailItem
                label="Tempat, Tanggal Lahir"
                value={detailDataSiswa.tempatTanggalLahir}
                className="sm:col-span-2 lg:col-span-1"
                icon={<Calendar size={16} />}
            />
            <DetailItem
                label="Agama"
                value={detailDataSiswa.agama}
                icon={<BookOpen size={16} />}
            />
            <DetailItem
                label="Angkatan"
                value={detailDataSiswa.angkatan > 0 ? detailDataSiswa.angkatan.toString() : '-'}
                icon={<Calendar size={16} />}
            />
        </div>
    </div>
);

export default PersonalDataSection;