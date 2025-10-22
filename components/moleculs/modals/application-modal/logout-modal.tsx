import { ModalPropsType } from '@/types/prop.modal.interface'
import { Button } from '@heroui/button'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import React from 'react'

const LogoutModal = ({ isOpen, onClose, onSubmit }: ModalPropsType) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalContent>
                <ModalHeader>
                    <h1>Logout?</h1>
                </ModalHeader>
                <ModalBody>
                    <p className='text-sm text-gray-600 text-justify'>Semua sesi anda akan berakhir dan anda diminta login kembali!</p>
                </ModalBody>
                <ModalFooter>
                    <Button className='bg-[var(--blue)] text-white' onPress={onSubmit}>Logout</Button>
                    <Button color='danger' onPress={onClose}>Batal</Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    )
}

export default LogoutModal