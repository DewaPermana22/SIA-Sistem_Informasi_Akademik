import { Button } from "@heroui/button";
import { ModalBody, ModalFooter, ModalHeader } from "@heroui/modal";

const NotFoundState = ({ onClose }: { onClose: () => void }) => (
    <>
        <ModalHeader>Data Tidak Ditemukan</ModalHeader>
        <ModalBody>
            <div className="flex justify-center items-center py-10">
                <p className="text-gray-600">Data siswa tidak tersedia</p>
            </div>
        </ModalBody>
        <ModalFooter>
            <Button color='danger' onPress={onClose}>
                Tutup
            </Button>
        </ModalFooter>
    </>
);

export default NotFoundState;