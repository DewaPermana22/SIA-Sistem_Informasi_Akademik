import { InputChangeHandler } from '@/types/student.types'
import { Input } from '@heroui/react'

interface ParentDataSectionProps {
    formData: {
        namaAyah: string
        namaIbu: string
    }
    onInputChange: InputChangeHandler
}

const ParentDataSection = ({
    formData,
    onInputChange
}: ParentDataSectionProps) => {
    return (
        <section className="w-full">
            <p className="text-purple-600 pb-2">Data Orang Tua</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Nama Ayah"
                    placeholder="Masukkan nama ayah"
                    value={formData.namaAyah}
                    onValueChange={(value) => onInputChange('namaAyah', value)}
                />

                <Input
                    label="Nama Ibu"
                    placeholder="Masukkan nama ibu"
                    value={formData.namaIbu}
                    onValueChange={(value) => onInputChange('namaIbu', value)}
                />
            </div>
        </section>
    )
}

export default ParentDataSection