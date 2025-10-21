import { GENDER_OPTIONS, RELIGION_OPTIONS } from '@/libs/constant/EditSiswa'
import { InputChangeHandler, SelectChangeHandler, StudentFormData } from '@/types/student.types'
import { Input, Textarea, Select, SelectItem } from '@heroui/react'


interface PersonalDataSectionProps {
    formData: StudentFormData
    onInputChange: InputChangeHandler
    onSelectChange: SelectChangeHandler
}

const PersonalDataSection = ({
    formData,
    onInputChange,
    onSelectChange
}: PersonalDataSectionProps) => {
    return (
        <section className="w-full">
            <p className="text-purple-600 pb-2">Data Pribadi</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Nama Siswa"
                    placeholder="Masukkan nama siswa"
                    value={formData.namaSiswa}
                    onValueChange={(value) => onInputChange('namaSiswa', value)}
                />

                <Input
                    label="Email"
                    placeholder="Masukkan email siswa"
                    type="email"
                    isDisabled
                    value={formData.emailSiswa}
                    onValueChange={(value) => onInputChange('emailSiswa', value)}
                />

                <Input
                    type='number'
                    label="NISN"
                    placeholder="Masukkan NISN"
                    classNames={{
                        input: "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    }}
                    value={formData.nisn}
                    onValueChange={(value) => onInputChange('nisn', value)}
                />

                <Input
                    label="NIS"
                    placeholder="Masukkan NIS"
                    value={formData.nis}
                    onValueChange={(value) => onInputChange('nis', value)}
                />

                <Select
                    label="Jenis Kelamin"
                    placeholder="Pilih Jenis Kelamin"
                    selectedKeys={formData.jenisKelamin ? [formData.jenisKelamin] : []}
                    onSelectionChange={(keys) => onSelectChange('jenisKelamin', keys)}
                >
                    {GENDER_OPTIONS.map((option) => (
                        <SelectItem key={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </Select>

                <Input
                    label="Tempat Tanggal Lahir"
                    placeholder="Masukkan tempat tanggal lahir"
                    value={formData.tempatTanggalLahir}
                    onValueChange={(value) => onInputChange('tempatTanggalLahir', value)}
                />

                <Select
                    label="Agama"
                    placeholder="Pilih Agama"
                    selectedKeys={formData.agama ? [formData.agama] : []}
                    onSelectionChange={(keys) => onSelectChange('agama', keys)}
                >
                    {RELIGION_OPTIONS.map((option) => (
                        <SelectItem key={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </Select>

                <Input
                    label="No HP"
                    placeholder="Masukkan nomor HP"
                    type="tel"
                    value={formData.noHp}
                    onValueChange={(value) => onInputChange('noHp', value)}
                />
            </div>

            <div className="mt-4">
                <Textarea
                    label="Alamat"
                    placeholder="Masukkan alamat lengkap"
                    minRows={3}
                    value={formData.alamat}
                    onValueChange={(value) => onInputChange('alamat', value)}
                    className="w-full"
                />
            </div>
        </section>
    )
}

export default PersonalDataSection