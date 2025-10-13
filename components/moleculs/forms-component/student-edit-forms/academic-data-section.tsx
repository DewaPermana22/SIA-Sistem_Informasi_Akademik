import { InputChangeHandler } from '@/types/student.types'
import { Input } from '@heroui/react'

interface AcademicDataSectionProps {
    angkatan: string
    onInputChange: InputChangeHandler
}

const AcademicDataSection = ({
    angkatan,
    onInputChange
}: AcademicDataSectionProps) => {
    return (
        <section className="w-full">
            <p className=" text-purple-600 pb-2">Data Akademik</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Angkatan"
                    placeholder="Masukkan tahun angkatan"
                    type="number"
                    classNames={{
                        input: "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    }}
                    value={angkatan}
                    onValueChange={(value) => onInputChange('angkatan', value)}
                />
            </div>
        </section>
    )
}

export default AcademicDataSection