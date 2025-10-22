import { Mail, MapPin, Phone } from "lucide-react";
import DetailItem from "./detail-student-item";
import TitleSection from "../title-section-detail";
import { Student } from "@/types/student.types";

const ContactInfoSection = ({ detailDataSiswa }: { detailDataSiswa: Student }) => (
    <div className="space-y-3 sm:space-y-4">
        <TitleSection label='Informasi Kontak' icon={<Phone size={18} className="sm:w-5 sm:h-5" />} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <DetailItem
                label="Email"
                value={detailDataSiswa.emailSiswa}
                icon={<Mail size={16} />}
                className="break-all"
            />
            <DetailItem
                label="No. HP"
                value={detailDataSiswa.noHp}
                icon={<Phone size={16} />}
            />
            <DetailItem
                label="Alamat"
                value={detailDataSiswa.alamat}
                icon={<MapPin size={16} />}
                className="sm:col-span-2 lg:col-span-1"
            />
        </div>
    </div>
);

export default ContactInfoSection