import { ModalPropsType } from '@/types/prop.modal.interface'
import { Button } from '@heroui/button'
import { Input } from '@heroui/input'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { MailCheck, UserIcon } from 'lucide-react'
import React from 'react'
import { useAddSiswa } from '@/hooks/mutation/data-siswa-mutation'
import { addToast } from '@heroui/toast'

interface AddSiswaModalProps extends ModalPropsType {
    idKelas: number;
}

const AddSiswaModal = ({ isOpen, onClose, idKelas }: AddSiswaModalProps) => {
    const [username, setUsername] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [errors, setErrors] = React.useState({
        username: '',
        email: ''
    });

    const { addSiswaAsync, isLoading, isSuccess, isError, error, reset } = useAddSiswa(idKelas);

    React.useEffect(() => {
        if (isOpen) {
            reset();
        } else {
            setUsername('');
            setEmail('');
            setErrors({ username: '', email: '' });
        }
    }, [isOpen, reset]);

    React.useEffect(() => {
        if (isSuccess && isOpen) {
            addToast({
                title: 'Berhasil!',
                description: 'Siswa berhasil ditambahkan',
                color: 'success',
                isClosing: true,
            });
            onClose();
        }
        reset();
    }, [isSuccess, isOpen, onClose]);

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validateUsername = (username: string): boolean => {
        return username.trim().length >= 3;
    };

    const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setUsername(value);

        if (value.trim() === '') {
            setErrors(prev => ({ ...prev, username: 'Nama siswa harus diisi' }));
        } else if (value.trim().length < 3) {
            setErrors(prev => ({ ...prev, username: 'Nama siswa minimal 3 karakter' }));
        } else {
            setErrors(prev => ({ ...prev, username: '' }));
        }
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);

        if (value.trim() === '') {
            setErrors(prev => ({ ...prev, email: 'Email harus diisi' }));
        } else if (!validateEmail(value)) {
            setErrors(prev => ({ ...prev, email: 'Format email tidak valid' }));
        } else {
            setErrors(prev => ({ ...prev, email: '' }));
        }
    };

    const validateForm = (): boolean => {
        const newErrors = {
            username: '',
            email: ''
        };

        if (username.trim() === '') {
            newErrors.username = 'Nama siswa harus diisi';
        } else if (!validateUsername(username)) {
            newErrors.username = 'Nama siswa minimal 3 karakter';
        }

        if (email.trim() === '') {
            newErrors.email = 'Email harus diisi';
        } else if (!validateEmail(email)) {
            newErrors.email = 'Format email tidak valid';
        }

        setErrors(newErrors);
        return !newErrors.username && !newErrors.email;
    };

    const handleSubmit = async () => {
        if (!validateForm()) {
            return;
        }

        try {
            await addSiswaAsync({
                username: username.trim(),
                email: email.trim(),
                kelasId: idKelas,
            });
        } catch (error) {
            console.error('Submit error:', error);
        }
    };

    const isFormValid = username.trim() !== '' &&
        email.trim() !== '' &&
        !errors.username &&
        !errors.email;

    if (isError && error) {
        addToast({
            title: 'Gagal!',
            description: (error as Error).message || 'Terjadi kesalahan saat menambahkan siswa',
            color: 'danger',
            isClosing: true,
        });
        reset();
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} isDismissable={!isLoading}>
            <ModalContent>
                <ModalHeader>
                    <h1 className='text-gray-700'>Tambah Data Siswa</h1>
                </ModalHeader>
                <ModalBody>
                    <Input
                        value={username}
                        onChange={handleUsernameChange}
                        isDisabled={isLoading}
                        isRequired
                        startContent={<UserIcon size={20} className='text-gray-600' />}
                        isClearable
                        onClear={() => {
                            setUsername('');
                            setErrors(prev => ({ ...prev, username: '' }));
                        }}
                        label='Nama Siswa'
                        placeholder='Masukan Nama Siswa'
                        isInvalid={!!errors.username}
                        errorMessage={errors.username}
                        description={!errors.username ? 'Minimal 3 karakter' : undefined}
                    />
                    <Input
                        value={email}
                        onChange={handleEmailChange}
                        isDisabled={isLoading}
                        type='email'
                        isRequired
                        startContent={<MailCheck size={20} className='text-gray-600' />}
                        isClearable
                        onClear={() => {
                            setEmail('');
                            setErrors(prev => ({ ...prev, email: '' }));
                        }}
                        label='Email Siswa'
                        placeholder='Masukan Email Siswa'
                        isInvalid={!!errors.email}
                        errorMessage={errors.email}
                        description={!errors.email ? 'Contoh: siswa@email.com' : undefined}
                    />
                </ModalBody>
                <ModalFooter className='flex'>
                    <Button
                        isDisabled={!isFormValid || isLoading}
                        isLoading={isLoading}
                        className='bg-[#5348e8] text-white'
                        onPress={handleSubmit}
                    >
                        {isLoading ? 'Menyimpan...' : 'Simpan'}
                    </Button>
                    <Button
                        color='danger'
                        onPress={onClose}
                        isDisabled={isLoading}
                    >
                        Batal
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    )
}

export default AddSiswaModal