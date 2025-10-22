import MainStudentDetailContent from "@/components/atoms/modal/student-detail/main-content";
import ErrorState from "@/components/atoms/modal/student-detail/state/ErrorState";
import LoadingState from "@/components/atoms/modal/student-detail/state/LoadingState";
import NotFoundState from "@/components/atoms/modal/student-detail/state/NotFoundState";
import { useStudentDetailModal } from "@/hooks/application/modals/useStudentDetailModal";
import { ModalPropsType } from "@/types/prop.modal.interface";
import { Modal, ModalContent } from "@heroui/modal";

interface StudentDetailModalProps extends ModalPropsType {
    studentId: number | null;
}

const StudentDetailModal = ({
    isOpen,
    onClose,
    studentId,
}: StudentDetailModalProps) => {

    const {
        detailDataSiswa,
        isLoadingDetailSiswa,
        isErrorDetailSiswa,
        isExportingPDF,
        handleExportPDF,
        formatDate,
        getPhotoUrl
    } = useStudentDetailModal({ studentId });

    return (
        <>
            <style jsx global>{`
                .print-mode .bg-gradient-to-r {
                    background: rgb(239, 246, 255) !important;
                    background-image: none !important;
                }
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    #student-detail-content,
                    #student-detail-content * {
                        visibility: visible;
                    }
                    #student-detail-content {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        background: white;
                        padding: 20px;
                    }
                }
            `}</style>

            <Modal
                isOpen={isOpen}
                onClose={onClose}
                size="5xl"
                scrollBehavior="inside"
                classNames={{
                    base: "max-w-[95vw] sm:max-w-[90vw] md:max-w-4xl lg:max-w-5xl",
                    body: "p-4 sm:p-6"
                }}
            >
                <ModalContent>
                    {isLoadingDetailSiswa ? (
                        <LoadingState />
                    ) : isErrorDetailSiswa ? (
                        <ErrorState onClose={onClose} />
                    ) : detailDataSiswa ? (
                        <MainStudentDetailContent
                            detailDataSiswa={detailDataSiswa}
                            formatDate={formatDate}
                            getPhotoUrl={getPhotoUrl}
                            onClose={onClose}
                            handleExportPDF={handleExportPDF}
                            isExportingPDF={isExportingPDF}
                        />
                    ) : (
                        <NotFoundState onClose={onClose} />
                    )}
                </ModalContent>
            </Modal>
        </>
    );
};

export default StudentDetailModal;