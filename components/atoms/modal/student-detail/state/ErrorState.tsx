import { Button } from "@heroui/button";
import { ModalBody, ModalFooter, ModalHeader } from "@heroui/modal";

const ErrorState = ({ onClose }: { onClose: () => void }) => (
    <>
        <ModalHeader>Error</ModalHeader>
        <ModalBody>
            <div className="flex justify-center items-center py-10">
                <p className="text-red-600">Gagal memuat data siswa</p>
            </div>
        </ModalBody>
        <ModalFooter>
            <Button color='danger' onPress={onClose}>
                Tutup
            </Button>
        </ModalFooter>
    </>
);

export default ErrorState;