import Image from 'next/image'
import { Button } from '@heroui/button'
import { Upload, X } from 'lucide-react'
import { addToast } from '@heroui/toast'

interface StudentPhotoSectionProps {
    previewUrl: string
    onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void
    onRemovePhoto: () => void
    fileInputRef: React.RefObject<HTMLInputElement>
}

const StudentPhotoSection = ({
    previewUrl,
    onFileUpload,
    onRemovePhoto,
    fileInputRef
}: StudentPhotoSectionProps) => {
    // Validasi file sebelum upload
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        // Validasi ukuran file (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('Ukuran file maksimal 5MB')
            e.target.value = ''
            return
        }

        // Validasi rasio aspek 4:3
        const img = new window.Image()
        img.onload = () => {
            const ratio = img.width / img.height
            const expectedRatio = 3 / 4
            const tolerance = 0.1 // toleransi 10%

            if (Math.abs(ratio - expectedRatio) > tolerance) {
               addToast({
                    title: 'Rasio Aspek Tidak Sesuai!',
                    description: 'Rasio aspek gambar harus mendekati 3:4 (misalnya 300x400 atau 600x800).',
                    color: 'warning',
                });
                e.target.value = ''
                return
            }

            onFileUpload(e)
        }

        img.onerror = () => {
            addToast({
                title: 'Gagal memuat gambar',
                description: 'Pastikan file yang diunggah adalah gambar yang valid.',
                color: 'danger',
            });
            e.target.value = ''
        }

        img.src = URL.createObjectURL(file)
    }

    return (
        <section className="w-full">
            <p className="text-purple-600 pb-2">Foto Siswa</p>
            <div className="flex flex-col gap-2 items-start">
                <div className="flex flex-col items-center gap-3">
                    <div className="relative w-60 h-80 border border-gray-300 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                        {previewUrl ? (
                            <Image
                                src={previewUrl}
                                alt="Preview foto siswa"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 320px"
                            />
                        ) : (
                            <div className="text-center text-gray-400">
                                <Upload size={40} className="mx-auto mb-2" />
                                <p className="text-sm">Belum ada foto</p>
                            </div>
                        )}
                    </div>

                    {previewUrl ? (
                        <Button
                            color="danger"
                            startContent={<X size={16} />}
                            onPress={onRemovePhoto}
                        >
                            Hapus Foto
                        </Button>
                    ) : (
                        <div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/jpeg,image/jpg,image/png,image/webp"
                                onChange={handleFileChange}
                                className="hidden"
                                id="foto-upload"
                            />
                            <label
                                className='flex cursor-pointer bg-[var(--blue)] rounded-lg p-2 w-full items-center mx-auto max-w-40 text-white justify-center'
                                htmlFor="foto-upload"
                            >
                                <Upload size={16} className="mr-2" />
                                <span className="text-sm text-white cursor-pointer">
                                    Unggah Foto
                                </span>
                            </label>
                            <p className="text-xs text-center text-gray-400 mt-2">
                                Format: JPG, PNG, atau WebP<br />
                                Rasio: 3:4 (seperti foto ijazah)<br />
                                Maksimal 5MB
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

export default StudentPhotoSection