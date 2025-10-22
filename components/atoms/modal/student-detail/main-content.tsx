import { ModalBody, ModalFooter, ModalHeader } from "@heroui/modal";
import HeaderStudentDetail from "./header-student-detail";
import PersonalDataSection from "./personal-data-section";
import ContactInfoSection from "./contact-info-section";
import ParentDataSection from "./parent-data-section";
import { Button } from "@heroui/button";
import { Save } from "lucide-react";
import TimestampSection from "./timestamp-section";
import { MainStudentDetailContentProps } from "@/types/student-modal.types";

const MainStudentDetailContent = ({
    detailDataSiswa,
    formatDate,
    getPhotoUrl,
    onClose,
    handleExportPDF,
    isExportingPDF
}: MainStudentDetailContentProps) => (
    <>
        <ModalHeader className="flex flex-col gap-1 px-4 sm:px-6">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800">Detail Siswa</h3>
            <p className="text-xs sm:text-sm text-gray-500 font-normal">Informasi lengkap data siswa</p>
        </ModalHeader>

        <ModalBody className="py-4 sm:py-6">
            <div id="student-detail-content" className="space-y-4 sm:space-y-6">
                <HeaderStudentDetail
                    detailDataSiswa={detailDataSiswa}
                    getPhotoUrl={getPhotoUrl}
                />
                <PersonalDataSection detailDataSiswa={detailDataSiswa} />
                <ContactInfoSection detailDataSiswa={detailDataSiswa} />
                <ParentDataSection detailDataSiswa={detailDataSiswa} />
                <TimestampSection
                    detailDataSiswa={detailDataSiswa}
                    formatDate={formatDate}
                />
            </div>
        </ModalBody>

        <ModalFooter className="flex-col sm:flex-row gap-2 px-4 sm:px-6">
            <Button
                color='danger'
                onPress={onClose}
                className="w-full sm:w-auto"
            >
                Tutup
            </Button>
            <Button
                onPress={handleExportPDF}
                isLoading={isExportingPDF}
                className="bg-[var(--blue)] text-white w-full sm:w-auto"
                startContent={!isExportingPDF && <Save size={18} />}
            >
                {isExportingPDF ? 'Mengekspor...' : 'Simpan PDF'}
            </Button>
        </ModalFooter>
    </>
);

export default MainStudentDetailContent;
