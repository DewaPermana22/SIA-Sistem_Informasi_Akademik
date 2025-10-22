import { UserCircle2, Users } from "lucide-react";
import DetailItem from "./detail-student-item";
import TitleSection from "../title-section-detail";
import { Student } from "@/types/student.types";

const ParentDataSection = ({ detailDataSiswa }: { detailDataSiswa: Student }) => (
    <div className="space-y-3 sm:space-y-4">
        <TitleSection label='Data Orang Tua' icon={<Users size={18} className="sm:w-5 sm:h-5" />} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <DetailItem
                label="Nama Ayah"
                icon={<UserCircle2 size={16} />}
                value={detailDataSiswa.namaAyah}
            />
            <DetailItem
                icon={<UserCircle2 size={16} />}
                label="Nama Ibu"
                value={detailDataSiswa.namaIbu}
            />
        </div>
    </div>
);

export default ParentDataSection