import { Button } from '@heroui/button'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import React from 'react'

interface deletModalProps {
    isOpen: boolean,
    title: string,
    descriptionText: string,
    onClose: () => void
}

const DeleteModal = ({ isOpen, title, descriptionText, onClose }: deletModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
        <ModalContent>
            <ModalHeader>
                <h1>{title}</h1>
            </ModalHeader>
            <ModalBody>
                <p className='text-sm text-gray-600 text-justify'>{descriptionText}</p>
            </ModalBody>
            <ModalFooter>
                <Button className='bg-[var(--blue)] text-white' onPress={onClose}>Delete</Button>
                <Button color='danger' onPress={onClose}>Cancel</Button>
            </ModalFooter>
        </ModalContent>
    </Modal>
  )
}

export default DeleteModal